import test from "node:test"
import assert from "node:assert/strict"
import { cycleLength, footstep } from "../src/model/legs.ts"
import { Stride } from "../src/model/stride.ts"
import { Lesson } from "../src/model/lesson.ts"
import { DampedMotion } from "../src/model/damped.ts"

test("Bé vừa cúi xuống được gọi dậy vẫn giữ đà, tắt chuyển động thì dừng ngay", () => {
  for (const fps of [30, 60, 90, 120]) {
    const curl = new DampedMotion()
    for (let i = 0; i < fps / 5; i++) curl.follow(1, 9, 1 / fps)
    const before = curl.value
    assert.ok(Math.abs(before - (1 - 2.8 * Math.exp(-1.8))) < 1e-6)
    assert.ok(curl.follow(0, 13, 1 / fps) > before)
    for (let i = 0; i < fps; i++) assert.ok(curl.follow(0, 13, 1 / fps) >= 0)
    assert.ok(curl.value < 0.001)
    assert.equal(curl.follow(1, 9, 0), 1)
    assert.equal(curl.follow(1, 9, 1 / fps), 1)
  }
})

test("Bé đập tay theo đà và nhắm mắt sau khi nằm xuống", () => {
  const cue = new Lesson()
  for (const fps of [30, 60, 120]) {
    let previous = 0
    for (let i = 0; i <= fps * 1.5; i++) {
      const ms = (i * 1000) / fps
      const { paw } = cue.sample("five", 3, ms)
      assert.ok(Math.abs(previous - paw) < 0.19)
      previous = paw
      const { lie, shut } = cue.sample("pretend", 3, ms)
      assert.ok(lie >= shut)
    }
    assert.equal(cue.shut, 1)
    assert.equal(cue.sample("pretend", 2, 1500).shut, 0)
    assert.equal(cue.sample("down", 3, 1500).lie, 1)
    assert.equal(cue.shut, 0)
  }
})
import { Resolution } from "../src/model/resolution.ts"
import { Turn, stepsPerTurn } from "../src/model/turn.ts"

test("Xoay theo tay, nhịp bước theo cung tròn, dừng đúng hướng ở cả ba cấp", () => {
  const spin = new Turn()
  assert.equal(spin.sample(1, 520).angle, 0)
  assert.ok(spin.weight > 0 && spin.phase > 0)
  for (const sign of [-1, 1]) {
    assert.equal(spin.sample(2, 1100, sign).angle, sign * Math.PI)
    assert.equal(spin.weight, 0)
    for (let t = 0; t <= 1500; t += 30) {
      const { angle, phase, weight, lead } = spin.sample(3, t, sign)
      assert.ok(weight >= 0 && weight <= 1)
      assert.equal(phase, Math.abs(angle) * stepsPerTurn)
      assert.ok(lead * sign >= 0)
    }
    assert.equal(spin.angle, sign * 2 * Math.PI)
    assert.equal(spin.weight, 0)
    assert.equal(spin.sample(3, 3000, sign).weight, 0)
  }
})

test("Chỉ hạ độ phân giải khi chậm liên tục, không đổi qua lại từng khung", () => {
  const res = new Resolution()
  res.reset(390, 844, 3)
  for (let i = 0; i < 120; i++) assert.equal(res.adapt(i === 10 ? 95 : 16), false)
  assert.equal(res.ratio, 1.75)
  for (let i = 0; i < 120; i++) res.adapt(33)
  assert.equal(res.ratio, 1)
  for (let i = 0; i < 120; i++) assert.equal(res.adapt(16), false)
  res.reset(1920, 1080, 2)
  assert.ok(res.ratio < 1)
})

function cross(fps: number) {
  const s = new Stride()
  s.follow(10, 20, 200, 0, false, 0)
  for (let i = 1; i <= fps; i++) {
    s.follow(10 + (100 * i) / fps, 20, 200, 1 / fps, true, 1)
  }
  return s
}

