import assert from "node:assert/strict"
import { test } from "node:test"
import { aim, flightTime, newMatch, receiver, tick, type Match } from "../src/play.ts"
import { catchY, playLayout, serveY } from "../src/playLayout.ts"
import { ballPose, featherSpring, grabBall, pullBall, rollBall, pounce } from "../src/toyMotion.ts"

test("Bé lấy đà, chạm lông vũ ở đỉnh rồi đáp xuống mà không trượt qua đích", () => {
  for (const direction of [1, -1]) {
    const from = 100
    const contact = from + 50 * direction
    const end = from + 86 * direction
    assert.equal(pounce(0.13, from, contact, end).crouch, 1)
    const top = pounce(0.63, from, contact, end)
    assert.equal(top.x, contact)
    assert.equal(top.air, 1)
    let last = from
    for (let i = 0; i <= 100; i++) {
      const { x, air } = pounce(i / 100, from, contact, end)
      assert.ok(air >= 0 && air <= 1)
      assert.ok((x - last) * direction >= 0 && Math.abs(x - last) < 1.6)
      last = x
    }
    assert.equal(last, end)
  }
})

test("Kéo đổi hướng không tua nhanh cú nhảy, lưu chuỗi trúng rồi đếm lại khi hụt", () => {
  const m: Match = newMatch("wand", 1)
  aim(m, [204, 41], false)
  const ms = flightTime(m)
  tick(m, 90)
  aim(m, [110, 50], false)
  assert.equal(flightTime(m), ms)
  tick(m, 280)
  aim(m, [182, 55], false)
  assert.equal(m.x, 110)
  tick(m, ms - 370)
  assert.equal(m.streak, 1)
  const restored = JSON.parse(JSON.stringify(m)) as Match
  tick(restored, 520)
  aim(restored, [199, 55], false)
  tick(restored, 800)
  assert.equal(restored.bestStreak, 2)
  tick(restored, 520)
  aim(restored, [44, 55], false)
  tick(restored, 55)
  aim(restored, [192, 55], false)
  tick(restored, 800)
  assert.equal(restored.streak, 0)
  assert.equal(restored.score, 2)
  assert.equal(restored.bestStreak, 2)
})

test("Hủy kéo len trả bóng về giữa thảm mà không ghi điểm", () => {
  const l = playLayout(180)
  const m = newMatch("ball", 4)
  const grip = grabBall(l, [l.centre, serveY], 0)
  pullBall(l, grip, [45, 170], 100)
  const held = ballPose(m, l, false, grip)
  grip.cancel = { time: m.elapsed, x: grip.x, y: grip.y }
  assert.deepEqual(ballPose(m, l, false, grip), held)
  tick(m, 110)
  const mid = ballPose(m, l, false, grip)
  assert.ok(held.x < mid.x && mid.x < l.centre)
  tick(m, 115)
  assert.deepEqual(ballPose(m, l, false, grip), ballPose(m, l, false))
  assert.equal(m.score, 0)
})

test("Giữ cuộn len dưới tay, thả tại chỗ đó, bé vỗ cho lăn về rồi tính một điểm", () => {
  for (const w of [112, 125, 260, 548]) {
    const l = playLayout(w)
    const m: Match = newMatch("ball", 14)
    const grip = grabBall(l, [l.centre, serveY], 0)
    const x = l.xAt(receiver(m))
    pullBall(l, grip, [x, catchY], 130)
    const held = ballPose(m, l, false, grip)
    assert.equal(m.phase, "ready")
    assert.ok(held.x < l.centre && held.y < serveY)
    rollBall(m, l, [x, catchY], false, grip)
    const start = ballPose(m, l, false)
    assert.ok(Math.abs(start.x - held.x) < 0.01)
    assert.equal(start.y, held.y)
    tick(m, 220)
    const copy = JSON.parse(JSON.stringify(m)) as Match
    assert.deepEqual(ballPose(copy, l, false), ballPose(m, l, false))
    tick(copy, 240)
    assert.equal(copy.score, 1)
    assert.equal(ballPose(copy, l, false).squash, 1)
    rollBall(copy, l, [x, catchY], false)
    tick(copy, 148)
    const rebound = ballPose(copy, l, false)
    assert.ok(rebound.lift > 0)
    assert.ok(rebound.x > held.x && rebound.x < l.centre)
    tick(copy, 400)
    assert.equal(copy.score, 1)
    assert.equal(copy.roll, undefined)
    assert.equal(ballPose(copy, l, false).x, l.centre)
  }
})

test("Cùng hướng vuốt, lực thả thay đổi quán tính, giảm chuyển động vẫn giữ điểm", () => {
  const l = playLayout(240)
  const g = (time: number, still = false) => {
    const m: Match = newMatch("ball", 21)
    const grip = grabBall(l, [l.centre, serveY], 0)
    const x = (l.xAt(receiver(m)) + l.centre) / 2
    const y = (serveY + catchY) / 2
    pullBall(l, grip, [x, y], time)
    rollBall(m, l, [x, y], still, grip)
    tick(m, 170)
    const pose = ballPose(m, l, still)
    tick(m, 300)
    assert.equal(m.score, 1)
    return pose
  }
  const fast = g(36),
    slow = g(800)
  assert.ok(fast.x < slow.x)
  assert.ok(fast.lift > slow.lift)
  assert.ok(fast.angle < slow.angle)
  assert.equal(g(36, true).angle, 0)
  assert.equal(g(36, true).lift, 0)
})

test("Lượt cũ không ghi điểm xuất phát vẫn lăn đúng sau khi xoay máy", () => {
  const m: Match = { ...newMatch("ball", 7), phase: "flight", elapsed: 175, since: 0, hit: true }
  for (const w of [112, 550]) {
    const l = playLayout(w)
    const ball = ballPose(m, l, false)
    assert.ok(Number.isFinite(ball.angle))
    assert.ok(ball.x > l.centre && ball.x < l.w)
    assert.ok(ball.y > catchY && ball.y < serveY)
  }
})

test("Lông vũ nghiêng theo quán tính, nảy khi buông rồi dần dừng", () => {
  const swing = featherSpring()
  assert.equal(swing(35, 0, true), 0)
  assert.ok(swing(80, 16, true) < 0)
  let value = 0
  for (let t = 32; t <= 2000; t += 16) value = swing(80, t, true)
  assert.ok(Math.abs(value) < 0.04)
  assert.ok(swing(80, 2016, false) > 0)
  for (let t = 2032; t <= 4000; t += 16) value = swing(80, t, false)
  assert.ok(Math.abs(value) < 0.04)
})
