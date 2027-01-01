import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, leave, newGame, settle, type Game } from "../src/game.ts"
import { restore, saveGame, switchTrial } from "../src/save.ts"
import { dreamFor } from "../src/dream.ts"
import { spill, cleanFloor } from "../src/floor.ts"

function home(days = 2) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  advance(g, days)
  g.cat!.greeted = g.day
  return g
}
function saved(g: Game) {
  return JSON.stringify({ ...g, panels: ["rest"] })
}

test("Nghỉ ngắn giữ lịch khám và hồi phục riêng, sang ngày mới cất gối", () => {
  const g = home(1)
  const c = g.cat!
  const before = structuredClone(g)
  assert.equal(settle(g, "pillow"), true)
  assert.equal(settle(g, "blanket"), false)
  before.cat!.nap = "pillow"
  assert.deepEqual(g, before)
  const { g: h } = restore(saved(g), g.date)
  assert.equal(h.cat?.nap, "pillow")
  advance(g, 1)
  assert.equal(c.nap, undefined)
  assert.equal(
    c.log.some((e) => e.rest),
    false,
  )
})

test("Chỉ mở góc nghỉ sau khi khám vì ốm hoặc dỗ thành công", () => {
  const g = home(0)
  care(g, "health")
  care(g, "treat")
  assert.equal(g.cat!.rest, undefined)
  assert.equal(settle(g, "pillow"), false)
  const h = home()
  h.coins = 0
  care(h, "health")
  care(h, "treat")
  assert.equal(h.cat!.rest, undefined)
  h.cat!.items.pate = 1
  care(h, "treat")
  assert.equal(h.cat!.rest, "ready")
  const s = home(3)
  s.coins = 0
  care(s, "treat")
  assert.equal(s.cat!.rest, undefined)
  care(s, "health")
  assert.equal(s.cat!.rest, "ready")
  assert.equal(s.coins, 0)
})

test("Một lựa chọn miễn phí, không mất bước dọn sàn hay ghi lặp khi tải lại", () => {
  const g = home()
  spill(g, g.day)
  cleanFloor(g, { ...g.cat!.floor! })
  care(g, "treat")
  const before = structuredClone(g)
  assert.equal(settle(g, "blanket"), true)
  assert.equal(settle(g, "pillow"), false)
  before.cat!.rest = "blanket"
  assert.deepEqual(g, before)
  const restored = restore(saved(g), g.date)
  assert.deepEqual(restored.history, ["rest"])
  assert.equal(restored.g.cat!.rest, "blanket")
  const { g: h, history } = restore(saved(g), g.date + 1)
  assert.deepEqual(history, [])
  assert.equal(h.cat!.rest, undefined)
  assert.equal(h.cat!.floor?.step, "bag")
  advance(h, 2)
  assert.deepEqual(
    h.cat!.log.filter((e) => e.rest).map((e) => [e.day, e.rest]),
    [[4, "blanket"]],
  )
})

test("Bé ngủ vẫn giữ gối và giấc mơ. Hôm sau có cả hai lời kể", () => {
  const g = home(0),
    c = g.cat!
  g.day = 17
  c.missed = 3
  c.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: i + 7, answer }))
  c.postcard = { read: 16, reply: { day: 17, ink: "blue" }, trail: { step: 3, opened: 17 } }
  for (const t of ["health", "food", "water", "litter", "play"] as const) care(g, t)
  assert.ok(settle(g, "pillow"))
  c.asleep = true
  c.dream = { night: 17, first: 1, step: 3 }
  assert.equal(dreamFor(c, 17)?.step, 3)
  assert.deepEqual(restore(saved(g), g.date).history, [])
  advance(g, 1)
  assert.equal(c.log.filter((e) => e.dream).length, 1)
  assert.equal(c.log.filter((e) => e.rest === "pillow").length, 1)
  assert.equal(c.rest, undefined)
})

test("Bỏ qua, ngủ, chuyển nhà hoặc dữ liệu cũ không tạo lời kể", () => {
  const g = home()
  assert.deepEqual(restore(saved(g), g.date).history, [])
  care(g, "treat")
  g.cat!.asleep = true
  assert.equal(settle(g, "pillow"), false)
  g.cat!.asleep = false
  const broken = JSON.stringify({ ...g, cat: { ...g.cat, rest: "rug" }, panels: ["rest"] })
  assert.equal(restore(broken, g.date).g.cat!.rest, undefined)
  assert.ok(!restore(broken, g.date + 1).g.cat!.log.some((e) => e.rest))
  const skip = structuredClone(g)
  advance(skip, 1)
  assert.equal(skip.cat!.rest, undefined)
  assert.ok(!skip.cat!.log.some((e) => e.rest))
  settle(g, "blanket")
  leave(g, "home")
  advance(g, 7)
  adopt(g, 1, "Mận")
  assert.equal(g.cat!.rest, undefined)
  assert.ok(!g.cat!.log.some((e) => e.rest))
})

test("Bản chơi thử có thể chọn khác bản chính", () => {
  const g = home()
  care(g, "treat")
  const data = new Map<string, string>()
  const store = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
    removeItem: (k: string) => data.delete(k),
  } as unknown as Storage
  saveGame(g, ["rest"], store)
  const trial = switchTrial(g, g.date, store)!
  assert.ok(settle(trial, "blanket"))
  advance(trial, 1)
  saveGame(trial, [], store)
  const main = switchTrial(trial, g.date, store)!
  assert.equal(main.cat!.rest, "ready")
  assert.ok(settle(main, "pillow"))
  assert.equal(main.cat!.log.filter((e) => e.rest).length, 0)
})
