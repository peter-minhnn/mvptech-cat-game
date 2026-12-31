import assert from "node:assert/strict"
import { test } from "node:test"
import { newMatch, receiver, tick, type Match } from "../src/play.ts"
import { catchY, playLayout, serveY } from "../src/playLayout.ts"
import { ballPose, featherSpring, grabBall, pullBall, rollBall } from "../src/toyMotion.ts"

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
