import assert from "node:assert/strict"
import test from "node:test"
import { Group, InstancedMesh, Color, Matrix4, Object3D, SphereGeometry } from "three"
import { Art } from "../src/model/art.ts"
import { Resolution } from "../src/model/resolution.ts"
import { yarn } from "../src/model/yarn.ts"

test("Giữ nét ở 30 fps, bỏ qua khựng lẻ và không cộng dồn qua lúc nghỉ", () => {
  const res = new Resolution()
  res.reset(320, 568, 1)
  for (let i = 0; i < 120; i++) assert.equal(res.adapt(i === 23 ? 2200 : 33), false)
  res.pause()
  for (let i = 0; i < 5; i++) {
    for (let f = 0; f < 8; f++) assert.equal(res.adapt(100), false)
    res.pause()
  }
  assert.equal(res.ratio, 1)
})

test("Máy dựng chậm giảm số điểm ảnh, thử phục hồi một lần và đặt lại khi xoay", () => {
  const res = new Resolution()
  for (const [w, h, dpr] of [[320, 568, 1], [1920, 1080, 2]]) {
    res.reset(w, h, dpr)
    const initial = res.ratio
    for (let i = 0; i < 2; i++) {
      for (let f = 0; f < 6; f++) assert.equal(res.adapt(300), f === 5)
      assert.equal(res.ratio, initial * 0.8)
      for (let f = 0; f < 375; f++) assert.equal(res.adapt(16), i === 0 && f === 374)
      assert.equal(res.ratio, initial * (i === 0 ? 1 : 0.8))
    }
    res.reset(h, w, dpr)
    assert.equal(res.ratio, initial)
  }
})

test("Bóng len giữ đủ 15 vòng, vị trí và màu khi gộp, trả bộ đệm cùng phòng", () => {
  const art = new Art()
  const ball = yarn(art, new Group())
  assert.equal(ball.children.length, 2)
  const batch = ball.children[1]
  assert.ok(batch instanceof InstancedMesh)
  assert.equal(batch.count, 15)
  const actual = new Matrix4()
  const color = new Color()
  for (let i = 0; i < 15; i++) {
    const layer = Math.floor(i / 5)
    const group = new Group()
    group.rotation.set(layer * 0.9, layer * 0.6, 0.8 + layer * 1.65)
    const ring = new Object3D()
    group.add(ring)
    ring.rotation.x = Math.PI / 2
    const y = (i % 5 - 2) * 0.156
    const r = Math.sqrt(1 - y * y) + layer * 0.028
    ring.position.y = y
    ring.scale.set(r, r, 1)
    group.updateMatrixWorld()
    batch.getMatrixAt(i, actual)
    assert.deepEqual(actual.elements, ring.matrixWorld.elements.map(Math.fround))
    batch.getColorAt(i, color)
    assert.equal(color.getHex(), [0xa666be, 0xc379da, 0xb567cc][layer])
  }
  const loop = batch.geometry
  art.simplify(ball, true)
  assert.ok(batch.geometry.index!.count < loop.index!.count)
  assert.equal(batch.count, 15)
  art.simplify(ball, false)
  assert.equal(batch.geometry, loop)
  let freed = 0
  batch.addEventListener("dispose", () => freed++)
  art.releaseBatches()
  assert.equal(freed, 1)
  art.dispose()
  assert.equal(freed, 1)
})

test("Chế độ nhẹ dùng chung lưới, giữ nguyên chi tiết tạo hình và khôi phục đúng lưới gốc", () => {
  const art = new Art()
  const root = new Group()
  const paw = art.oval(root, "#ffffff", 1, 0, 0, 2, 3, 4)
  const toe = art.oval(root, "#ffffff", 2, 0, 0, 1, 1, 1)
  const ear = art.shape("ear", () => new SphereGeometry(1, 16, 8))
  const custom = art.solid(root, ear, "#ffffff", 0, 0, 0, 1, 1, 1)
  const original = paw.geometry
  art.simplify(root, true)
  const light = paw.geometry
  assert.ok(light.index!.count < original.index!.count)
  assert.equal(toe.geometry, light)
  assert.equal(custom.geometry, ear)
  assert.deepEqual(paw.scale.toArray(), [2, 3, 4])
  art.simplify(root, false)
  assert.equal(paw.geometry, original)
  art.simplify(root, true)
  assert.equal(paw.geometry, light)
  let freed = 0
  light.addEventListener("dispose", () => freed++)
  art.dispose()
  assert.equal(freed, 1)
})
