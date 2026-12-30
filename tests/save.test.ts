import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, care, finishShift, newGame, type Shift } from "../src/game.ts"
import { loadGame, restore, saveGame, storageKey } from "../src/save.ts"

const shift: Shift = { job: 3, remaining: 16112, round: 8, score: 6, seed: 10, started: true }

test("Bản lưu cũ vẫn mở đúng mèo, tiến trình và tùy chọn tắt loa", () => {
  const g = newGame()
  assert.equal(g.mute, false)
  adopt(g, 1, "Nắng")
  care(g, "water")
  g.mute = true
  assert.deepEqual(restore(JSON.stringify(g)), { g, history: [] })
})

test("Lưu tên và cách đón dở dang, bỏ bản nháp khi đã đón", () => {
  const original = { ...newGame(), draft: { origin: 1, name: "Su Su" }, panels: ["choose", "name"] }
  const { g, history } = restore(JSON.stringify(original), original.date + 1)
  assert.deepEqual(history, original.panels)
  assert.deepEqual(g.draft, original.draft)
  adopt(g, g.draft!.origin, g.draft!.name)
  assert.equal(g.cat?.name, "Su Su")
  assert.equal(g.draft, undefined)
  assert.deepEqual(restore(JSON.stringify({ ...g, panels: history })).history, [])
})

test("Giữ ca dở, số điểm và số lần xúc cát tới hết ngày", () => {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.cat!.scooped = [0, 2]
  const raw = JSON.stringify({ ...g, shift, panels: ["clean", "work"] })
  const same = restore(raw, g.date)
  assert.deepEqual(same.g.shift, shift)
  assert.deepEqual(same.history, ["clean", "work"])
  assert.deepEqual(same.g.cat!.scooped, [0, 2])
  finishShift(same.g, shift.job)
  assert.equal(same.g.shift, undefined)
  assert.equal(same.g.shifts, 1)
  const after = restore(raw, g.date + 1)
  assert.equal(after.g.cat?.name, "Bắp")
  assert.equal(after.g.cat?.missed, 1)
  assert.equal(after.g.shift, undefined)
  assert.equal(after.g.cat?.scooped, undefined)
  assert.deepEqual(after.history, [])
  advance(same.g, 1)
  assert.deepEqual(after.g.cat, { ...same.g.cat, log: g.cat?.log })
})

test("Màn hình sai hoặc ca lỗi không làm mất mèo", () => {
  const g = newGame()
  adopt(g, 0, "Mít")
  for (const panel of ["report", "name", "invalid"]) {
    assert.deepEqual(restore(JSON.stringify({ ...g, panels: [panel], shift: { ...shift, job: 77 } })), {
      g,
      history: [],
    })
  }
  assert.throws(() => restore("null"))
  assert.throws(() => restore("{}"))
})

test("Ghi cả game và màn hình trong một lần, báo lỗi khi không truy cập được bộ nhớ", (t) => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage")
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous)
    else Reflect.deleteProperty(globalThis, "localStorage")
  })
  const data = new Map<string, string>()
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      setItem: data.set.bind(data),
      getItem: data.get.bind(data),
    },
  })
  const g = newGame()
  assert.equal(saveGame(g, ["settings"]), true)
  assert.equal(data.size, 1)
  assert.deepEqual(loadGame(), { g, history: ["settings"], failed: false })
  data.set(storageKey, "{")
  assert.equal(loadGame().failed, true)
  assert.equal(data.get(storageKey), "{")
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get() {
      throw Error()
    },
  })
  assert.equal(saveGame(g, []), false)
  assert.equal(loadGame().failed, true)
})
