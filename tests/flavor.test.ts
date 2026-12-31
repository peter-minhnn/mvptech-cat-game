import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, newGame, advance, care, afterExercise, complete, leave, type Game } from "../src/game.ts"
import { flavorFor, chooseFlavor, feedSnack, flavors } from "../src/flavor.ts"
import { restore } from "../src/save.ts"

function firstMeal(g: Game) {
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
}
function family() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  firstMeal(g)
  return g
}

test("Đổi ý không tính là nếm. Tải lại giữ vị đã chọn, hạt và nước riêng, không trừ thêm xu", () => {
  const g = family(),
    c = g.cat!
  assert.equal(feedSnack(g, 2), false)
  assert.equal(chooseFlavor(c, "tuna"), false)
  afterExercise(c)
  g.coins = 0
  care(g, "water")
  for (const f of ["chicken", "tuna", "chicken"] as const) assert.ok(chooseFlavor(c, f))
  assert.equal(c.taste, undefined)
  const h = restore(JSON.stringify(g)).g
  assert.equal(flavorFor(h.cat!), "chicken")
  assert.equal(feedSnack(h, 3), false)
  assert.ok(feedSnack(h, 2))
  assert.equal(h.cat!.taste?.first, "chicken")
  assert.equal(h.cat!.taste?.found, undefined)
  assert.equal(flavorFor(h.cat!), "chicken")
  assert.equal(chooseFlavor(h.cat!, "tuna"), false)
  assert.ok(complete(h.cat!))
  assert.equal(h.coins, 0)
  assert.deepEqual(h.cat!.log, c.log)
  assert.equal(h.cat!.bond, c.bond)
  assert.equal(h.cat!.stamps, 1)
})

test("Ăn nhanh hai vị chỉ ghi một kỷ niệm. Lượt cũ không thêm bữa, không thưởng lại", () => {
  const g = family(),
    c = g.cat!
  const old = structuredClone(g)
  afterExercise(c)
  assert.equal(flavorFor(c), "tuna")
  assert.ok(feedSnack(g, 2))
  const favorite = c.taste!.favorite
  assert.ok(Object.hasOwn(flavors, favorite))
  assert.equal(feedSnack(g, 2), false)
  afterExercise(c)
  assert.equal(c.refill!.round, 2)
  care(g, "water")
  afterExercise(c)
  assert.equal(flavorFor(c), "chicken")
  assert.equal(feedSnack(g, 2), false)
  assert.ok(feedSnack(g, 3))
  assert.equal(c.refill!.flavor, "chicken")
  assert.equal(c.taste!.found, 1)
  assert.equal(c.taste!.favorite, favorite)
  assert.ok(c.log[0].text.includes(flavors[favorite].toLowerCase()))
  care(g, "water")
  afterExercise(c)
  assert.equal(feedSnack(g, 3), false)
  assert.equal(c.refill!.round, 3)
  assert.equal(g.coins, old.coins)
  assert.deepEqual(c.tasks, old.cat!.tasks)
  assert.deepEqual(c.habits, old.cat!.habits)
  assert.equal(c.log.length, old.cat!.log.length + 1)
  const { g: h } = restore(JSON.stringify(g), g.date + 1)
  firstMeal(h)
  h.cat!.coat = "grey"
  afterExercise(h.cat!)
  assert.equal(flavorFor(h.cat!), favorite)
  assert.ok(feedSnack(h, 2))
  assert.deepEqual(h.cat!.taste, c.taste)
  assert.equal(h.cat!.log.filter((e) => e.text.includes("đã thử cả hai vị")).length, 1)
})

test("Lặp cùng vị qua ngày, đón bé mới, bản chính và bản thử có sở thích độc lập", () => {
  const g = family(),
    c = g.cat!
  for (const round of [2, 3]) {
    afterExercise(c)
    chooseFlavor(c, "chicken")
    feedSnack(g, round)
    care(g, "water")
  }
  assert.equal(c.taste!.found, undefined)
  advance(g, 1)
  firstMeal(g)
  afterExercise(c)
  assert.equal(flavorFor(c), "tuna")
  const trial = restore(JSON.stringify(g), g.date, true).g
  assert.ok(feedSnack(trial, 2))
  assert.equal(trial.cat!.taste!.found, 2)
  assert.equal(c.taste!.found, undefined)
  assert.ok(feedSnack(g, 2))
  leave(g, "shelter")
  advance(g, 7)
  adopt(g, 0, "Mít")
  assert.equal(g.cat!.taste, undefined)
  assert.equal(g.album[0].cat.taste?.found, 2)
})

test("Ngủ, ốm, nằm viện hoặc chưa ký không được nếm. Bỏ phần lỗi và đọc bữa cũ an toàn", () => {
  const g = family()
  afterExercise(g.cat!)
  for (const state of [
    { asleep: true },
    { missed: 2 },
    { missed: 4 },
    { deadline: 5 },
    { signed: false },
  ]) {
    const h = structuredClone(g)
    Object.assign(h.cat!, state)
    assert.equal(chooseFlavor(h.cat!, "chicken"), false)
    assert.equal(feedSnack(h, 2), false)
    assert.equal(h.cat!.refill!.food, false)
    assert.equal(h.cat!.taste, undefined)
  }
  for (const taste of [
    null,
    { first: "none", favorite: "chicken" },
    { first: "tuna", favorite: "tuna", found: 98 },
  ]) {
    const h = restore(
      JSON.stringify({ ...g, cat: { ...g.cat, taste, refill: { ...g.cat!.refill, flavor: "nope" } } }),
    ).g
    assert.equal(h.cat!.taste, undefined)
    assert.deepEqual(h.cat!.refill, g.cat!.refill)
    assert.ok(feedSnack(h, 2))
  }
  care(g, "food")
  const old = restore(JSON.stringify(g)).g
  assert.equal(feedSnack(old, 2), false)
  assert.equal(old.cat!.taste, undefined)
  assert.ok(old.cat!.refill!.food)
})
