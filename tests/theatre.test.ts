import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, care, leave, newGame, serving, type Game } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { actAt, aligned, perform } from "../src/theatre.ts"

const reload = (g: Game) => restore(JSON.stringify(g)).g
function home() {
  const g = newGame()
  adopt(g, 0, "Mơ")
  for (const t of ["food", "water", "litter", "health"] as const) care(g, t)
  return g
}
function play(g: Game) {
  for (const i of [0, 2, 4]) {
    assert.ok(perform(g, i, "light", actAt(i).goal))
    if (i < 4) assert.ok(perform(g, i + 1, "next"))
  }
}
test("Trăng rơi xuống ao • tập từ ngày đầu, căn sai và gửi trùng giữ nguyên bản lưu", () => {
  const g = home()
  const before = structuredClone(g)
  assert.equal(perform(g, 0, "light", [Infinity, 50]), false)
  assert.equal(perform(g, 0, "light", actAt(0).start), false)
  assert.equal(perform(g, 0, "next"), false)
  assert.equal(perform(g, 4, "light", actAt(4).goal), false)
  assert.equal(perform(g, 0, "fish"), false)
  assert.deepEqual(g, before)
  assert.ok(aligned([85, 82], [82, 75]))
  assert.ok(perform(g, 0, "light", actAt(0).goal))
  assert.equal(perform(g, 0, "light", actAt(0).goal), false)
  assert.equal(g.cat!.stamps, 1)
  assert.ok(g.cat!.tasks.includes("play"))
  assert.deepEqual(serving(g.cat!), serving(before.cat!))
  const again = reload(g)
  assert.equal(again.cat!.house!.theatre!.cue, 1)
  advance(again, 1)
  assert.ok(perform(again, 1, "next"))
  assert.ok(perform(again, 2, "light", actAt(2).goal))
  assert.equal(again.cat!.stamps, 1)
  assert.ok(again.cat!.tasks.includes("play"))
})
test("Diễn lại không nhân quà, đèn đi theo từng bé và không tự mời Vá", () => {
  const g = home()
  play(g)
  assert.ok(perform(g, 5, "fish"))
  const coins = g.coins
  assert.equal(perform(g, 6, "encore"), false)
  assert.ok(perform(g, 6, "replay"))
  assert.equal(reload(g).cat!.house!.theatre!.lamp, 1)
  play(g)
  assert.ok(perform(g, 5, "moon"))
  assert.equal(g.coins, coins)
  assert.equal(g.cat!.stamps, 1)
  assert.equal(g.cat!.house!.theatre!.lamp, 0)
  assert.equal(g.cat!.house!.theatre!.star, undefined)
  leave(g, "home", "Hà")
  advance(g, 7)
  adopt(g, 0, "Cam")
  assert.equal(g.cat!.house?.theatre, undefined)
  assert.equal(reload(g).album[0].cat.house!.theatre!.lamp, 0)
})
test("Bé ốm hoặc ngủ không diễn, bỏ trạng thái lỗi từ bản cũ", () => {
  const g = home()
  g.cat!.missed = 2
  assert.equal(perform(g, 0, "light", actAt(0).goal), false)
  g.cat!.missed = 0
  g.cat!.asleep = true
  assert.equal(perform(g, 0, "light", actAt(0).goal), false)
  g.cat!.house = { theatre: { cue: 8, lamp: 1, star: true } }
  assert.deepEqual(reload(g).cat!.house!.theatre, { cue: 6, lamp: 1 })
  g.cat!.house.theatre = { cue: 6 }
  assert.deepEqual(reload(g).cat!.house!.theatre, { cue: 5 })
  g.cat!.house.theatre = { cue: 0.3 }
  const { g: restored, history } = restore(JSON.stringify({ ...g, panels: ["theatre"] }))
  assert.deepEqual(history, [])
  assert.equal(restored.cat!.house?.theatre, undefined)
})
test("Vá mang sao từ nhà hoặc hiên, không đổi ảnh và không tạo thêm chỗ ở", () => {
  for (const spot of [0, 1] as const) {
    const g = home()
    g.day = 31
    g.cat!.house = {
      camp: { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 },
      key: { days: [21, 22, 23, 24], choices: [1, 0, 1, 1] },
      chime: { days: [24, 25, 26, 27, 28], choices: [1, 1, 1, 0, 1] },
      va: {
        step: 6,
        corner: 1,
        distance: 0,
        cloth: { turn: 0, color: 1, stitch: 3 },
        photo: { day: 30, color: 1, spot, coat: "grey" },
      },
      friends: [
        { id: 0, needs: 1, days: 3 },
        { id: 1, needs: 0, days: 5 },
      ],
    }
    const before = structuredClone(g.cat!.house)
    play(g)
    assert.ok(perform(g, 5, "moon"))
    assert.ok(perform(g, 6, "encore"))
    const next = reload(g)
    assert.equal(perform(next, 7, "light", actAt(7, !spot).goal), false)
    assert.ok(perform(next, 7, "light", actAt(7, !!spot).goal))
    assert.ok(perform(next, 8, "encore"))
    const log = next.cat!.log.length
    assert.ok(perform(next, 7, "light", actAt(7, !!spot).goal))
    assert.equal(next.cat!.log.length, log)
    const h = reload(next).cat!.house!
    assert.deepEqual(h.va, before.va)
    assert.deepEqual(h.friends, before.friends)
    assert.deepEqual(h.theatre, { cue: 8, lamp: 0, star: true })
  }
})
