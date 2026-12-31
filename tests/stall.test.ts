import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, newGame, type Game } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { stampJob, readLetter } from "../src/regulars.ts"
import { invite, finishPlaydate, preferences } from "../src/playdateGame.ts"
import { packGift, discover, visits } from "../src/visitGame.ts"
import { stringFlags, hangGift, takeGroupPhoto } from "../src/fairGame.ts"
import { chooseShift } from "../src/shift.ts"
import {
  openStall,
  bake,
  collectStall,
  deliver,
  flip,
  golden,
  mould,
  order,
  pour,
  retryCake,
} from "../src/stall.ts"
import { scorched } from "../src/stallState.ts"
import { decorate, recipes } from "../src/recipes.ts"

function festival(jobs = [1, 3]) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  for (const i of jobs) {
    stampJob(g, i)
    stampJob(g, 0, i)
    readLetter(g, i)
    invite(g, i)
    finishPlaydate(g, preferences[i].favorite)
    packGift(g, "star")
    for (const [spot] of visits[i].clues) discover(g, spot)
  }
  stringFlags(g, [1, 3])
  hangGift(g, 1, false)
  hangGift(g, 3, true)
  assert.equal(openStall(g), false)
  assert.ok(takeGroupPhoto(g))
  return g
}
function reload(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["work"] }), g.date).g
}

function finish(g: Game, photo = 0) {
  assert.ok(openStall(g, photo))
  const s = g.stall!
  for (let i = 0; i < 3; i++) {
    const { shape, side } = order(s)
    assert.ok(mould(s, shape))
    pour(s)
    assert.ok(flip(s, golden))
    assert.ok(deliver(s, side))
  }
}

test("Sáu thẻ có sáu cách ghép, mở đúng khách khi nhận lương, không tính thêm xu hay ca", () => {
  let g = festival([0, 1, 2, 3, 4, 5])
  const coins = g.coins
  for (const [a, b] of [
    [0, 2],
    [4, 5],
  ]) {
    assert.ok(stringFlags(g, [a, b]))
    hangGift(g, a, true)
    hangGift(g, b, false)
    assert.ok(takeGroupPhoto(g))
  }
  assert.equal(openStall(g, 3), false)
  assert.equal(decorate(g, 1, 0, recipes[1].shape), false)
  for (const [n, photo] of [2, 0, 1].entries()) {
    finish(g, photo)
    g = reload(g)
    const book = g.cat!.regulars!
    assert.equal(book.visits.filter((v) => v.recipe).length, n * 2)
    assert.ok(collectStall(g))
    assert.equal(collectStall(g), false)
    assert.equal(book.visits.filter((v) => v.recipe).length, n * 2 + 2)
    for (const job of book.groups![photo].guests)
      assert.deepEqual(book.visits.find((v) => v.job === job)?.recipe, { day: 1, step: 0 })
  }
  assert.equal(new Set(recipes.map((r) => [r.shape, r.topping].join())).size, 6)
  for (const [job, { shape, topping }] of recipes.entries()) {
    assert.equal(decorate(g, job, 1, topping), false)
    assert.equal(decorate(g, job, 0, (shape + 1) % 3), false)
    assert.ok(decorate(g, job, 0, shape))
    g = reload(g)
    assert.equal(g.cat!.regulars!.recipePage, job)
    assert.equal(decorate(g, job, 0, shape), false)
    assert.equal(decorate(g, job, 1, (topping + 1) % 3), false)
    assert.ok(decorate(g, job, 1, topping))
    assert.equal(decorate(g, job, 1, topping), false)
  }
  assert.equal(g.shifts, 3)
  assert.equal(g.coins, coins + 150)
  advance(g, 1)
  g = reload(g)
  assert.ok(g.cat!.regulars!.visits.every((v) => v.recipe?.step === 2 && v.recipe.day === 1))
})

test("Làm lại với bạn cũ giữ cả thẻ dở lẫn bánh đã hoàn thành, bé dỗi không thể nướng", () => {
  let g = festival()
  finish(g)
  collectStall(g)
  for (const i of [1, 3]) assert.ok(decorate(g, i, 0, recipes[i].shape))
  assert.ok(decorate(g, 1, 1, recipes[1].topping))
  const before = structuredClone(g.cat!.regulars)
  finish(g)
  collectStall(g)
  g = reload(g)
  assert.deepEqual(g.cat!.regulars, before)
  g.cat!.missed = 2
  assert.equal(decorate(g, 3, 1, recipes[3].topping), false)
})

