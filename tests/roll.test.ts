import test from "node:test"
import assert from "node:assert/strict"
import { Roll } from "../src/model/roll.ts"

test("Bé chuyền len đủ gần để bắt, không đẩy bóng đã nằm ngoài tầm chân", () => {
  for (const fps of [30, 60, 120]) {
    const ball = new Roll()
    ball.width = 390
    ball.radius = 25
    ball.move(330, 0)
    assert.equal(ball.pass(330), true)
    for (let i = 0; i < fps * 2; i++) ball.step(1 / fps)
    assert.ok(ball.x > 130 && ball.x < 145)
    assert.equal(ball.height, 0)
    assert.equal(ball.pass(330), false)
    assert.equal(ball.vx, 0)
  }
})

test("Len nảy khỏi mép tô và trượt ra chỗ trống khi thả trên khay", () => {
  for (const fps of [30, 60, 120]) {
    for (const x of [20, 75, 136]) {
      const ball = new Roll()
      ball.width = 390
      ball.radius = 20
      ball.ceiling = 600
      ball.reserve(35, 105, 25)
      ball.move(x, x === 136 ? 0 : 145)
      assert.equal(ball.x, x)
      ball.vx = -80
      for (let i = 0; i < 3 * fps; i++) ball.step(1 / fps)
      assert.ok(ball.x >= 130 && ball.x < 195)
      assert.equal(ball.step(1 / fps), false)
      assert.ok(Math.abs(ball.angle - ball.x / ball.radius) < 1e-6)
    }
  }
})

function drop(fps: number, vx: number) {
  const ball = new Roll()
  ball.radius = 24
  ball.width = 390
  ball.ceiling = 580
  ball.move(120, 212)
  ball.vx = vx
  for (let i = 0; i < fps * 3; i++) {
    const moving = ball.step(1 / fps)
    assert.ok(ball.x >= 24 && ball.x <= 366 && ball.height >= 0)
    if (!moving) return ball
  }
  throw Error("Bóng không dừng")
}
test("Len rơi rồi lăn theo đà, dừng ở chỗ mới và xoay đúng quãng đường", () => {
  const base = drop(60, 215)
  assert.ok(base.x > 180 && base.x < 305)
  for (const fps of [30, 60, 120]) {
    const b = drop(fps, 215)
    assert.ok(Math.abs(base.x - b.x) < 1)
    assert.ok(Math.abs(b.angle - b.x / b.radius) < 1e-6)
    assert.equal(b.height, 0)
    assert.equal(b.step(1 / fps), false)
  }
})
test("Kéo cùng quãng đường và thời gian cho vận tốc thả như nhau ở các tần số lấy mẫu", () => {
  for (const hz of [30, 60, 120, 240]) {
    const b = new Roll()
    b.width = 390
    b.ceiling = 580
    b.move(30, 0)
    for (let i = 1; i <= hz / 2; i++) b.drag(30 + (480 * i) / hz, (240 * i) / hz, 1 / hz)
    b.release(0)
    assert.equal(b.x, 270)
    assert.ok(Math.abs(b.vx - 480) < 0.01 && Math.abs(b.vy - 240) < 0.01)
    b.release(0.25)
    assert.equal(b.vx, -48)
    assert.ok(Math.abs(b.vy) < 1)
  }
})

test("Chạm biên bật lại, chân mèo đá được bóng đã dừng", () => {
  const b = drop(60, 950)
  assert.ok(b.x < 360)
  const start = b.x
  b.kick(-1, 125)
  b.step(0.016)
  assert.ok(b.height > 0 && b.x < start)
})
