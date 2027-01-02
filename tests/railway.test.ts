import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, leave, advance, newGame } from "../src/game.ts"
import { playRail, railVisible } from "../src/railway.ts"
import { restore, validRailway } from "../src/save.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Cam")
  return g
}

test("Tàu giấy lưu từng chặng, đổi tuyến và chỉ đóng một dấu cho mỗi nơi", () => {
  for (const first of ["fishPin", "starPin"] as const) {
    const sea = first === "fishPin"
    const other = sea ? "starPin" : "fishPin"
    let g = home()
    const { coins } = g
    const logs = g.cat!.log.length
    for (const action of ["start", "ticket", "carton", first, "train", "stamp", "another", other, "train", "stamp"] as const) {
      assert.equal(playRail(g, action), true)
      assert.equal(playRail(g, action), false)
      const before = g.cat!.railway!
      if (action === "another") {
        assert.equal(railVisible(before, first), false)
        assert.equal(playRail(g, first), false)
      }
      g = restore(JSON.stringify(g), g.date).g
      assert.deepEqual(g.cat?.railway, before)
    }
    assert.deepEqual(g.cat?.railway?.stamps, sea ? ["sea", "sky"] : ["sky", "sea"])
    assert.equal(playRail(g, "another"), false)
    assert.equal(playRail(g, "train"), false)
    assert.equal(g.cat!.log.length, logs + 2)
    assert.equal(g.coins, coins)
  }
})

test("Không lấy vật sai chặng, đánh dấu khi ngủ hoặc dùng vé của bé trước", () => {
  const g = home()
  assert.equal(playRail(g, "carton"), false)
  assert.ok(playRail(g, "start"))
  assert.equal(playRail(g, "stamp"), false)
  g.cat!.asleep = true
  assert.equal(playRail(g, "ticket"), false)
  g.cat!.asleep = false
  g.cat!.missed = 2
  assert.equal(playRail(g, "ticket"), false)
  leave(g, "home")
  advance(g, 7)
  adopt(g, 0, "Mây")
  assert.equal(g.cat?.name, "Mây")
  assert.equal(g.album[0].cat.railway?.stage, "ticket")
  assert.equal(g.cat!.railway, undefined)
})

test("Bỏ riêng vé hỏng, giữ lượt nuôi cũ và kiểm tra cả hai dấu", () => {
  const g = home()
  assert.equal(restore(JSON.stringify(g), g.date).g.cat!.railway, undefined)
  g.cat!.railway = { stage: "done", line: "sea", stamps: ["sea", "sea"] }
  const restored = restore(JSON.stringify(g), g.date).g
  assert.equal(restored.cat!.railway, undefined)
  assert.equal(restored.cat!.name, "Cam")
  assert.equal(validRailway({ stage: "home", line: "sky", stamps: ["sky"] }), false)
  assert.equal(validRailway({ stage: "choose", stamps: ["sky", "sea"] }), false)
})