test("Nhịp chân theo quãng đường ở 30, 60 và 120 Hz, giảm dần khi dừng", () => {
  for (const fps of [30, 60, 120]) {
    const s = cross(fps)
    assert.ok(s.x > 106 && s.x <= 110)
    assert.ok(s.turn > 0.95)
    for (let i = 0; i < fps; i++) s.follow(110, 20, 200, 1 / fps, false, 0)
    assert.ok(Math.abs(s.phase - (100 * Math.PI) / cycleLength) < 0.01)
    assert.ok(s.weight < 0.001 && s.turn < 0.001)
  }
})
test("Quay đầu có đà, đổi kích thước và giảm chuyển động bỏ quán tính", () => {
  const s = cross(60)
  s.follow(100, 20, 200, 1 / 60, true, -1)
  assert.ok(s.turn > 0 && s.x > 100)
  for (let i = 0; i < 20; i++) s.follow(100 - 3 * i, 20, 200, 1 / 60, true, -1)
  assert.ok(s.turn < -0.8)
  s.follow(45, 88, 120, 0, false, 0)
  assert.deepEqual([s.turn, s.phase, s.weight, s.x, s.y, s.size], [0, 0, 0, 45, 88, 120])
})
test("Bé lùi xa vẫn nhấc chân, đứng yên thì không bước tại chỗ", () => {
  const s = new Stride()
  s.follow(100, 100, 150, 0, false, 0)
  s.follow(100, 100, 150, 1 / 60, false, 0)
  assert.equal(s.phase, 0)
  s.follow(100, 100, 140, 1 / 60, true, 1)
  assert.ok(s.phase > 0)
})

test("Chuyển trọng lượng và quay đầu liên tục ở 30, 60, 90 và 120 Hz", () => {
  let reference: Stride | undefined
  for (const fps of [30, 60, 90, 120]) {
    const s = new Stride()
    for (let i = 0; i < fps * 2; i++) {
      const load = i < fps ? 1 : 0
      const side = i < fps / 2 ? 1 : -1
      const { weight, turn } = s
      s.balance(load, side, 1 / fps)
      assert.ok(Math.abs(weight - s.weight) * fps < 3.7)
      assert.ok(Math.abs(turn - s.turn) * fps < 9)
      // The first frame after reversal must still face the previous direction.
      if (i === fps / 2) assert.ok(s.turn > 0)
      if (i === fps - 1) assert.ok(s.turn < -0.95 && s.weight > 0.99)
    }
    reference ??= s
    assert.ok(Math.abs(reference.weight - s.weight) < 1e-6)
    assert.ok(Math.abs(reference.turn - s.turn) < 1e-6)
  }
})

test("Bé chạy tăng sải chân, không tăng nhịp vô hạn hay bước thêm khi dừng", () => {
  const s = new Stride()
  for (let i = 0; i < 60; i++) {
    const before = s.phase
    s.advance(2, 1 / 60)
    assert.ok(s.phase - before <= 21 / 60 + 1e-9)
  }
  assert.ok(s.span > 1.5 && s.span <= 1.55)
  const end = s.phase
  s.advance(0, 1 / 60)
  assert.equal(s.phase, end)
  s.follow(0, 0, 200, 0, false, 0)
  assert.equal(s.span, 1)
  s.balance(1, 1, 1 / 60)
  s.balance(0, 0, 0)
  assert.deepEqual([s.weight, s.turn], [0, 0])
})
test("Chân trụ giữ nguyên vị trí trên sàn, chân vung nhấc lên", () => {
  const foot = { z: 0, lift: 0 }
  footstep(0, 0, foot)
  const start = foot.z
  for (let i = 1; i <= 55; i++) {
    footstep((2 * Math.PI * i) / 100, 0, foot)
    assert.ok(Math.abs(foot.z + (cycleLength * i) / 100 - start) < 1e-6)
    assert.equal(foot.lift, 0)
  }
  footstep(2 * Math.PI * 0.78, 0, foot)
  assert.ok(foot.lift > 6)
})

test("Bàn chân đổi từ tì sang nhấc và chạm đất không giật ngược", () => {
  const foot = { z: 0, lift: 0 }
  const at = (t: number) => {
    footstep(t * 2 * Math.PI, 0, foot)
    return foot.z
  }
  const dt = 0.00001
  for (const t of [0.57, 1]) {
    const before = (at(t) - at(t - dt)) / dt
    const after = (at(t + dt) - at(t)) / dt
    assert.ok(Math.abs(after - before) < 0.01)
  }
})
