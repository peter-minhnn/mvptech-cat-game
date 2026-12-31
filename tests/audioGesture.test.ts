import assert from "node:assert/strict"
import { test } from "node:test"
import { audioRunning, greetOnTap, silenceMeow } from "../src/audio.ts"

test("Lần chạm đầu mở thiết bị bằng tiếng chào, không mở trùng hoặc phát lại sau khi tắt loa", async (t) => {
  let starts = 0
  let contexts = 0
  let afterPaint: FrameRequestCallback | undefined
  let finish!: () => void
  let fail!: () => void
  const browser = { userAgent: "CriOS/125 Mobile Safari/604.1" }
  class Player {
    play() {
      starts++
      return new Promise<void>((resolve, reject) => {
        finish = resolve
        fail = reject
      })
    }
    pause() {}
  }
  class Context {
    state = "running"
    constructor() {
      contexts++
    }
  }
  for (const [key, value] of Object.entries({
    navigator: browser,
    requestAnimationFrame: (callback: FrameRequestCallback) => {
      afterPaint = callback
      return 1
    },
    AudioContext: Context,
    Audio: Player,
    document: { hidden: false },
  })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  const settle = () => new Promise<void>((resolve) => setImmediate(resolve))
  assert.equal(greetOnTap("normal"), false)
  browser.userAgent = "Chrome/125 Mobile Safari/537.36"
  assert.equal(greetOnTap(null), false)
  assert.equal(greetOnTap("hungry"), true)
  assert.equal(greetOnTap("hungry"), true)
  assert.equal(starts, 1)
  assert.equal(contexts, 0)
  silenceMeow()
  fail()
  await settle()
  assert.equal(contexts, 0)
  assert.equal(greetOnTap("wet"), true)
  silenceMeow()
  finish()
  await settle()
  assert.equal(contexts, 0)
  assert.equal(greetOnTap("normal"), true)
  finish()
  await settle()
  assert.ok(afterPaint)
  silenceMeow()
  afterPaint(20)
  await new Promise((resolve) => setTimeout(resolve, 10))
  assert.equal(contexts, 0)
  assert.equal(greetOnTap("happy"), true)
  assert.equal(contexts, 0)
  finish()
  await settle()
  assert.equal(contexts, 0)
  assert.ok(afterPaint)
  afterPaint(40)
  await new Promise((resolve) => setTimeout(resolve, 10))
  assert.equal(contexts, 1)
  assert.ok(audioRunning())
  assert.equal(greetOnTap("happy"), false)
  silenceMeow()
})
