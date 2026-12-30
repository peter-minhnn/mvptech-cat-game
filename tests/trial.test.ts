import assert from "node:assert/strict"
import { test, type TestContext } from "node:test"
import { adopt, advance, care, leave, newGame } from "../src/game.ts"
import { loadGame, restore, saveGame, storageKey, switchTrial, trialKey } from "../src/save.ts"

function storage(t: TestContext) {
  const before = Object.getOwnPropertyDescriptor(globalThis, "localStorage")
  const data = new Map<string, string>()
  const store = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      data.set(k, v)
    },
    removeItem: (k: string) => {
      data.delete(k)
    },
  }
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: store })
  t.after(() => {
    if (before) Object.defineProperty(globalThis, "localStorage", before)
    else Reflect.deleteProperty(globalThis, "localStorage")
  })
  return { data, store }
}

function family() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.day = 18
  const c = g.cat!
  c.stamps = c.bond = 14
  c.choices = { 13: 0, 14: 1 }
  c.pairPhotos = { playful: 7 }
  c.room = { frame: "playful", photos: { dream: 8 }, explored: [] }
  g.shift = { job: 2, score: 4, round: 6, seed: 2, started: true, remaining: 13850 }
  return g
}

test("Bản thử hỏng không che bản chính và không bị ghi đè khi đọc", (t) => {
  const { data } = storage(t)
  const main = family()
  saveGame(main, ["settings"])
  data.set(trialKey, "{")
  assert.deepEqual(loadGame(), { g: main, history: ["settings"], failed: false })
  assert.equal(data.get(trialKey), "{")
})

test("Thử vắng 30 ngày, tải lại và chia tay vẫn giữ trọn bản chính và ca làm dở", (t) => {
  const { data } = storage(t)
  const main = family()
  const expected = structuredClone(main)
  saveGame(main, ["settings"])
  const original = data.get(storageKey)
  const copy = switchTrial(main)!
  assert.ok(copy.quick)
  advance(copy, 30)
  assert.ok(copy.cat!.deadline)
  saveGame(copy, ["settings", "tomorrow"])
  const { g, history } = loadGame()
  assert.deepEqual(history, ["settings", "tomorrow"])
  assert.equal(g.day, 48)
  assert.equal(g.cat!.lives, 8)
  leave(g, "shelter")
  saveGame(g, ["album"])
  assert.equal(data.get(storageKey), original)
  assert.deepEqual(main, expected)
  assert.deepEqual(switchTrial(g), expected)
  assert.equal(data.has(trialKey), false)
  assert.equal(saveGame(copy, []), false)
  assert.deepEqual(loadGame().g, expected)
})

test("Bản thử chỉ chuyển ngày bằng tay, bản chính vẫn theo lịch thật", (t) => {
  const { data } = storage(t)
  const main = family()
  saveGame(main, [])
  const copy = switchTrial(main)!
  advance(copy, 3)
  saveGame(copy, ["settings"])
  assert.equal(restore(data.get(trialKey)!, main.date + 2, true).g.day, 21)
  const returned = switchTrial(copy, main.date + 2)!
  assert.equal(returned.quick, false)
  assert.equal(returned.day, 20)
  assert.equal(returned.cat!.missed, 2)
  assert.equal(returned.shift, undefined)
})

test("Bản lưu cũ có cờ chuyển ngày giữ nguyên mèo, xu và mốc tiến trình", (t) => {
  const { data } = storage(t)
  const g = family()
  data.set(storageKey, JSON.stringify({ ...g, quick: true, panels: ["tomorrow"] }))
  assert.deepEqual(loadGame(), { g, history: [], failed: false })
  assert.equal(data.has(trialKey), false)
})

test("Không đổi chế độ khi đầy bộ nhớ hoặc không thể khôi phục bản chính", (t) => {
  const { data, store } = storage(t)
  const main = family()
  assert.equal(switchTrial(main), undefined)
  saveGame(main, [])
  const original = data.get(storageKey)
  const write = store.setItem
  store.setItem = () => {
    throw Error("quota")
  }
  assert.equal(switchTrial(main), undefined)
  assert.equal(data.get(storageKey), original)
  assert.equal(data.has(trialKey), false)
  store.setItem = write
  const trial = switchTrial(main)!
  assert.equal(switchTrial(main), undefined)
  care(trial, "food")
  saveGame(trial, [])
  data.set(storageKey, "{")
  assert.equal(switchTrial(trial), undefined)
  assert.deepEqual(loadGame().g, trial)
  assert.equal(data.get(storageKey), "{")
})
