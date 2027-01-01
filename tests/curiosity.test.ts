import test from "node:test"
import assert from "node:assert/strict"
import { Group, Mesh, MeshLambertMaterial, type BufferGeometry, type Object3D } from "three"
import { Art } from "../src/model/art.ts"
import { approach, Curiosity, touchesYarn } from "../src/model/curiosity.ts"
import { kitten } from "../src/model/kitten.ts"
import { Stride } from "../src/model/stride.ts"

test("Len ngay dưới chân hoặc quá xa thì bé vẫn đi dạo bình thường", () => {
  assert.equal(approach(390, 300, 187), undefined)
  assert.equal(approach(1200, 280, 25), undefined)
  assert.equal(approach(0, 0, 0), undefined)
  assert.equal(approach(900, 300, 260), -approach(900, 300, 640)!)
})

test("Bé rình một lần, thả lỏng khi bị gọi và ngừng hẳn khi giảm chuyển động", () => {
  for (const fps of [30, 60, 120]) {
    const pose = new Curiosity()
    for (let i = 0; i < 0.5 * fps; i++) pose.sample("yarn", 1 / fps, false)
    assert.ok(pose.crouch > 0.75)
    pose.sample(undefined, 1 / fps, false)
    assert.ok(pose.crouch > 0 && pose.crouch < 0.78)
    for (let i = 0; i < fps * 3; i++) pose.sample("yarn", 1 / fps, false)
    assert.ok(pose.crouch < 0.001)
    pose.sample("plant", 1 / fps, false)
    assert.ok(pose.crouch > 0 && pose.down > 0)
    pose.sample(undefined, 0, false)
    assert.equal(pose.crouch, 0)
    assert.equal(pose.flick, 0)
    assert.equal(pose.down, 0)
  }
})

test("Ở cửa sổ bé giơ chân, nhìn theo mưa rồi hạ chân", () => {
  const pose = new Curiosity()
  for (let i = 0; i < 66; i++) pose.sample("window", 1 / 60, true)
  assert.ok(pose.paw > 0.99 && pose.down > 0)
  for (let i = 0; i < 60; i++) pose.sample("window", 1 / 60, false)
  assert.ok(pose.paw === 0 && pose.down < 0)
})

// Use the real skeleton and world transforms without a canvas or GPU.
class Unpainted extends Art {
  painted(parent: Object3D, geometry: BufferGeometry) {
    const mesh = new Mesh(geometry, new MeshLambertMaterial())
    parent.add(mesh)
    return mesh
  }
  shadow(parent: Object3D) {
    return this.oval(parent, "#000", 0, 0, 0, 1, 1, 1)
  }
}

test("Chân bé chạm len hai bên thảm sau khi rình ở 30, 60 và 120 Hz", () => {
  const art = new Unpainted()
  const root = new Group()
  const feet: Object3D[] = []
  const animate = kitten(art, root, "ginger", undefined, feet)
  assert.equal(feet.length, 4)
  for (const [width, size] of [
    [390, 308],
    [320, 241],
    [844, 156],
    [1280, 340],
  ]) {
    const radius = Math.max(size * 0.21, 44) * 0.41
    for (const side of [1, -1]) {
      const bx = width / 2 + side * size * 0.45
      const route = approach(width, size, bx)
      assert.ok(route !== undefined && Math.sign(route) === side)
      for (const fps of [30, 60, 120]) {
        const stride = new Stride()
        const pose = new Curiosity()
        let hit = false
        for (let i = 0; i <= fps * 2.1; i++) {
          const time = i / fps
          const dt = i ? 1 / fps : 0
          const t = Math.max(0, (time / 2.1 - 0.26) / 0.74)
          const u = t * t * (3 - 2 * t)
          stride.follow(width * (0.5 + (route * u) / 100), 0, size * (1 - 0.12 * u), dt, true, side)
          root.scale.setScalar(stride.size / 100)
          root.position.x = stride.x
          pose.sample("yarn", dt, false)
          animate(
            "walking",
            time,
            dt,
            side,
            0.6,
            false,
            false,
            stride,
            undefined,
            0,
            0,
            false,
            undefined,
            undefined,
            undefined,
            pose,
          )
          root.updateMatrixWorld()
          if (stride.weight > 0.2 && touchesYarn(feet, stride.size, bx, -radius, radius)) {
            assert.ok(time > 0.54)
            hit = true
            break
          }
        }
        assert.ok(hit, `width=${width}, side=${side}, fps=${fps}`)
      }
    }
  }
  art.dispose()
})