test("Biên nhận v1.18 chỉ khôi phục cặp xác định được, giữ nguyên xu, không mở thẻ lỗi", () => {
  const g = festival([1, 3, 5])
  const text = "Quầy bánh chợ đêm • +50 xu. Bắp giao đủ ba chiếc bánh còn nóng."
  g.cat!.log.unshift({ day: 1, text })
  const old = reload(g)
  assert.equal(old.coins, g.coins)
  assert.equal(old.shifts, g.shifts)
  assert.deepEqual(old.career, { shifts: 1, served: 0 })
  assert.deepEqual(
    old.cat!.regulars!.visits.filter((v) => v.recipe).map((v) => v.job),
    [1, 3],
  )
  stringFlags(g, [1, 5])
  hangGift(g, 1, false)
  hangGift(g, 5, true)
  assert.ok(takeGroupPhoto(g))
  const book = g.cat!.regulars!
  Object.assign(book.visits.find((v) => v.job === 1)!, { recipe: { day: 1, step: 3 } })
  book.visits.find((v) => v.job === 3)!.recipe = { day: 2, step: 0 }
  book.visits.find((v) => v.job === 0)!.recipe = { day: 1, step: 2 }
  book.recipePage = 1
  const restored = restore(JSON.stringify({ ...g, panels: ["book", "recipes"] }), g.date)
  assert.deepEqual(restored.history, [])
  assert.equal(restored.g.cat!.regulars!.recipePage, undefined)
  assert.ok(restored.g.cat!.regulars!.visits.every((v) => !v.recipe))
})

test("Ảnh hội cũ mở quầy, mỗi ca xen kẽ hai khách và đủ ba khuôn, chỉ nhận lương một lần", () => {
  const base = festival()
  const sequences = new Set<string>()
  for (let seed = 0; seed < 6; seed++) {
    let g = reload(base)
    const coins = g.coins
    g.shifts = g.limit - 1
    assert.ok(openStall(g))
    g.stall!.seed = seed
    chooseShift(g, 0)
    assert.equal(g.shift, undefined)
    const shapes: number[] = []
    for (let i = 0; i < 3; i++) {
      assert.equal(collectStall(g), false)
      const s = g.stall!
      assert.equal(s.served, i)
      const { side, shape } = order(s)
      shapes.push(shape)
      assert.equal(side, (seed + i) % 2)
      assert.equal(mould(s, (shape + 1) % 3), false)
      assert.equal(deliver(s, side), false)
      assert.ok(mould(s, shape))
      pour(s)
      assert.equal(flip(s, golden - 1), false)
      g = reload(g)
      assert.equal(g.stall!.heat, golden - 1)
      assert.ok(flip(g.stall!, golden))
      assert.equal(deliver(g.stall!, 1 - side), false)
      assert.ok(deliver(g.stall!, side))
      assert.equal(deliver(g.stall!, side), false)
      g = reload(g)
    }
    sequences.add(shapes.join(""))
    assert.deepEqual(shapes.sort(), [0, 1, 2])
    assert.equal(g.coins, coins)
    assert.ok(collectStall(g))
    assert.equal(collectStall(g), false)
    assert.equal(g.shifts, g.limit)
    assert.deepEqual(g.career, { shifts: 1, served: 0 })
    assert.equal(g.coins, coins + 50)
    assert.equal(openStall(g), false)
  }
  assert.equal(sequences.size, 6)
})
test("Cháy đúng hạn, thử lại đơn dở không mất chiếc đã giao, sang ngày mới hết ca", () => {
  const g = festival()
  openStall(g)
  let s = g.stall!
  mould(s, order(s).shape)
  pour(s)
  assert.ok(flip(s, scorched - 1))
  deliver(s, order(s).side)
  const second = order(s)
  mould(s, second.shape)
  pour(s)
  bake(s, golden)
  bake(s, 1)
  assert.equal(s.heat, golden)
  assert.equal(flip(s, scorched), false)
  s = reload(g).stall!
  assert.equal(s.step, "burnt")
  retryCake(s)
  assert.equal(s.step, "pour")
  assert.equal(s.served, 1)
  assert.deepEqual(order(s), second)
  assert.equal(g.shifts, 0)
  advance(g, 1)
  assert.equal(g.stall, undefined)
})
test("Từ chối ca song song và bản lưu quầy sai, vẫn giữ sổ bạn", () => {
  const g = festival()
  chooseShift(g, 0)
  assert.equal(openStall(g), false)
  delete g.shift
  openStall(g)
  for (const patch of [
    { seed: 6 },
    { guests: [4, 2] },
    { step: "done", served: 2 },
    { step: "bake", heat: scorched },
    { served: 1.2 },
  ]) {
    const saved = structuredClone(g)
    Object.assign(saved.stall!, patch)
    const fixed = reload(saved)
    assert.equal(fixed.stall, undefined)
    assert.equal(fixed.cat!.regulars!.groups?.length, 1)
  }
})
