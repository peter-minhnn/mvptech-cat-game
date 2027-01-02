import test from "node:test"
import assert from "node:assert/strict"
import { Box3, Group, Mesh, MeshLambertMaterial, type BufferGeometry, type Object3D } from "three"
import { sandTray } from "../src/model/sandTray.ts"
import { Art } from "../src/model/art.ts"
import { approach, Curiosity, touchesYarn } from "../src/model/curiosity.ts"
import { kitten } from "../src/model/kitten.ts"
import { Stride } from "../src/model/stride.ts"
import { catFrame } from "../src/pixels.ts"
import type { Face } from "../src/careFace.ts"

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

test("Bé dụi má một hoặc hai nhịp, lim dim dưới nắng và mở mắt trước khi về", () => {
  for (const fps of [30, 60, 120]) {
    for (const close of [false, true]) {
      const pose = new Curiosity()
      let presses = 0
      for (let i = 0; i < 3.4 * fps; i++) {
        const last = pose.nuzzle
        pose.sample("nuzzle", 1 / fps, false, close)
        if (pose.nuzzle > 0.9 && last <= 0.9) presses++
        assert.ok(Math.abs(pose.nuzzle - last) < 0.1)
      }
      assert.equal(presses, close ? 2 : 1)
      assert.equal(pose.nuzzle, 0)
      for (let i = 0; i < 2 * fps; i++) pose.sample("sunbath", 1 / fps, false)
      assert.equal(pose.bask, 1)
      assert.ok(pose.down < 0 && pose.gaze < 0)
      for (let i = 0; i < 4 * fps; i++) pose.sample("sunbath", 1 / fps, false)
      assert.equal(pose.bask, 0)
      pose.sample("nuzzle", 1 / fps, true)
      pose.sample(undefined, 0, false)
      assert.equal(pose.nuzzle + pose.bask + pose.flick, 0)
    }
  }
})

test("Ở cửa sổ bé giơ chân, nhìn theo mưa rồi hạ chân", () => {
  const pose = new Curiosity()
  for (let i = 0; i < 66; i++) pose.sample("window", 1 / 60, true)
  assert.ok(pose.paw > 0.99 && pose.down > 0)
  for (let i = 0; i < 60; i++) pose.sample("window", 1 / 60, false)
  assert.ok(pose.paw === 0 && pose.down < 0)
})

test("Bé khều khay đúng hai lần rồi ngoái nhìn ở 30, 60 và 120 Hz", () => {
  for (const hz of [30, 60, 120]) {
    const pose = new Curiosity()
    let taps = 0
    let pixelTaps = 0
    let raised = false
    let lifted = false
    for (let i = 1; i <= 4 * hz; i++) {
      pose.sample("tray", 1 / hz, false)
      const frame = catFrame("normal", (i * 1000) / hz, -1, "point", {
        concern: "urge",
        dusty: true,
        tired: false,
        full: true,
      })
      assert.equal(frame.face, "urge")
      if (!raised && pose.paw > 0.5) taps++
      if (!lifted && frame.reach > 5) pixelTaps++
      raised = pose.paw > 0.5
      lifted = frame.reach > 5
      if (i === hz) assert.ok(pose.gaze < 0 && pose.down > 0 && frame.look < 0)
      if (i === 3 * hz) assert.ok(pose.gaze === 0 && pose.down < 0 && frame.look > 0)
    }
    assert.deepEqual([taps, pixelTaps], [2, 2])
    pose.sample(undefined, 0, false)
    assert.equal(pose.paw + pose.crouch + pose.flick, 0)
  }
})

