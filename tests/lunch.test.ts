import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, afterExercise, care, leave, newGame } from "../src/game.ts"
import { canInviteMuc, feedSnack, inviteMuc } from "../src/flavor.ts"
import { chooseForMuc, slideBowl } from "../src/lunchGame.ts"
import { restore } from "../src/save.ts"

function ready() {
  const g = newGame()
  adopt(g, 0, "Cốm")
  g.day = 7
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
  const c = g.cat!
  afterExercise(c)
  c.taste = { first: "chicken", favorite: "tuna" }
  feedSnack(g, 2)
  care(g, "water")
  return g
}

test("Chỉ mời Mực từ ngày 7, khi đã biết món tủ và ăn uống đủ một bữa phụ", () => {
  const g = ready(),
    c = g.cat!
  assert.ok(canInviteMuc(g))
  for (const change of [
    { refill: undefined },
    { taste: undefined },
    { taste: { ...c.taste, found: undefined } },
    { asleep: true },
    { signed: false },
    { deadline: 10 },
    { missed: 2 },
    { refill: { ...c.refill, water: false } },
    { refill: { ...c.refill, food: false } },
  ]) {
    const h = structuredClone(g)
    Object.assign(h.cat!, change)
    assert.equal(inviteMuc(h), false)
    assert.equal(h.cat!.lunch, undefined)
  }
  assert.equal(slideBowl(g, 100), false)
  g.day = 6
  assert.equal(inviteMuc(g), false)
})

test("Đổi vị, để dành tô qua đêm, tải lại rồi mời bạn mà không tính thêm một bữa", () => {
  const g = ready(),
    c = g.cat!
  g.coins = 0
  assert.ok(inviteMuc(g))
  assert.deepEqual(c.lunch, { slide: 0, flavor: "tuna" })
  assert.ok(chooseForMuc(g, "chicken"))
  assert.ok(slideBowl(g, 57))
  assert.ok(inviteMuc(g))
  for (const n of [-1, 100.1, 1.5, NaN, Infinity]) assert.equal(slideBowl(g, n), false)
  const raw = JSON.stringify({ ...g, panels: ["food", "lunch"] })
  const today = restore(raw, g.date)
  assert.deepEqual(today.history, ["food", "lunch"])
  assert.deepEqual(today.g.cat!.lunch, { flavor: "chicken", slide: 57 })
  const { g: h, history } = restore(raw, g.date + 1)
  assert.deepEqual(history, [])
  assert.equal(h.cat!.refill, undefined)
  assert.ok(inviteMuc(h))
  assert.equal(h.cat!.lunch!.slide, 57)
  const before = structuredClone(h)
  assert.ok(slideBowl(h, 100))
  assert.equal(h.cat!.lunch!.day, 8)
  assert.match(h.cat!.log[0].text, /đổi phần/)
  assert.deepEqual({ ...h.cat, lunch: before.cat!.lunch, log: h.cat!.log.slice(1) }, before.cat)
  assert.equal(h.coins, 0)
  assert.equal(c.lunch!.slide, 57)
})

test("Cụng trán một lần, xem lại không nhận lặp kỷ niệm. Đón mèo khác không dùng chung tô", () => {
  const g = ready(),
    c = g.cat!
  inviteMuc(g)
  const before = structuredClone(g)
  assert.ok(slideBowl(g, 100))
  assert.match(c.log[0].text, /trán chạm nhau/)
  assert.equal(c.log.length, before.cat!.log.length + 1)
  assert.deepEqual(c.refill, before.cat!.refill)
  assert.equal(c.nextMealAt, before.cat!.nextMealAt)
  assert.equal(c.stamps, before.cat!.stamps)
  assert.equal(c.bond, before.cat!.bond)
  const h = restore(JSON.stringify(g), g.date).g
  for (const game of [g, h]) {
    assert.equal(inviteMuc(game), false)
    assert.equal(chooseForMuc(game, "chicken"), false)
    assert.equal(slideBowl(game, 100), false)
    assert.equal(slideBowl(game, 30), false)
    assert.equal(game.cat!.log.length, c.log.length)
    assert.deepEqual(game.cat!.lunch, { flavor: "tuna", day: 7, slide: 100 })
  }
  leave(g, "shelter")
  advance(g, 7)
  adopt(g, 0, "Cốm")
  assert.equal(g.cat!.lunch, undefined)
  assert.equal(g.album[0].cat.lunch?.day, 7)
})

test("Ngủ hoặc bệnh thì cất tô. Từ chối tiến độ lỗi, bản thử và bản chính tách riêng", () => {
  const g = ready()
  inviteMuc(g)
  slideBowl(g, 40)
  const raw = JSON.stringify({ ...g, panels: ["lunch"] })
  const trial = restore(raw, g.date, true)
  assert.ok(slideBowl(trial.g, 100))
  assert.equal(g.cat!.lunch!.slide, 40)
  for (const change of [{ asleep: true }, { missed: 3 }, { deadline: 8 }]) {
    const h = structuredClone(g)
    Object.assign(h.cat!, change)
    assert.equal(chooseForMuc(h, "chicken"), false)
    assert.equal(slideBowl(h, 100), false)
    assert.deepEqual(restore(JSON.stringify({ ...h, panels: ["lunch"] })).history, [])
  }
  for (const bad of [
    null,
    { slide: 2.1 },
    { slide: -1 },
    { slide: 111 },
    { slide: 100 },
    { day: 7 },
    { slide: 100, day: 6 },
    { slide: 100, day: 8 },
    { flavor: "fish" },
  ]) {
    const lunch = bad && { ...g.cat!.lunch, ...bad }
    const h = restore(JSON.stringify({ ...g, cat: { ...g.cat, lunch }, panels: ["lunch"] }))
    assert.deepEqual(h.history, [])
    assert.equal(h.g.cat!.lunch, undefined)
    assert.deepEqual(h.g.cat!.taste, g.cat!.taste)
  }
})
