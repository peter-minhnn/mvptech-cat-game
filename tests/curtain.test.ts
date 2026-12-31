import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, newGame } from "../src/game.ts"
import { followClue, slideCurtain, visitRoom } from "../src/room.ts"
import { restore } from "../src/save.ts"

test("Lưu độ mở rèm cùng ô cửa đang chơi, không nhận lặp kỷ niệm khi đổi trời", () => {
  const g = newGame()
  adopt(g, 0, "Mận")
  const c = g.cat!
  visitRoom(g, "window")
  followClue(g)
  const count = c.log.length
  slideCurtain(g, 40, true)
  assert.equal(c.log.length, count)
  const h = restore(JSON.stringify({ ...g, panels: ["explore", "curtain"] }))
  assert.deepEqual(h.history, ["explore", "curtain"])
  const cat = h.g.cat!
  assert.deepEqual(cat.room!.shade, { open: 40, rain: true })
  slideCurtain(h.g, 100, true)
  slideCurtain(h.g, 0, false)
  slideCurtain(h.g, 100, false)
  assert.equal(cat.room!.visit!.step, 1)
  assert.equal(cat.log.length, count + 1)
  assert.match(cat.log[0].text, /Giọt mưa/)
  assert.deepEqual(cat.tasks, [])
  advance(h.g, 1)
  assert.equal(cat.room!.shade, undefined)
  visitRoom(h.g, "window")
  slideCurtain(h.g, 100, false)
  assert.equal(cat.log.length, count + 1)
  assert.equal(cat.room!.firstMorning, 1)
})

test("Không lưu sai vị trí, cảnh bị khóa hoặc dữ liệu rèm lỗi", () => {
  const g = newGame()
  adopt(g, 0, "Mận")
  const cat = g.cat!
  for (const place of ["toy", "window"] as const) {
    visitRoom(g, place)
    for (const n of [-1, 2.3, 101, NaN]) slideCurtain(g, n, true)
    cat.asleep = place === "window"
    slideCurtain(g, 100, false)
    assert.equal(cat.room!.shade, undefined)
    assert.equal(cat.room!.firstMorning, undefined)
    assert.ok(
      !restore(JSON.stringify({ ...g, panels: ["explore", "curtain"] })).history.includes("curtain"),
    )
  }
  cat.asleep = false
  cat.room!.shade = { open: 500, rain: true }
  assert.equal(restore(JSON.stringify(g)).g.cat!.room!.shade, undefined)
})