test("Ba mức cát 3D đều nằm trong khung hình và chỉ đổi số cục cát", () => {
  const art = new Art()
  for (const count of [1, 2, 3]) {
    const root = new Group()
    sandTray(art, root, count)
    const bounds = new Box3().setFromObject(root, true)
    assert.ok(bounds.min.x >= 0 && bounds.min.y >= 0 && bounds.max.x <= 112 && bounds.max.y <= 112)
    const clumps = root
      .getObjectsByProperty("isMesh", true)
      .filter((m) => m instanceof Mesh && m.material.color.getHex() === 0x995434)
    assert.equal(clumps.length, count)
  }
  art.dispose()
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

test("Bé ngoài mưa còn ướt, sau khi được đón về mới đeo vòng cổ", () => {
  const art = new Unpainted()
  const root = new Group()
  const animate = kitten(art, root, "ginger")
  const stride = new Stride()
  function visible(pose: "wet" | "normal") {
    animate(pose, 0, 0, 0, 0, false, false, stride)
    const colors = new Set<number>()
    root.traverseVisible((m) => {
      if (m instanceof Mesh && m.material instanceof MeshLambertMaterial)
        colors.add(m.material.color.getHex())
    })
    return { rain: colors.has(0x69c6ec), collar: colors.has(0x386cc3) }
  }
  assert.deepEqual(visible("wet"), { rain: true, collar: false })
  assert.deepEqual(visible("normal"), { rain: false, collar: true })
  art.dispose()
})

test("Bé ngoài mưa ngẩng lên, chớp mắt và đưa một chân rồi trở lại tư thế cũ", () => {
  const art = new Unpainted()
  const root = new Group()
  const feet: Object3D[] = []
  const animate = kitten(art, root, "ginger", undefined, feet)
  const stride = new Stride()
  const eyes = (root.getObjectsByProperty("isMesh", true) as Mesh[]).find(
    (m) => m.material instanceof MeshLambertMaterial && m.material.color.getHex() === 0x30181a,
  )!.parent!
  const sample = (gesture?: "bell" | "slowBlink" | "reachOut", ms = 0, dt = 0) => {
    const f = catFrame("wet", ms, -1, gesture)
    animate("wet", 0, dt, 0, 0, true, false, stride, undefined, 0, 0, f.gesture === "bell", f)
    root.updateMatrixWorld()
    return { eye: eyes.scale.y, paws: feet.map((foot) => foot.matrixWorld.elements[13]) }
  }
  for (const hz of [30, 60, 120]) {
    const idle = sample()
    const answer = sample("bell", 400)
    assert.ok(answer.eye > idle.eye)
    for (const gesture of ["slowBlink", "reachOut"] as const) {
      sample()
      for (let i = 1; i <= hz * 2; i++) {
        const { eye, paws } = sample(gesture, (1000 * i) / hz, 1 / hz)
        if (i === hz / 2) {
          if (gesture === "slowBlink") assert.ok(eye < idle.eye / 3)
          else assert.equal(paws.filter((y, j) => y > idle.paws[j] + 2).length, 1)
        }
        if (i === hz * 2) {
          assert.ok(Math.abs(eye - idle.eye) < 0.001)
          assert.ok(paws.every((y, j) => Math.abs(y - idle.paws[j]) < 0.01))
        }
      }
    }
  }
  art.dispose()
})

test("Bụi 3D trên cả hai má và ngực theo bé đi hai chiều, nằm xuống rồi sạch khi chải", () => {
  const art = new Unpainted()
  const root = new Group()
  const animate = kitten(art, root, "ginger")
  const stride = new Stride()
  const visibleDust = () => {
    let marks = 0
    root.traverseVisible((m) => {
      if (m instanceof Mesh && m.material instanceof MeshLambertMaterial) {
        const color = m.material.color.getHex()
        if (color === 0x915333 || color === 0xa87755) marks++
      }
    })
    return marks
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 60; i++) {
      stride.follow(200 + side * i, 0, 180, 1 / 60, true, side)
      animate("walking", i / 60, 1 / 60, side, 0, false, true, stride)
      assert.equal(visibleDust(), 4)
    }
  }
  animate("sleeping", 2, 1 / 60, 0, 0, false, true, stride)
  assert.equal(visibleDust(), 4)
  animate("normal", 3, 1 / 60, 0, 0, false, false, stride)
  assert.equal(visibleDust(), 0)
  art.dispose()
})

test("Mắt 3D dịu dần sau khi dọn khay, giọt mồ hôi ẩn đi và bộ phận được dùng lại", () => {
  const art = new Unpainted()
  const root = new Group()
  const animate = kitten(art, root, "calico")
  const stride = new Stride()
  const nodes = root.getObjectsByProperty("isMesh", true) as Mesh[]
  const part = (color: number) =>
    nodes.find(
      (m) => m.material instanceof MeshLambertMaterial && m.material.color.getHex() === color,
    )!.parent!
  const eye = part(0x30181a)
  const sweat = part(0x69c6ec)
  const sample = (concern?: Face, dt = 0) => {
    const frame = catFrame("normal", 0, -1, undefined, { concern, dusty: false, tired: false })
    animate("normal", 0, dt, 0, 0, false, false, stride, undefined, 0, 0, false, frame)
    root.updateMatrixWorld()
    return eye.scale.y
  }
  const relaxed = sample()
  for (const hz of [30, 60, 120]) {
    const tense = sample("blocked")
    assert.ok(tense < relaxed / 2 && sweat.visible)
    const easing = sample("urge", 1 / hz)
    assert.ok(easing > tense && easing < relaxed && sweat.visible)
    for (let i = 1; i <= hz; i++) sample(undefined, 1 / hz)
    assert.ok(!sweat.visible && Math.abs(eye.scale.y - relaxed) < 0.001)
    assert.ok(sample("hungry") > relaxed)
    assert.ok(sample("full") < relaxed && !sweat.visible)
  }
  const after = root.getObjectsByProperty("isMesh", true)
  assert.equal(after.length, nodes.length)
  assert.ok(
    after.every((mesh, i) => mesh === nodes[i] && mesh.matrixWorld.elements.every(Number.isFinite)),
  )
  art.dispose()
})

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
