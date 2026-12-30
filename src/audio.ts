import type { Cat } from "./game"

// Overlap the ends of the uncorrelated rain recording with an equal-power blend.
// The sample following the last mixed sample is the first sample of this loop.
export function rainLoop(samples: Float32Array, sampleRate: number) {
  const edge = Math.round(sampleRate * 0.08)
  const overlap = Math.round(sampleRate * 1.25)
  const loop = samples.slice(edge + overlap, samples.length - edge)
  const start = loop.length - overlap
  for (let i = 0; i < overlap; i++) {
    const angle = (Math.PI * 0.5 * i) / overlap
    loop[start + i] = loop[start + i] * Math.cos(angle) + samples[edge + i] * Math.sin(angle)
  }
  return loop
}

let context: AudioContext | undefined
let track: Promise<AudioBuffer> | undefined
let source: AudioBufferSourceNode | undefined
let enabled = false

const listeners = new Set<() => void>()
export function onAudioChange(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export function audioRunning() {
  return context?.state === "running"
}
function notifyAudioChange() {
  listeners.forEach((listener) => listener())
}

// A blocked resume can stay pending until another resume runs inside a user gesture.
// Never cache that promise across taps.
export async function resumeAudio() {
  try {
    if (!context || context.state === "closed") {
      source = undefined
      context = new AudioContext()
      context.onstatechange = notifyAudioChange
      notifyAudioChange()
    }
    const ctx = context
    if (ctx.state !== "running") await ctx.resume()
    if (ctx === context && ctx.state === "running") return ctx
  } catch {
    // A later gesture may be allowed to resume playback.
  }
}

async function loadSound(ctx: AudioContext, name: "rain" | "meow") {
  const response = await fetch(`./sounds/${name}.mp3`)
  if (!response.ok) throw new Error(`Missing sound: ${name}`)
  return ctx.decodeAudioData(await response.arrayBuffer())
}

async function loadRain(ctx: AudioContext) {
  const decoded = await loadSound(ctx, "rain")
  const channels = Array.from({ length: decoded.numberOfChannels }, (_, i) =>
    rainLoop(decoded.getChannelData(i), decoded.sampleRate),
  )
  const buffer = ctx.createBuffer(channels.length, channels[0].length, decoded.sampleRate)
  channels.forEach((samples, i) => buffer.copyToChannel(samples, i))
  return buffer
}

export async function setRain(on: boolean) {
  enabled = on
  if (!on) {
    source?.stop()
    source?.disconnect()
    source = undefined
    return
  }
  try {
    const ctx = await resumeAudio()
    if (!ctx || !enabled || source) return
    const buffer = await (track ??= loadRain(ctx))
    if (ctx !== context || !enabled || source) return
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.15)
    const node = ctx.createBufferSource()
    node.buffer = buffer
    node.loop = true
    node.connect(gain).connect(ctx.destination)
    node.onended = () => gain.disconnect()
    node.start()
    source = node
  } catch {
    track = undefined
  }
}

export const voices = {
  wet: { volume: 0.5, rate: 0.95 },
  normal: { volume: 0.62, rate: 1 },
  hungry: { volume: 1, rate: 1.07 },
  happy: { volume: 0.55, rate: 1.18 },
  sick: { volume: 0.4, rate: 0.85 },
} as const
export type Voice = keyof typeof voices

export function voiceFor(cat: Cat | null): Voice | null {
  if (!cat) return "wet"
  if (cat.asleep || cat.deadline) return null
  if (!cat.signed) return "normal"
  if (cat.missed >= 3) return "sick"
  if (!cat.tasks.includes("food")) return "hungry"
  if (cat.tasks.includes("play") || cat.tasks.includes("treat")) return "happy"
  return "normal"
}

type Call = { voice: Voice; idle: boolean; start: number; node?: AudioBufferSourceNode }
let call: Call | undefined
let sample: Promise<AudioBuffer> | undefined

// Seconds between calls in the living room. Leave room for the player's actions.
const intervals = {
  hungry: [7, 12],
  sick: [14, 22],
  normal: [18, 30],
  happy: [25, 40],
} as const

export function startHomeMeows(voice: keyof typeof intervals) {
  const [min, max] = intervals[voice]
  let timer: ReturnType<typeof setTimeout>
  const schedule = () => {
    const delay = min + Math.random() * (max - min)
    timer = setTimeout(() => {
      if (document.hidden) return
      if (audioRunning() && !call) void meowSound(voice, true)
      schedule()
    }, delay * 1000)
  }
  const reset = () => {
    clearTimeout(timer)
    if (!document.hidden) schedule()
  }
  reset()
  document.addEventListener("visibilitychange", reset)
  return () => {
    clearTimeout(timer)
    document.removeEventListener("visibilitychange", reset)
    if (call?.idle) silenceMeow()
  }
}

// Time in the original recording, so the mouth follows changes in pitch and speed.
export function meowTime() {
  if (!call?.node) return -1
  return (call.node.context.currentTime - call.start) * voices[call.voice].rate
}

export function silenceMeow() {
  call?.node?.stop()
  call = undefined
}

export async function meowSound(voice: Voice, idle = false) {
  if (call?.node?.context.state === "running" && call.voice === voice) {
    // Tapping the cat opens a panel. Keep the meow the player just heard.
    call.idle = false
    return
  }
  silenceMeow()
  const next: Call = { voice, start: 0, idle }
  call = next
  try {
    const ctx = await resumeAudio()
    if (!ctx || call !== next) return
    const buffer = await (sample ??= loadSound(ctx, "meow"))
    if (ctx !== context || call !== next) return
    const gain = ctx.createGain()
    gain.gain.value = voices[voice].volume
    const node = ctx.createBufferSource()
    node.buffer = buffer
    node.playbackRate.value = voices[voice].rate
    node.connect(gain).connect(ctx.destination)
    node.onended = () => {
      gain.disconnect()
      if (call === next) call = undefined
    }
    next.start = ctx.currentTime
    node.start(next.start, 0, 1.3) // The last 0.7 s of meow.mp3 is silent.
    next.node = node
  } catch {
    sample = undefined
  } finally {
    // A failed resume must not leave the scheduler waiting for a nonexistent call.
    if (call === next && !next.node) call = undefined
  }
}
