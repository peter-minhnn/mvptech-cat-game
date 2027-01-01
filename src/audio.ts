import { hungryAgain, serving, type Cat, type Game } from "./game.ts"
import { clumps, floorWarning, needsTray, pendingFloor } from "./careFace.ts"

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
let nativeOnly = false
let nativeRain: HTMLAudioElement | undefined
let nativeMeow: HTMLAudioElement | undefined
let bell: GainNode | undefined
let bellRequest = 0
let rustling: AudioBufferSourceNode | undefined
let touchRequest = 0

type TouchSound = "crunch" | "lap" | "purr" | "shake" | "clap"
let purr: AudioBuffer | undefined

function touchBuffer(ctx: AudioContext, kind: TouchSound) {
  if (kind === "purr" && purr?.sampleRate === ctx.sampleRate) return purr
  const [length, gap, gain, filter] = {
    crunch: [0.44, 0.126, 0.068, 0.89],
    lap: [0.46, 0.139, 0.046, 0.24],
    purr: [0.78, 0.038, 0.065, 0.058],
    shake: [0.31, 0.083, 0.035, 0.7],
    clap: [0.42, 0.21, 0.19, 0.63],
  }[kind]
  const data = ctx.createBuffer(1, Math.round(ctx.sampleRate * length), ctx.sampleRate)
  const samples = data.getChannelData(0)
  let noise = 0
  for (let i = 0; i < samples.length; i++) {
    const t = i / ctx.sampleRate
    const u = (t % gap) / gap
    noise += filter * (Math.random() * 2 - 1 - noise)
    const envelope =
      kind === "clap"
        ? Math.min(1, u * 85) * Math.exp(-u * 11)
        : Math.sin(u * Math.PI) * Math.exp(-(kind === "purr" ? 1.5 : 5) * u)
    samples[i] =
      gain *
      envelope *
      (noise + (kind === "purr" ? Math.sin(2 * Math.PI * 3 * u) : 0)) *
      Math.min(1, (length - t) * 30)
  }
  if (kind === "purr") purr = data
  return data
}

// Short, non-tonal contact sounds. Use the existing context, mute and visibility lifecycle.
export async function contactSound(kind: TouchSound, kneading = false) {
  if (document.hidden) return
  const request = ++touchRequest
  const ctx = await resumeAudio()
  if (!ctx || document.hidden || request !== touchRequest) return
  rustling?.disconnect()
  const data = touchBuffer(ctx, kind)
  const node = (rustling = ctx.createBufferSource())
  node.buffer = data
  node.connect(ctx.destination)
  node.loop = kind === "purr" && kneading
  node.start(0, 0, data.duration * (node.loop ? 3 : 1))
  node.onended = () => {
    node.disconnect()
    if (rustling === node) rustling = undefined
  }
}

// Safari can route Web Audio as ambient sound even when the context is running.
// Request media playback only while the game is audible, then release the session.
export function playbackSession(on: boolean) {
  if (!on) {
    touchRequest++
    rustling?.disconnect()
    rustling = undefined
    bellRequest++
    bell?.disconnect()
    bell = undefined
  }
  try {
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
    if (session) session.type = on ? "playback" : "auto"
  } catch {
    // The browser may expose a read-only session.
  }
}

// The first tap after returning can arrive before the browser has resumed audio.
export async function ringBell() {
  if (document.hidden) return
  const request = ++bellRequest
  const ctx = await resumeAudio()
  if (!ctx || request !== bellRequest || document.hidden) return
  bell?.disconnect()
  const out = (bell = ctx.createGain())
  const t = ctx.currentTime
  out.gain.setValueAtTime(0, t)
  out.gain.linearRampToValueAtTime(0.045, t + 0.005)
  out.gain.exponentialRampToValueAtTime(0.0001, t + 0.48)
  out.connect(ctx.destination)
  for (const hz of [1420, 3260]) {
    const tone = ctx.createOscillator()
    tone.frequency.value = hz
    tone.connect(out)
    tone.start(t)
    tone.stop(t + 0.5)
  }
}

