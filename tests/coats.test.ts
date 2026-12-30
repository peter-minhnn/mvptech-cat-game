import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, age, newGame, advance, origins, care, needs } from "../src/game.ts"
import { coats, coatOf, defaultCoat } from "../src/coats.ts"
import { chooseKitten, profiles } from "../src/profiles.ts"
import { personality } from "../src/room.ts"
import { restore } from "../src/save.ts"

test("Mỗi kiểu mèo đều đi được cả ba đường đón, cùng chi phí, lịch về nhà và tính cách ban đầu", () => {
  assert.equal(new Set(coats).size, 9)
  for (const origin of origins.keys()) {
    const baseline = newGame()
    adopt(baseline, origin, "Mơ")
    for (const coat of coats) {
      const g = newGame()
      chooseKitten(g, origin, coat)
      assert.equal(g.draft?.name, profiles[coat].name)
      adopt(g, origin, "Mơ")
      assert.deepEqual(g, { ...baseline, cat: { ...baseline.cat, coat } })
      assert.equal(personality(g.cat!), personality(baseline.cat!))
      assert.deepEqual(needs(g), needs(baseline))
      assert.equal(coatOf(restore(JSON.stringify(g)).g.cat!), coat)
    }
  }
})
test("Đổi kiểu và cách đón sau khi nhập tên không làm mất tên, cả khi tải lại", () => {
  const g = newGame()
  chooseKitten(g, 1)
  chooseKitten(g, 0, "black")
  assert.equal(g.draft!.name, profiles.black.name)
  g.draft = { ...g.draft!, name: "Mít nhỏ", named: true }
  const saved = restore(JSON.stringify({ ...g, panels: ["choose", "name"] }))
  chooseKitten(saved.g, 2)
  assert.equal(saved.g.draft!.coat, "black")
  chooseKitten(saved.g, 2, "persian")
  const draft = saved.g.draft!
  adopt(saved.g, draft.origin, draft.name)
  advance(saved.g, 4)
  assert.equal(age(saved.g), 1)
  assert.equal(coatOf(saved.g.cat!), "persian")
  assert.equal(saved.g.cat!.name, "Mít nhỏ")
  assert.equal(saved.g.cat!.signed, false)
})
test("Bản cũ và ảnh đã lưu giữ đúng ba màu mặc định, kiểu lông chưa biết có thể thay lại", () => {
  for (const [origin, expected] of ["ginger", "grey", "white"].entries()) {
    const g = newGame()
    adopt(g, origin, "Bông")
    delete g.cat!.coat
    g.album = [{ cat: { ...g.cat! }, left: 1, reason: "home" }]
    const restored = restore(JSON.stringify(g)).g
    assert.equal(coatOf(restored.cat!), expected)
    assert.equal(coatOf(restored.album[0].cat), expected)
    const newer = restore(JSON.stringify({ ...g, cat: { ...g.cat, coat: "unavailable" } })).g
    assert.equal(coatOf(newer.cat!), defaultCoat(origin))
    newer.cat!.coat = "calico"
    assert.equal(coatOf(newer.album[0].cat), expected)
  }
})
test("Đổi ngoại hình trên mèo đã nuôi giữ tiền, dấu chân và lịch sử khi tải lại", () => {
  const g = newGame()
  adopt(g, 0, "Bắp")
  for (const task of ["food", "water", "health", "litter", "play"] as const) care(g, task)
  const before = structuredClone(g)
  g.cat!.coat = "siamese"
  const saved = restore(JSON.stringify({ ...g, panels: ["heart", "coat"] }))
  assert.deepEqual(saved.history, ["heart", "coat"])
  assert.deepEqual(saved.g, { ...before, cat: { ...before.cat, coat: "siamese" } })
})
