import { test } from "node:test"
import assert from "node:assert/strict"
import {
  adopt,
  advance,
  afterExercise,
  care,
  complete,
  mealDue,
  needs,
  newGame,
  remainingCare,
  serving,
  catPose,
  leave,
} from "../src/game.ts"
import { checkpoint, duration, newMatch } from "../src/play.ts"
import { followClue, steps, visitRoom } from "../src/room.ts"
import { restore } from "../src/save.ts"
import { voiceFor } from "../src/audio.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  return g
}

test("Hạt và nước tối đa ba lượt, không đổi chi phí, tính cách hay dấu chân khi ăn thêm", () => {
  const g = home(),
    c = g.cat!
  g.coins = 30
  for (const t of ["water", "food", "litter", "play", "health"] as const) care(g, t)
  const before = structuredClone(g)
  for (const round of [2, 3]) {
    assert.equal(needs(g)[0], 100)
    afterExercise(c)
    assert.equal(voiceFor(c), "hungry")
    assert.equal(catPose(g), "hungry")
    assert.equal(serving(c).round, round)
    assert.equal(needs(g)[0], 60)
    assert.ok(complete(c))
    const first = round === 2 ? "water" : "food"
    assert.ok(care(g, first))
    assert.equal(catPose(g), first === "water" ? "hungry" : "thirsty")
    assert.equal(needs(g)[0], 80)
    assert.equal(care(g, first), "")
    afterExercise(c)
    assert.equal(serving(c).round, round)
    assert.ok(care(g, first === "food" ? "water" : "food"))
    assert.equal(voiceFor(c), "happy")
  }
  assert.equal(c.nextMealAt, undefined)
  afterExercise(c)
  assert.equal(care(g, "food"), "")
  assert.equal(care(g, "water"), "")
  assert.equal(needs(g)[0], 100)
  delete before.cat!.nextMealAt
  before.cat!.refill = { round: 3, food: true, water: true }
  assert.deepEqual(g, before)
  advance(g, 1)
  assert.deepEqual(serving(c), { round: 1, food: false, water: false })
  assert.equal(remainingCare(g), 30)
})

test("Một lượt ghi điểm hoặc lăn bóng xong mới làm đói, không nhảy bữa khi tải lại", () => {
  const g = home(),
    c = g.cat!
  care(g, "food")
  afterExercise(c)
  care(g, "water")
  assert.equal(serving(c).round, 1)
  c.match = newMatch("ball", 1)
  checkpoint(g, { ...c.match, elapsed: duration, score: 0 })
  assert.equal(serving(c).round, 1)
  c.match = newMatch("wand", 2)
  const end = { ...c.match, elapsed: duration, score: 2 }
  checkpoint(g, end)
  care(g, "water")
  const h = restore(JSON.stringify(g)).g
  assert.deepEqual(serving(h.cat!), { round: 2, water: true, food: false })
  care(h, "food")
  checkpoint(h, end)
  assert.equal(serving(h.cat!).round, 2)
  visitRoom(h, "toy")
  for (let i = 1; i < steps; i++) followClue(h)
  assert.equal(serving(h.cat!).round, 2)
  followClue(h)
  assert.equal(serving(h.cat!).round, 3)
  assert.equal(remainingCare(h), 10)
})

test("Mở bữa sau 3 giờ kể từ tô cuối, vắng lâu trong ngày chỉ mở một bữa", () => {
  const g = home(),
    c = g.cat!
  care(g, "food")
  assert.equal(c.nextMealAt, undefined)
  const start = Date.now()
  care(g, "water")
  assert.ok(c.nextMealAt! >= start + 3 * 3600000)
  assert.equal(mealDue(c, c.nextMealAt! - 1), false)
  assert.equal(mealDue(c, c.nextMealAt!), true)
  c.nextMealAt = Date.now() - 7 * 3600000
  const h = restore(JSON.stringify(g)).g
  assert.equal(serving(h.cat!).round, 2)
  assert.equal(mealDue(h.cat), false)
  care(h, "food")
  assert.equal(h.cat!.nextMealAt, undefined)
  care(h, "water")
  assert.equal(mealDue(h.cat, Date.now() + 3 * 3600000), true)
  const next = restore(JSON.stringify(g), g.date + 1).g
  assert.equal(serving(next.cat!).round, 1)
  assert.equal(next.cat!.nextMealAt, undefined)
})

test("Bản cũ không mất bữa. Bỏ qua hai bữa phụ không phạt, không chuyển bữa sang bé khác", () => {
  const g = home(),
    c = g.cat!
  for (const t of ["water", "food", "litter", "play", "health"] as const) care(g, t)
  delete c.nextMealAt
  const old = restore(JSON.stringify(g)).g
  assert.equal(needs(old)[0], 100)
  assert.ok(old.cat!.nextMealAt)
  const invalid = restore(
    JSON.stringify({ ...g, cat: { ...c, refill: { round: 4, food: true }, nextMealAt: "oops" } }),
  ).g
  assert.equal(invalid.cat!.refill, undefined)
  c.asleep = true
  afterExercise(c)
  assert.equal(c.refill, undefined)
  c.asleep = false
  afterExercise(c)
  c.asleep = true
  assert.equal(care(g, "water"), "")
  advance(g, 1)
  assert.equal(c.missed, 0)
  assert.equal(c.unfed, 0)
  c.sitterUntil = g.day
  g.coins = 0
  care(g, "food")
  care(g, "water")
  afterExercise(c)
  assert.ok(care(g, "water"))
  assert.equal(remainingCare(g), 0)
  leave(g, "shelter")
  advance(g, 7)
  adopt(g, 0, "Gạo")
  assert.equal(serving(g.cat!).round, 1)
  assert.equal(g.album[0].cat.refill, undefined)
})
