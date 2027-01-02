import assert from "node:assert/strict"
import { test } from "node:test"
import { LookMotion, Walker, entry, passage, petPitch, walkable } from "../src/model/walk.ts"

test("Từ cửa vào bếp, qua phòng ngủ và về thảm ở 30, 60, 120 Hz", () => {
  for (const hz of [30, 60, 120]) {
    const p = new Walker()
    assert.equal(p.nearby, false)
    for (const room of [0, 2, 0, 1, 2, 1]) {
      p.visit(room, false)
      for (let frame = 0; frame < hz * 5 && p.touring; frame++) {
        const { x, z } = p
        p.step(1 / hz)
        assert.ok(walkable(p.x, p.z))
        assert.ok(Math.hypot(p.x - x, p.z - z) < 3.51 / hz)
      }
      assert.equal(p.touring, false)
      assert.equal(p.room, room)
      assert.equal(p.z, passage)
      assert.equal(p.nearby, room === 1)
    }
  }
})

test("Tường, thảm và giường chặn bước đi, đường chéo không tăng tốc", () => {
  const p = new Walker()
  for (let i = 0; i < 100; i++) p.move(1, 0, 1 / 30)
  assert.ok(p.x < 1 && p.z === entry.z)
  for (let i = 0; i < 100; i++) p.move(0, 1, 1 / 30)
  assert.ok(p.z >= 0.77 && p.z < 0.9)
  p.visit(2, true)
  for (let i = 0; i < 100; i++) p.move(-1, 1, 1 / 30)
  assert.equal(p.room, 2)
  assert.ok(walkable(p.x, p.z))
  p.visit(1, true)
  p.move(-1, -1, 1 / 60)
  assert.ok(Math.abs(Math.hypot(p.x, p.z - passage) - 2.55 / 60) < 1e-8)
})

test("Chạm hoặc tự lái ngắt dẫn đường, quay lại đúng hướng mới vuốt được bé", () => {
  const p = new Walker()
  p.visit(0, false)
  p.step(0.05)
  p.move(0, -1, 0.05)
  assert.equal(p.touring, false)
  p.visit(1, true)
  p.visit(2, false)
  p.look(Math.PI, 8)
  assert.equal(p.touring, false)
  assert.equal(p.nearby, false)
  assert.ok(p.pitch < Math.PI / 2)
  p.visit(1, false)
  for (let i = 0; i < 120; i++) p.step(1 / 60)
  assert.equal(p.touring, false)
  assert.ok(p.nearby && Math.abs(p.pitch - petPitch) < 0.01)
})

test("Chạm sàn giữ nguyên góc nhìn và dừng trước vật cản", () => {
  for (const instant of [false, true]) {
    const p = new Walker()
    p.goTo(0, -1.3, instant)
    for (let i = 0; i < 180; i++) p.step(1 / 60)
    assert.equal(p.pitch, entry.pitch)
    assert.equal(p.yaw, 0)
    assert.ok(p.z >= 0.77 && p.z < 0.83)
    p.goTo(6, p.z, instant)
    p.look(0.1, 0)
    assert.equal(p.touring, false)
    assert.ok(walkable(p.x, p.z))
  }
})

test("Quay theo tổng quãng rê ở 30, 60, 120 Hz, không trôi khi dừng", () => {
  for (const hz of [30, 60, 120]) {
    const p = new Walker()
    const look = new LookMotion()
    look.add(0.36, -0.2)
    look.add(0.44, 0.1)
    look.step(p, 1 / hz, false)
    assert.ok(p.yaw > 0 && p.yaw < 0.8)
    for (let i = 1; i < hz; i++) look.step(p, 1 / hz, false)
    assert.ok(Math.abs(p.yaw - 0.8) < 1e-9)
    assert.ok(Math.abs(p.pitch - entry.pitch + 0.1) < 1e-9)
    const angle = p.yaw
    look.add(0.5, 0)
    look.clear()
    look.step(p, 1 / hz, false)
    assert.equal(p.yaw, angle)
    look.add(0.5, 0)
    look.step(p, 0, true)
    assert.equal(p.yaw, angle + 0.5)
  }
})

test("Dẫn đến vật trong nhà giữ tâm ngắm ở các tốc độ khung hình, cho phép tự rẽ", () => {
  for (const hz of [30, 60, 120]) {
    const p = new Walker()
    p.yaw = Math.PI * 7
    for (const [room, x, y, z] of [[1, -0.95, 0.17, -0.31], [0, -4.94, 1.26, -2.23],
      [2, 4.42, 0.9, -1.32], [1, -0.95, 0.2, -0.41]]) {
      const instant = new Walker()
      instant.visit(room, true, { x, y, z })
      p.visit(room, false, { x, y, z })
      for (let i = 0; i < 6 * hz && p.touring; i++) {
        p.step(1 / hz)
        assert.ok(walkable(p.x, p.z))
      }
      assert.equal(p.touring, false)
      assert.equal(p.room, room)
      assert.ok(Math.cos(p.yaw - instant.yaw) > 0.9998)
      assert.ok(Math.abs(p.pitch - instant.pitch) < 0.011)
    }
    p.visit(0, false, { x: -4.94, y: 1.26, z: -2.23 })
    p.step(1 / hz)
    p.look(0.1, 0)
    assert.equal(p.touring, false)
  }
})
