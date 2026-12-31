import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, leave, newGame } from "../src/game.ts"
import { albumSelection } from "../src/albumPage.ts"
import { activities, finishPlaydate, invite, preferences } from "../src/playdateGame.ts"
import { patrons, readLetter, stampJob } from "../src/regulars.ts"
import { restore } from "../src/save.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.cat!.coat = "calico"
  return g
}
const panels = ["book", "regulars", "playdate"]

test("Mời sau khi đọc thư gặp lại, chọn đúng một lần cho từng bạn, ảnh theo bé về nhà", () => {
  let g = home()
  const coins = g.coins
  assert.equal(preferences.length, patrons.length)
  assert.deepEqual(new Set(preferences.map((p) => p.favorite)), new Set(Object.keys(activities)))
  assert.equal(invite(g, 0), false)
  for (const [job, { favorite }] of preferences.entries()) {
    stampJob(g, job)
    readLetter(g, job)
    assert.equal(invite(g, job), false)
    stampJob(g, 0, job)
    assert.equal(invite(g, job), false)
    readLetter(g, job)
    assert.ok(invite(g, job))
    const reloaded = restore(JSON.stringify({ ...g, panels }))
    assert.deepEqual(reloaded.history, panels)
    g = reloaded.g
    assert.equal(g.cat!.regulars!.invited, job)
    const entries = g.cat!.log.length
    assert.equal(finishPlaydate(g, favorite === "nap" ? "ball" : "nap"), false)
    assert.ok(finishPlaydate(g, favorite))
    assert.equal(finishPlaydate(g, favorite), false)
    assert.equal(g.cat!.log.length, entries + 1)
    assert.equal(g.coins, coins)
    assert.equal(g.shifts, 0)
    assert.equal(g.cat!.stamps, 0)
    assert.ok(albumSelection(g).current)
  }
  advance(g, 1)
  g.cat!.coat = "black"
  g = restore(JSON.stringify(g)).g
  assert.deepEqual(
    g.cat!.regulars!.visits.map((v) => v.photo),
    preferences.map(({ favorite }) => ({ day: 1, coat: "calico", activity: favorite })),
  )
  leave(g, "home", "Chị Linh")
  advance(g, 7)
  adopt(g, 0, "Cà Na")
  assert.equal(g.cat!.regulars, undefined)
  assert.equal(albumSelection(g).memory!.cat.regulars!.visits.length, 6)
})

test("Không đón khách khi ngủ, vắng lâu hoặc khi dữ liệu thư và ảnh không hợp lệ", () => {
  const g = home()
  const c = g.cat!
  stampJob(g, 5)
  stampJob(g, 0, 5)
  readLetter(g, 5)
  assert.ok(invite(g, 5))
  const check = () => restore(JSON.stringify({ ...g, panels }))
  for (const patch of [
    { asleep: true, missed: 0 },
    { asleep: false, missed: 2 },
  ]) {
    Object.assign(c, patch)
    assert.equal(invite(g, 5), false)
    assert.equal(finishPlaydate(g, "nap"), false)
    assert.deepEqual(check().history, [])
  }
  c.missed = 0
  assert.ok(finishPlaydate(g, "nap"))
  const book = c.regulars!
  const stamp = book.visits[0]
  for (const patch of [{ day: 0 }, { day: 2 }, { day: 1.5 }, { coat: "purple" }, { activity: "ball" }]) {
    Object.assign(stamp, { photo: { day: 1, coat: "calico", activity: "nap", ...patch } })
    assert.equal(check().g.cat!.regulars!.visits[0].photo, undefined)
  }
  book.invited = 0
  assert.deepEqual(check().history, [])
  book.invited = 5
  delete stamp.reunion
  assert.equal(check().g.cat!.regulars!.invited, undefined)
  assert.deepEqual(check().history, [])
})
