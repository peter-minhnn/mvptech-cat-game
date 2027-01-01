import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, age, care, leave, newGame, wakeCat, type Game } from "../src/game.ts"
import { dreamFor } from "../src/dream.ts"
import { choose, options, type Target } from "../src/dreamGame.ts"
import { restore, saveGame, switchTrial, loadGame } from "../src/save.ts"
import type { PawInk } from "../src/postcard.ts"

function night(ink: PawInk = "blue") {
  const g = newGame()
  g.day = 11
  adopt(g, 0, "Bắp")
  g.day += 16
  const c = g.cat!
  c.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: i + 7, answer }))
  c.postcard = { read: 16, reply: { day: 17, ink }, trail: { step: 3, opened: 17 } }
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
  c.asleep = true
  return g
}
const dream = (g: Game) => dreamFor(g.cat!, age(g))

test("Gọi bé dậy không đổi ngày, không mất giấc mơ và không nhận thưởng hai lần", () => {
  const g = night()
  assert.ok(choose(g, 0, "star"))
  const expected = structuredClone(g)
  expected.cat!.asleep = false
  assert.ok(wakeCat(g))
  assert.equal(wakeCat(g), false)
  assert.deepEqual(g, expected)
  assert.equal(dream(g), undefined)
  assert.equal(choose(g, 1, "fish"), false)
  g.cat!.asleep = true
  assert.equal(dream(g)?.step, 1)
  assert.ok(choose(g, 1, "fish"))
  assert.ok(choose(g, 2, "moon"))
  assert.ok(wakeCat(g))
  const next = resume(g, 1).g
  assert.equal(next.cat!.log.filter((l) => l.dream).length, 1)
  assert.equal(next.cat!.dream, undefined)
})
const resume = (g: Game, later = 0) =>
  restore(JSON.stringify({ ...g, panels: ["sleep", "dream"] }), g.date + later)
const routes = [
  ["blue", ["star", "fish", "moon"], "hạt nắng"],
  ["blue", ["cloud", "fish", "moon"], "mùi mưa"],
  ["red", ["pink", "gold", "heart"], "tay bạn"],
  ["red", ["gold", "pink", "heart"], "chừa nửa chiếc"],
] as const

test("Cần đủ chăm sóc, đang ngủ và đã mở quà của đúng bé", () => {
  for (const change of [
    { asleep: false },
    { signed: false },
    { deadline: 28 },
    { tasks: [] },
    { missed: 1 },
    { postcard: undefined },
    { neighbors: [] },
  ]) {
    const g = night()
    Object.assign(g.cat!, change)
    assert.equal(dream(g), undefined)
    assert.equal(choose(g, 0, "star"), false)
    assert.deepEqual(resume(g).history, [])
  }
  for (const trail of [
    undefined,
    { step: 3 },
    { step: 1, opened: 17 },
    { step: 3, opened: 16 },
    { step: 3, opened: 18 },
  ]) {
    const g = night()
    g.cat!.postcard!.trail = trail
    assert.equal(dream(g), undefined)
    assert.deepEqual(resume(g).history, [])
  }
})

test("Bốn kết thúc theo món quà và lựa chọn đầu, lưu từng bước, mỗi sáng chỉ ghi một lần", () => {
  const notes = new Set()
  for (const [ink, path, word] of routes) {
    let g = night(ink)
    const original = structuredClone(g)
    path.forEach((target, i) => {
      assert.ok(options(dream(g)!).includes(target))
      assert.equal(choose(g, i, target), true)
      assert.equal(choose(g, i, target), false)
      const state = resume(g)
      assert.deepEqual(state.history, ["sleep", "dream"])
      g = state.g
      assert.equal(dream(g)?.step, i + 1)
    })
    assert.deepEqual(options(dream(g)!), [])
    assert.equal(choose(g, 3, "heart"), false)
    assert.equal(g.cat!.dream!.night, 17)
    const copy = structuredClone(g)
    delete copy.cat!.dream
    assert.deepEqual(copy, original)
    const { g: next, history } = resume(g, 1)
    assert.deepEqual(history, [])
    const note = next.cat!.log[0]
    assert.equal(note.day, 18)
    assert.equal(note.dream, true)
    assert.ok(note.text.includes(word))
    notes.add(note.text)
    assert.equal(next.cat!.dream, undefined)
    assert.deepEqual(resume(next).g.cat!.log, next.cat!.log)
    advance(next, 3)
    assert.equal(next.cat!.log.filter((n) => n.dream).length, 1)
  }
  assert.equal(notes.size, 4)
})

test("Không bỏ bước, không biến giấc mơ dở hoặc dữ liệu lỗi thành chuyện buổi sáng", () => {
  const g = night()
  for (const target of ["pink", "moon", "fish", "heart", "other"])
    assert.equal(choose(g, 0, target as Target), false)
  assert.ok(choose(g, 0, "cloud"))
  assert.equal(choose(g, 1, "star"), false)
  assert.equal(choose(g, 2, "moon"), false)
  for (const record of [
    { step: 1 },
    { step: 2 },
    { night: 16 },
    { night: 18 },
    { first: 3 },
    { step: 3.5 },
  ]) {
    const copy = structuredClone(g)
    Object.assign(copy.cat!.dream!, { step: 3 }, record)
    const next = resume(copy, 1).g
    assert.equal(next.cat!.dream, undefined)
    assert.ok(!next.cat!.log.some((n) => n.dream))
    assert.deepEqual(next.cat!.postcard, g.cat!.postcard)
  }
})

test("Ngủ đêm tiếp theo được chọn lại. Vắng nhiều ngày vẫn ghi đúng sáng đầu tiên và giữ lịch chăm", () => {
  const g = night("red")
  routes[2][1].forEach((part, i) => assert.ok(choose(g, i, part)))
  advance(g, 1)
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
  g.cat!.asleep = true
  assert.equal(dream(g)?.step, 0)
  routes[3][1].forEach((part, i) => assert.ok(choose(g, i, part)))
  const control = structuredClone(g)
  delete control.cat!.dream
  advance(g, 4)
  advance(control, 4)
  assert.deepEqual(
    g.cat!.log.filter((n) => n.dream).map((n) => n.day),
    [19, 18],
  )
  g.cat!.log.shift()
  assert.deepEqual(g, control)
})

test("Bản thử sang ngày không đánh thức bé ở bản chính, bé trùng tên không nhận giấc mơ cũ", () => {
  const data = new Map<string, string>()
  const store = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, v: string) => data.set(key, v),
    removeItem: (key: string) => data.delete(key),
  } as unknown as Storage
  const g = night()
  assert.ok(choose(g, 0, "cloud"))
  saveGame(g, ["dream"], store)
  const trial = switchTrial(g, g.date, store)!
  assert.ok(choose(trial, 1, "fish"))
  assert.ok(choose(trial, 2, "moon"))
  advance(trial, 1)
  assert.ok(saveGame(trial, [], store))
  assert.ok(loadGame(store).g.cat!.log[0].dream)
  const main = switchTrial(trial, g.date, store)!
  assert.deepEqual(main, g)
  leave(trial, "home", "Cô Lan")
  advance(trial, 7)
  adopt(trial, 0, "Bắp")
  assert.ok(trial.album[0].cat.log[0].dream)
  assert.equal(trial.cat!.dream, undefined)
  assert.equal(dream(trial), undefined)
})
