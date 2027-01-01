import { strict as assert } from "node:assert"
import { test } from "node:test"
import { rainLoop, roomVoice, voiceFor, voices } from "../src/audio.ts"
import { adopt, advance, care, newGame } from "../src/game.ts"

test("Bé kêu to hơn khi đói, nhẹ và chậm hơn khi ốm", () => {
  assert.ok(voices.hungry.volume > voices.normal.volume)
  assert.ok(voices.hungry.volume > voices.happy.volume)
  assert.ok(voices.sick.volume < voices.normal.volume)
  assert.ok(voices.sick.rate < voices.normal.rate)
})

test("Bé chỉ hết đói sau khi ăn thành công, dù đã uống nước hoặc chơi", () => {
  const g = newGame()
  assert.equal(voiceFor(g.cat), "wet")
  adopt(g, 0, "Mít")
  g.coins = 0
  care(g, "water")
  care(g, "play")
  care(g, "food") // chưa đủ xu
  assert.equal(voiceFor(g.cat), "hungry")
  g.coins = 20
  care(g, "food")
  assert.equal(voiceFor(g.cat), "happy")
  advance(g, 1)
  assert.equal(voiceFor(g.cat), "hungry")
})

test("Giọng yếu khi ốm, im lặng khi ngủ hoặc nằm viện", () => {
  const g = newGame()
  adopt(g, 0, "Mít")
  advance(g, 3)
  const cat = g.cat!
  assert.equal(voiceFor(cat), "sick")
  care(g, "health")
  assert.equal(voiceFor(cat), "hungry")
  g.coins = 20
  care(g, "food")
  assert.equal(voiceFor(cat), "normal")
  cat.asleep = true
  assert.equal(voiceFor(cat), null)
  advance(g, 7)
  assert.ok(cat.deadline)
  assert.equal(voiceFor(cat), null)
})

test("Giọng gọi dọn khay dừng khi sạch, nhường lúc đói, ốm hoặc ngủ", () => {
  const g = newGame()
  adopt(g, 0, "Mít")
  const c = g.cat!
  care(g, "water")
  assert.equal(roomVoice(g), "hungry")
  care(g, "food")
  assert.equal(roomVoice(g), "tray")
  assert.ok(voices.tray.volume < voices.hungry.volume && voices.tray.rate > voices.normal.rate)
  c.scooped = [1, 2]
  assert.equal(roomVoice(g), "tray")
  care(g, "litter")
  assert.equal(roomVoice(g), "normal")
  g.day = c.greeted = 6
  c.tasks = []
  c.missed = 2
  assert.equal(roomVoice(g), "tray")
  c.missed = 3
  assert.equal(roomVoice(g), "sick")
  c.asleep = true
  assert.equal(roomVoice(g), null)
})

for (const rate of [44100, 48000]) {
  test("Nối tiếng mưa liên tục, không chèn phần im lặng ở " + rate + " Hz", () => {
    // A ramp with silent margins makes an off-by-one error at the seam observable.
    const samples = new Float32Array(10 * rate)
    const pad = Math.round(rate * 0.08)
    const fade = Math.round(rate * 1.25)
    for (let i = pad; i < samples.length - pad; i++) samples[i] = i / samples.length
    const loop = rainLoop(samples, rate)
    assert.equal(loop.length, samples.length - pad * 2 - fade)
    assert.equal(loop[0], samples[pad + fade])
    assert.equal(loop[loop.length - fade], samples[samples.length - pad - fade])
    assert.ok(Math.abs(loop[loop.length - 1] - loop[0]) < 0.0001)
    assert.ok(loop.every((sample) => sample > 0))
  })
}
test("Hai phần chồng tiếng có tổng công suất không đổi", () => {
  const rate = 48000
  const left = new Float32Array(10 * rate)
  const right = new Float32Array(10 * rate)
  left.fill(1, 0, 2 * rate)
  right.fill(1, 8 * rate)
  const a = rainLoop(left, rate),
    b = rainLoop(right, rate)
  for (let i = a.length - rate * 1.25; i < a.length; i++) {
    assert.ok(Math.abs(a[i] ** 2 + b[i] ** 2 - 1) < 1e-6)
  }
})
