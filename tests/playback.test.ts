import assert from "node:assert/strict"
import { test, type TestContext } from "node:test"
import {
  audioRunning,
  meowSound,
  meowTime,
  onAudioChange,
  playbackSession,
  resumeAudio,
  ringBell,
  setRain,
  silenceMeow,
  startHomeMeows,
} from "../src/audio.ts"

function mockPlayback(t: TestContext) {
  const playback = {
    starts: 0,
    stops: 0,
    tones: 0,
    finish: () => {},
    blocked: null as Promise<void> | null,
  }
  class FakeContext {
    state = "suspended"
    onstatechange?: () => void
    async resume() {
      if (playback.blocked) return playback.blocked
      this.state = "running"
      this.onstatechange?.()
    }
    async decodeAudioData() {
      return {}
    }
    createGain() {
      return {
        gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {},
        disconnect() {},
      }
    }
    createOscillator() {
      return {
        frequency: {},
        connect() {},
        start() {
          playback.tones++
        },
        stop() {},
      }
    }
    createBufferSource() {
      return {
        context: this,
        playbackRate: {},
        connect: (gain: unknown) => gain,
        onended() {},
        start() {
          playback.starts++
          playback.finish = () => this.onended()
        },
        stop: () => playback.stops++,
      }
    }
  }

  const previous = Object.getOwnPropertyDescriptor(globalThis, "AudioContext")
  Object.defineProperty(globalThis, "AudioContext", { configurable: true, value: FakeContext })
  t.mock.method(globalThis, "fetch", async () => new Response(new Uint8Array(1)))
  t.after(async () => {
    silenceMeow()
    const ctx = await resumeAudio()
    if (ctx) Object.assign(ctx, { state: "closed" })
    if (previous) Object.defineProperty(globalThis, "AudioContext", previous)
    else Reflect.deleteProperty(globalThis, "AudioContext")
  })
  return playback
}

test("Chạm để bật tiếng sau khi trình duyệt chặn phát hoặc ngắt giữa tiếng meo", async (t) => {
  const playback = mockPlayback(t)
  const states: boolean[] = []
  t.after(onAudioChange(() => states.push(audioRunning())))
  let release!: () => void
  playback.blocked = new Promise<void>((resolve) => {
    release = resolve
  })
  const startup = resumeAudio()
  assert.equal(audioRunning(), false)
  playback.blocked = null
  const ctx = await resumeAudio()
  assert.ok(ctx)
  release()
  assert.equal(await startup, ctx)
  assert.equal(states.at(-1), true)
  await meowSound("hungry")
  await meowSound("hungry")
  assert.equal(playback.starts, 1)

  Object.assign(ctx, { state: "suspended" })
  await meowSound("hungry")
  assert.equal(audioRunning(), true)
  assert.equal(playback.stops, 1)
  assert.equal(playback.starts, 2)
  const pending = meowSound("happy")
  silenceMeow()
  await pending
  assert.equal(playback.starts, 2)
})

test("Chuông chờ lần chạm mở lại âm thanh và không phát muộn sau khi rời trang", async (t) => {
  const playback = mockPlayback(t)
  Object.defineProperty(globalThis, "document", { configurable: true, value: { hidden: false } })
  t.after(() => {
    playbackSession(false)
    Reflect.deleteProperty(globalThis, "document")
  })
  await ringBell()
  assert.equal(playback.tones, 2)
  const ctx = await resumeAudio()
  assert.ok(ctx)
  Object.assign(ctx, { state: "suspended" })
  let release!: () => void
  playback.blocked = new Promise<void>((resolve) => {
    release = resolve
  })
  const pending = ringBell()
  playbackSession(false)
  playback.blocked = null
  Object.assign(ctx, { state: "running" })
  release()
  await pending
  assert.equal(playback.tones, 2)
  await ringBell()
  assert.equal(playback.tones, 4)
})

