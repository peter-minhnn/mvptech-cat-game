import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, leave, newGame, serving, type Game } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { sew, source, takeOrder, visit, wage } from "../src/weave.ts"

function ready(branch = 0) {
  const g = newGame()
  adopt(g, 0, "Mít")
  const c = g.cat!
  g.day = c.greeted = c.eventDone = 32
  c.coat = "calico"
  c.house = {
    page: "va",
    look: "flower",
    friends: [
      { id: 0, days: 5, needs: 0 },
      { id: 1, days: 3, needs: 1 },
    ],
    camp: { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 },
    key: { days: [21, 22, 23, 24], choices: [1, 0, 1, 1] },
    chime: { days: [24, 25, 26, 27, 28], choices: [1, 1, 1, +(branch === 1), +(branch === 2)] },
  }
  return g
}
const reload = (g: Game) => restore(JSON.stringify(g)).g
function fit(g: Game, paid: boolean, turns: number) {
  assert.equal(sew(g, paid, 0, "fit"), false)
  assert.equal(sew(g, paid, 0, "color", 3), false)
  assert.ok(sew(g, paid, 0, "color", 2))
  for (let i = 0; i < turns; i++) assert.ok(sew(g, paid, 0, "turn"))
  assert.ok(sew(g, paid, 0, "fit"))
  assert.equal(sew(g, paid, 0, "fit"), false)
  assert.equal(sew(g, paid, 1, "smooth"), false)
}

test("Ba đầu mối, hai nơi đặt thảm. Ảnh giữ màu lông, hoa và vải sau khi chuyển nhà", () => {
  for (const [i, place] of ["home", "fishery", "may"].entries())
    for (const spot of [0, 1]) {
      let g = reload(ready(i))
      assert.equal(source(g.cat!.house!), place)
      g.shifts = g.limit
      const coins = g.coins,
        meal = serving(g.cat!)
      for (let s = 0; s < 6; s++) {
        if (s === 2 || s === 3) assert.equal(visit(g, s), false)
        assert.ok(visit(g, s, s === 2 ? spot : s === 3 ? 1 - spot : undefined))
        assert.equal(visit(g, s), false)
        g = reload(g)
      }
      assert.deepEqual(serving(g.cat!), meal)
      assert.equal(g.cat!.house!.va!.corner, spot)
      assert.equal(g.cat!.house!.va!.distance, 1 - spot)
      fit(g, false, 3)
      assert.ok(sew(g, false, 1, "sew"))
      g = reload(g)
      assert.ok(sew(g, false, 2, "smooth"))
      assert.equal(sew(g, false, 3, "collect"), false)
      assert.ok(sew(g, false, 3, "place", spot))
      assert.equal(sew(g, false, 3, "place", 1 - spot), false)
      assert.equal(g.shifts, g.limit)
      assert.equal(g.coins, coins)
      assert.deepEqual(
        g.cat!.house!.friends?.map((f) => f.id),
        [0, 1],
      )
      delete g.cat!.house!.look
      g.cat!.coat = "grey"
      leave(g, "home", "Cô Lan")
      assert.deepEqual(reload(g).album[0].cat.house!.va!.photo, {
        day: 32,
        spot,
        color: 2,
        coat: "calico",
        look: "flower",
      })
    }
})

test("Vá đợi khi bỏ một ngày, tạm dừng khi bé cần chăm và chỉ xuất hiện sau tiếng chuông", () => {
  const g = ready()
  g.cat!.asleep = true
  assert.equal(visit(g, 0), false)
  g.cat!.asleep = false
  assert.ok(visit(g, 0))
  assert.ok(visit(g, 1))
  advance(g, 1)
  assert.equal(reload(g).cat!.house!.va!.step, 2)
  g.cat!.house!.chime!.days.pop()
  g.cat!.house!.chime!.choices.pop()
  assert.equal(visit(g, 2, 1), false)
  assert.equal(reload(g).cat!.house!.va, undefined)
})

test("Vá thuê từ ngày đầu, tiếp tục đúng mũi khâu, chỉ nhận lương một lần", () => {
  let g = newGame()
  adopt(g, 0, "Mít")
  const coins = g.coins
  assert.ok(takeOrder(g))
  fit(g, true, 2)
  g = reload(g)
  assert.ok(takeOrder(g))
  assert.ok(sew(g, true, 1, "sew"))
  assert.ok(sew(g, true, 2, "smooth"))
  assert.equal(sew(g, true, 3, "place", 0), false)
  assert.ok(sew(g, true, 3, "collect"))
  assert.equal(sew(g, true, 3, "collect"), false)
  assert.equal(g.shifts, 1)
  assert.equal(g.career!.shifts, 1)
  assert.equal(g.coins, coins + wage)
  assert.ok(takeOrder(g))
  advance(g, 1)
  assert.equal(g.cat!.house?.mend, undefined)
  g.shifts = g.limit
  assert.equal(takeOrder(g), false)
})

test("Ca trả lương và chiếc thảm của Vá không ghi đè nhau", () => {
  let g = ready()
  assert.ok(takeOrder(g))
  fit(g, true, 1)
  for (let i = 0; i < 6; i++) assert.ok(visit(g, i, i === 2 || i === 3 ? 0 : undefined))
  assert.equal(g.cat!.house!.va!.cloth!.stitch, 0)
  assert.equal(g.cat!.house!.mend!.stitch, 1)
  g.cat!.house!.mend!.color = 99
  g = reload(g)
  assert.equal(g.cat!.house!.mend, undefined)
  delete g.cat!.house!.va!.cloth
  g = reload(g)
  assert.deepEqual(g.cat!.house!.va!.cloth, { turn: 1, color: 0, stitch: 0 })
})
