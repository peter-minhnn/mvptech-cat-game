import { strict as assert } from "node:assert"
import { test } from "node:test"
import { catFrame } from "../src/pixels.ts"

test("Vuốt đầu, dụi má và nghe chuông có tư thế riêng, sau đó về nhịp nghỉ", () => {
  const still = (action: "left" | "right" | "bell" | "stroke") => catFrame("content", 400, -1, action)
  assert.ok(still("stroke").blink)
  assert.equal(still("stroke").lean, 0)
  assert.ok(still("left").lean < 0)
  assert.ok(still("right").lean > 0)
  assert.ok(still("bell").ear > 0 && still("bell").look > 0 && !still("bell").blink)
  for (const action of ["left", "right", "bell", "stroke"] as const)
    assert.deepEqual(catFrame("content", 1100, -1, action), catFrame("content", 1100))
})

test("Bé sợ rụt đầu vào thùng, bé đói vươn chân về phía bát", () => {
  const frames = Array.from({ length: 80 }, (_, i) => i * 100)
  assert.ok(frames.some((t) => catFrame("shy", t).duck > 0))
  assert.ok(frames.some((t) => catFrame("hungry", t).reach > 0))
  for (const pose of ["normal", "sulking", "sick", "content", "sleeping"] as const) {
    assert.ok(frames.every((t) => !catFrame(pose, t).duck && !catFrame(pose, t).reach))
  }
})

test("Miệng mở theo tiếng meo và khép lại ở hai khoảng lặng của bản ghi", () => {
  assert.equal(catFrame("wet", 0).mouth, 0)
  assert.equal(catFrame("wet", 0, 0.05).mouth, 0)
  assert.ok(catFrame("normal", 0, 0.3).mouth > 0)
  assert.ok(catFrame("happy", 0, 1).mouth > 0)
  assert.equal(catFrame("normal", 0, 1.3).mouth, 0)
  assert.equal(catFrame("sleeping", 0, 0.3).mouth, 0)
})

test("Bé run khi bị ướt, vẫy chân khi vui và vẫn thở khi ngủ", () => {
  const ticks = Array.from({ length: 60 }, (_, i) => i * 100)
  assert.ok(ticks.some((t) => catFrame("wet", t).shiver !== 0))
  assert.ok(ticks.some((t) => catFrame("happy", t).wave > 0))
  const sleeping = ticks.map((t) => catFrame("sleeping", t))
  assert.ok(sleeping.every((f) => !f.look && !f.shiver && !f.wave))
  assert.ok(new Set(sleeping.map((f) => f.breath)).size > 1)
})