test("Yêu cầu phiên phát của trình duyệt khi bật loa và trả lại khi rời game", (t) => {
  const previous = Object.getOwnPropertyDescriptor(navigator, "audioSession")
  const session = { type: "auto" }
  Object.defineProperty(navigator, "audioSession", { configurable: true, value: session })
  t.after(() => {
    if (previous) Object.defineProperty(navigator, "audioSession", previous)
    else Reflect.deleteProperty(navigator, "audioSession")
  })
  playbackSession(true)
  assert.equal(session.type, "playback")
  playbackSession(false)
  assert.equal(session.type, "auto")
})

test("Bé tự kêu nhiều lần, nghỉ khi ẩn tab và nhường tiếng cho thao tác vuốt ve", async (t) => {
  const playback = mockPlayback(t)
  await resumeAudio()
  const page = Object.assign(new EventTarget(), { hidden: false })
  const browser = new EventTarget()
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser })
  Object.defineProperty(globalThis, "document", { configurable: true, value: page })
  t.after(() => {
    Reflect.deleteProperty(globalThis, "window")
    Reflect.deleteProperty(globalThis, "document")
  })
  t.mock.timers.enable({ apis: ["setTimeout"] })
  t.mock.method(Math, "random", () => 0)
  const tick = async (seconds: number) => {
    t.mock.timers.tick(seconds * 1000)
    await new Promise<void>((resolve) => setImmediate(resolve))
  }
  const stop = startHomeMeows("hungry")
  await tick(6)
  assert.equal(playback.starts, 0)
  browser.dispatchEvent(new Event("pagehide"))
  await tick(30)
  assert.equal(playback.starts, 0)
  browser.dispatchEvent(new Event("pageshow"))
  await tick(6)
  await tick(1)
  assert.equal(playback.starts, 1)
  playback.finish()
  await tick(7)
  assert.equal(playback.starts, 2)
  playback.finish()
  page.hidden = true
  page.dispatchEvent(new Event("visibilitychange"))
  await tick(60)
  assert.equal(playback.starts, 2)
  page.hidden = false
  page.dispatchEvent(new Event("visibilitychange"))
  await tick(7)
  assert.equal(playback.starts, 3)
  await meowSound("hungry")
  stop()
  assert.equal(playback.stops, 0)
  playback.finish()
  await tick(60)
  assert.equal(playback.starts, 3)
  const stopHappy = startHomeMeows("happy")
  await tick(24)
  assert.equal(playback.starts, 3)
  await tick(1)
  assert.equal(playback.starts, 4)
  stopHappy()
  assert.equal(playback.stops, 1)
})

test("Trình duyệt thiếu Web Audio vẫn phát và dừng được cả hai tệp MP3", async (t) => {
  const files = new Map<string, Player>()
  class Player {
    loop = false
    paused = true
    volume = 0
    currentTime = 0
    playbackRate = 1
    constructor(src?: string) {
      if (src) this.src = src
    }
    set src(src: string) {
      files.set(src, this)
    }
    async play() {
      this.paused = false
    }
    pause() {
      this.paused = true
    }
  }
  const previous = Object.getOwnPropertyDescriptor(globalThis, "Audio")
  Object.defineProperty(globalThis, "Audio", { configurable: true, value: Player })
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "Audio", previous)
    else Reflect.deleteProperty(globalThis, "Audio")
  })
  await setRain(true)
  await meowSound("hungry")
  const rain = files.get("./sounds/rain.mp3")!
  const cat = files.get("./sounds/meow.mp3")!
  assert.ok(rain.loop && !rain.paused && !cat.paused)
  assert.equal(cat.volume, 1)
  cat.currentTime = 0.32
  assert.equal(meowTime(), 0.32)
  await meowSound("happy")
  assert.equal(meowTime(), 0)
  assert.ok(cat.volume < 1)
  silenceMeow()
  await setRain(false)
  assert.ok(rain.paused && cat.paused)
  assert.equal(meowTime(), -1)
})
