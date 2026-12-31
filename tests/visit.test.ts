import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, leave, newGame } from "../src/game.ts"
import { gifts } from "../src/guestBook.ts"
import { finishPlaydate, invite, preferences } from "../src/playdateGame.ts"
import { patrons, readLetter, stampJob } from "../src/regulars.ts"
import { restore } from "../src/save.ts"
import { discover, packGift, visits } from "../src/visitGame.ts"

const panels = ["book", "regulars", "outing"]
function home(job: number) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  stampJob(g, job)
  stampJob(g, 0, job)
  readLetter(g, job)
  assert.ok(invite(g, job))
  return g
}

test("Sáu lá thư, ba món quà và từng manh mối được lưu riêng, ảnh ở nhà vẫn giữ nguyên", () => {
  assert.equal(visits.length, patrons.length)
  for (const [job, story] of visits.entries()) {
    assert.deepEqual(story.clues.map(([index]) => index).sort(), [0, 1, 2])
    for (const gift of gifts) {
      let g = home(job)
      assert.equal(packGift(g, gift), false)
      assert.deepEqual(restore(JSON.stringify({ ...g, panels })).history, [])
      assert.ok(finishPlaydate(g, preferences[job].favorite))
      const atHome = g.cat!.regulars!.visits[0].photo
      const coins = g.coins
      advance(g, 1)
      g.cat!.coat = "calico"
      const entries = g.cat!.log.length
      const reloaded = restore(JSON.stringify({ ...g, panels }))
      assert.deepEqual(reloaded.history, panels)
      g = reloaded.g
      assert.ok(packGift(g, gift))
      for (const [step, [spot]] of story.clues.entries()) {
        assert.equal(packGift(g, "star"), false)
        assert.equal(discover(g, (spot + 1) % 3), false)
        assert.deepEqual(g.cat!.regulars!.visits[0].trip, { gift, step })
        assert.ok(discover(g, spot))
        assert.equal(discover(g, spot), false)
        g = restore(JSON.stringify({ ...g, panels })).g
      }
      const stamp = g.cat!.regulars!.visits[0]
      assert.deepEqual(stamp.trip, { gift, step: 3, day: 2, coat: "calico" })
      assert.deepEqual(stamp.photo, atHome)
      assert.equal(g.cat!.log.length, entries + 1)
      assert.equal(g.coins, coins)
      assert.equal(g.shifts, 0)
      assert.equal(g.cat!.bond, 0)
    }
  }
})

test("Lời mời và tiến độ đi theo từng bạn, qua ngày hoặc về nhà mới không mất ảnh", () => {
  const g = home(1)
  finishPlaydate(g, "ball")
  packGift(g, "flower")
  discover(g, 0)
  stampJob(g, 0, 0)
  readLetter(g, 0)
  invite(g, 0)
  finishPlaydate(g, "chase")
  packGift(g, "star")
  const next = restore(JSON.stringify({ ...g, panels }), g.date + 1)
  assert.deepEqual(next.history, [])
  assert.ok(invite(next.g, 1))
  assert.ok(discover(next.g, 2))
  assert.ok(discover(next.g, 1))
  leave(next.g, "home", "Ông An")
  advance(next.g, 7)
  adopt(next.g, 0, "Bơ")
  const played = next.g.album[0].cat.regulars!.visits
  assert.equal(played[0].trip!.day, 2)
  assert.deepEqual(played[1].trip, { gift: "star", step: 0 })
  assert.equal(next.g.cat!.regulars, undefined)
  assert.equal(discover(next.g, 0), false)
})

test("Chặn đi chơi khi bé ngủ hoặc vắng lâu, bỏ phần hỏng mà giữ ảnh đôi", () => {
  const g = home(1)
  finishPlaydate(g, "ball")
  const cat = g.cat!
  const stamp = cat.regulars!.visits[0]
  const check = () => restore(JSON.stringify({ ...g, panels }))
  cat.asleep = true
  assert.equal(packGift(g, "flower"), false)
  assert.deepEqual(check().history, [])
  cat.asleep = false
  assert.ok(packGift(g, "fish"))
  cat.missed = 2
  assert.equal(discover(g, 0), false)
  assert.deepEqual(check().history, [])
  cat.missed = 0
  for (const patch of [
    { gift: "hat" },
    { step: 4 },
    { step: -1 },
    { step: 1.5 },
    { day: 2 },
    { day: 0 },
    { coat: "red" },
  ]) {
    Object.assign(stamp, { trip: { gift: "fish", step: 3, day: 1, coat: "calico", ...patch } })
    const record = check().g.cat!.regulars!.visits[0]
    assert.equal(record.trip, undefined)
    assert.ok(record.photo)
  }
  delete stamp.photo
  assert.deepEqual(check().history, [])
})