const listeners = new Set<() => void>()
export function onAudioChange(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export function audioRunning() {
  return nativeOnly || context?.state === "running"
}
function notifyAudioChange() {
  listeners.forEach((listener) => listener())
}

// A blocked resume can stay pending until another resume runs inside a user gesture.
// Never cache that promise across taps.
export async function resumeAudio() {
  if (nativeOnly) return
  try {
    if (!context || context.state === "closed") {
      source = undefined
      context = new AudioContext()
      context.onstatechange = notifyAudioChange
      notifyAudioChange()
    }
    const ctx = context
    if (ctx.state !== "running") await ctx.resume()
    if (ctx === context && ctx.state === "running") {
      notifyAudioChange()
      return ctx
    }
  } catch {
    if ((!context || context.state === "closed") && typeof Audio !== "undefined") {
      nativeOnly = true
      notifyAudioChange()
    }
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
    nativeRain?.pause()
    source?.stop()
    source?.disconnect()
    source = undefined
    return
  }
  try {
    const ctx = await resumeAudio()
    if (!enabled || source || (nativeRain && !nativeRain.paused)) return
    if (!ctx) {
      if (nativeOnly) await playRainFile()
      return
    }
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
    if (enabled) await playRainFile()
  }
}

async function playRainFile() {
  if (typeof Audio === "undefined") return
  const rain = (nativeRain ??= new Audio("./sounds/rain.mp3"))
  rain.loop = true
  rain.volume = 0.55
  await rain.play().catch(() => {})
}

export const voices = {
  wet: { volume: 0.5, rate: 0.95 },
  normal: { volume: 0.62, rate: 1 },
  hungry: { volume: 1, rate: 1.07 },
  tray: { volume: 0.74, rate: 1.14 },
  happy: { volume: 0.55, rate: 1.18 },
  sick: { volume: 0.4, rate: 0.85 },
} as const
export type Voice = keyof typeof voices

export function voiceFor(cat: Cat | null): Voice | null {
  if (!cat) return "wet"
  if (cat.asleep || cat.deadline) return null
  if (!cat.signed) return "normal"
  if (cat.missed >= 3) return "sick"
  if (!cat.tasks.includes("food") || hungryAgain(cat)) return "hungry"
  if (cat.tasks.includes("play") || cat.tasks.includes("treat")) return "happy"
  return "normal"
}

// Contextual calls share the room scheduler. Explicit play and care sounds still win.
export function roomVoice(g: Game): Voice | null {
  const c = g.cat
  const voice = voiceFor(c)
  if (!c?.signed || !voice || voice === "sick") return voice
  if (pendingFloor(c)) return "sick"
  if (floorWarning(g)) return "tray"
  if (c.missed < 2 && voice !== "hungry" && needsTray(c, clumps(c), serving(c).water)) return "tray"
  return voice
}

type Call = {
  rate: number
  voice: Voice
  idle: boolean
  start: number
  node?: AudioBufferSourceNode
  file?: HTMLAudioElement
}
let call: Call | undefined
let sample: Promise<AudioBuffer> | undefined

// Seconds between calls in the living room. Leave room for the player's actions.
const intervals = {
  hungry: [7, 12],
  tray: [10, 15],
  sick: [14, 22],
  normal: [18, 30],
  happy: [25, 40],
} as const

export function startHomeMeows(voice: keyof typeof intervals, pitch = 1) {
  const [min, max] = intervals[voice]
  let timer: ReturnType<typeof setTimeout>
  const schedule = () => {
    const delay = min + Math.random() * (max - min)
    timer = setTimeout(() => {
      if (document.hidden) return
      if (audioRunning() && !call) void meowSound(voice, true, pitch)
      schedule()
    }, delay * 1000)
  }
  const pause = () => clearTimeout(timer)
  const reset = () => {
    pause()
    if (!document.hidden) schedule()
  }
  reset()
  document.addEventListener("visibilitychange", reset)
  window.addEventListener("pagehide", pause)
  window.addEventListener("pageshow", reset)
  return () => {
    pause()
    document.removeEventListener("visibilitychange", reset)
    window.removeEventListener("pagehide", pause)
    window.removeEventListener("pageshow", reset)
    if (call?.idle) silenceMeow()
  }
}

// Time in the original recording, so the mouth follows changes in pitch and speed.
export function meowTime() {
  if (call?.file) return call.file.currentTime
  if (!call?.node) return -1
  return (call.node.context.currentTime - call.start) * call.rate
}

export function silenceMeow() {
  call?.node?.stop()
  call?.file?.pause()
  call = undefined
}

async function playMeowFile(next: Call) {
  if (call !== next || typeof Audio === "undefined") return
  if (!nativeMeow) {
    nativeMeow = new Audio()
    nativeMeow.preload = "none"
    nativeMeow.src = "./sounds/meow.mp3"
  }
  const file = nativeMeow
  next.file = file
  file.currentTime = 0
  file.volume = voices[next.voice].volume
  file.preservesPitch = false
  file.playbackRate = next.rate
  file.onended = () => {
    if (call === next) call = undefined
  }
  try {
    await file.play()
    return true
  } catch {
    if (call !== next) return
    call = undefined
    return false
  }
}

// Don't open the device during a denied autoplay. A rejected gesture can
// still fall back to Web Audio, unless this call was cancelled or replaced.
export async function autoGreet(voice: Voice, tapped = false, pitch = 1) {
  if (context || typeof Audio === "undefined") {
    await resumeAudio()
    return
  }
  if (call) return
  const next: Call = { voice, rate: voices[voice].rate * pitch, start: 0, idle: false }
  call = next
  const played = await playMeowFile(next)
  if (tapped && played === false && !document.hidden) return meowSound(voice, false, pitch)
  // On the first Chromium tap the native meow is already playing. Give the
  // interaction a chance to paint before opening the synchronous audio device.
  if (played && tapped && call === next && !document.hidden) {
    requestAnimationFrame(() =>
      setTimeout(() => {
        if (call === next && !document.hidden && !context) void resumeAudio()
      }, 0),
    )
  } else if (call === next && !document.hidden) await resumeAudio()
}

// On Chromium the first AudioContext synchronously opens the output device.
// Let the actual greeting open it asynchronously, then reuse the warm device.
// Leave other engines (including Chrome on iOS) on their trusted-event path.
export function greetOnTap(voice: Voice | null, pitch = 1) {
  if (!voice || context || typeof Audio === "undefined" || !navigator.userAgent.includes("Chrome/"))
    return false
  void autoGreet(voice, true, pitch)
  return true
}

export async function meowSound(voice: Voice, idle = false, pitch = 1) {
  if (call?.voice === voice && (call.node?.context.state === "running" || call.file?.paused === false)) {
    // Tapping the cat opens a panel. Keep the meow the player just heard.
    call.idle = false
    return
  }
  silenceMeow()
  const next: Call = { voice, rate: voices[voice].rate * pitch, start: 0, idle }
  call = next
  try {
    const ctx = await resumeAudio()
    if (call !== next) return
    if (!ctx) {
      if (nativeOnly) await playMeowFile(next)
      return
    }
    const buffer = await (sample ??= loadSound(ctx, "meow"))
    if (ctx !== context || call !== next) return
    const gain = ctx.createGain()
    gain.gain.value = voices[voice].volume
    const node = ctx.createBufferSource()
    node.buffer = buffer
    node.playbackRate.value = next.rate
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
    await playMeowFile(next)
  } finally {
    // A failed resume must not leave the scheduler waiting for a nonexistent call.
    if (call === next && !next.node && !next.file) call = undefined
  }
}
