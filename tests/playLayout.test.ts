import assert from "node:assert/strict"
import { test } from "node:test"
import {
  aim,
  boxes,
  firefly,
  hideAt,
  hiding,
  launchX,
  newMatch,
  receiver,
  tick,
  wandTarget,
} from "../src/play.ts"
import { catchY, playLayout, serveY } from "../src/playLayout.ts"

const rooms = [112, 125, 152, 203, 336, 443, 594].map((w) => playLayout(w))

test("Chạm vào tai ở cả năm góc sau khi xoay máy vẫn tìm đúng bé", () => {
  const seen = new Set<number>()
  for (let seed = 0; seed < 50; seed++) {
    const m = newMatch("hide", seed)
    const id = hiding.indexOf(hideAt(m))
    seen.add(id)
    for (const l of rooms) {
      const [x, y] = l.rims[id]
      assert.ok(x > 0 && x < l.w)
      const copy = { ...m }
      aim(copy, l.input("hide", [x, y - 5]), false)
      assert.equal(copy.score, 1)
      assert.equal(l.input("hide", [l.centre, 12]), null)
    }
  }
  assert.equal(seen.size, hiding.length)
})

test("Bóng theo đường vuốt từ thảm tới chân bé, chạm vào thân bé cũng chuyền được", () => {
  for (const l of rooms) {
    for (let round = 0; round < 30; round++) {
      const m = { ...newMatch("ball", 4), round }
      const x = l.catX(receiver(m), Math.min(87, l.w * 0.44))
      const from = l.input("ball", [l.centre, serveY])!
      const to = l.input("ball", [x, catchY])!
      const shot = { ...m }
      aim(shot, [launchX(from, to), 0], false)
      aim(m, l.input("ball", [x, 130]), false)
      tick(shot, 500)
      tick(m, 500)
      assert.equal(shot.score, 1)
      assert.equal(m.score, 1)
    }
  }
})

test("Chọn đúng hộp sau khi đổi chỗ, bỏ qua chạm ngoài vùng chơi", () => {
  for (const l of rooms) {
    for (const still of [false, true]) {
      const m = { ...newMatch("boxes", 12), score: 3, elapsed: 2500 }
      const row = boxes(m, still)
      const x = l.xAt(row.positions[row.initial])
      aim(m, l.input("boxes", [x, 75]), still)
      assert.equal(m.phase, "ready")
      aim(m, l.input("boxes", [x, 190]), still)
      assert.equal(m.score, 4)
    }
  }
})

test("Chạm đúng đom đóm và kéo lông vũ qua hai bên ở cả màn hình dọc lẫn ngang", () => {
  for (const l of rooms) {
    for (const still of [true, false]) {
      const m = newMatch("lights", 3)
      tick(m, 320)
      const [x, y] = firefly(m, still)
      aim(m, l.input("lights", [l.xAt(x), l.toyY(y)]), still)
      tick(m, 360)
      assert.equal(m.score, 1)
    }
    const wand = newMatch("wand", 1)
    for (const edge of [l.w, 0]) {
      const p = l.input("wand", [edge, 200])!
      aim(wand, p, false)
      tick(wand, 900)
      assert.deepEqual([wand.cat, wand.y], wandTarget(p))
      tick(wand, 600)
    }
    assert.equal(wand.score, 2)
  }
})
