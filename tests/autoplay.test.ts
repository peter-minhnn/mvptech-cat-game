import assert from "node:assert/strict"
import { test } from "node:test"
import { autoGreet, audioRunning, meowTime, silenceMeow } from "../src/audio.ts"

test("Chỉ khởi tạo Web Audio khi trình duyệt đã cho phát tiếng chào", async (t) => {
  const history: string[] = []
  let mode: "deny" | "allow" | "pending" = "deny"
  let finish: () => void = () => {}
  class Greeting {
    preload = ""
    currentTime = 0
    set src(src: string) {
      history.push(this.preload + " " + src)
    }
    async play() {
      history.push(mode)
      if (mode === "deny") throw Error("autoplay blocked")
      if (mode === "pending")
        await new Promise<void>((resolve) => {
          finish = resolve
        })
      this.currentTime = 0.4
    }
    pause() {
      history.push("pause")
    }
  }
  class Context {
    state = "running"
    constructor() {
      history.push("Web Audio")
    }
  }
  for (const [name, value] of Object.entries({
    Audio: Greeting,
    AudioContext: Context,
    document: { hidden: false },
  })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name)
    Object.defineProperty(globalThis, name, { configurable: true, value })
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous)
      else Reflect.deleteProperty(globalThis, name)
    })
  }
  await autoGreet("wet")
  assert.deepEqual(history, ["none ./sounds/meow.mp3", "deny"])
  assert.equal(audioRunning(), false)
  assert.equal(meowTime(), -1)
  mode = "pending"
  const pending = autoGreet("wet")
  silenceMeow()
  finish()
  await pending
  assert.equal(audioRunning(), false)
  assert.equal(meowTime(), -1)
  mode = "allow"
  await autoGreet("wet")
  assert.equal(meowTime(), 0.4)
  assert.ok(audioRunning())
  assert.deepEqual(history.slice(2), ["pending", "pause", "allow", "Web Audio"])
  silenceMeow()
})
