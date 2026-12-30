import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, hire, leave, newGame, type Game } from "../src/game.ts"
import { catFrame } from "../src/pixels.ts"
import { restore } from "../src/save.ts"
import {
  beginEncounter,
  currentEncounter,
  greeting,
  invitationToBond,
  milestones,
  titles,
  touchEncounter,
  unlocked,
  type Milestone,
} from "../src/trust.ts"

function home(day = 1) {
  const g = newGame()
  adopt(g, 0, "Cam")
  g.day = day
  g.cat!.stamps = g.cat!.bond = day - 1
  return g
}
function careToday(g: Game) {
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
}
function play(g: Game, at: Milestone, right = false) {
  beginEncounter(g.cat!, at)
  touchEncounter(g, right)
  touchEncounter(g)
}
test("100 ngày tự chăm mở đúng bốn mốc gắn bó và một mốc hồi phục", () => {
  const g = home(),
    c = g.cat!
  g.coins = 6000
  for (let n = 1; n <= 100; n++) {
    if (n > 1) advance(g, 1)
    assert.equal(invitationToBond(c), undefined)
    careToday(g)
    const at = milestones.find((at) => at === n)
    assert.equal(invitationToBond(c), at)
    if (!at) continue
    const coins = g.coins,
      tasks = [...c.tasks],
      habits = c.habits?.slice(),
      entries = c.log.length
    play(g, at)
    assert.equal(c.firsts?.[at], n)
    assert.ok(c.log[0].text.startsWith(titles[at]))
    assert.equal(c.log[0].day, n)
    assert.equal(invitationToBond(c), undefined)
    touchEncounter(g)
    play(g, at)
    assert.equal(c.log.length, entries + 1)
    assert.equal(c.stamps, n)
    assert.equal(c.bond, n)
    assert.equal(g.coins, coins)
    assert.deepEqual(c.tasks, tasks)
    assert.deepEqual(c.habits, habits)
  }
  assert.deepEqual(Object.values(c.firsts!), milestones)
  assert.equal(c.reports.length, 3)
})
test("Thuê người trông và chuyển lịch không thay cho chăm đủ", () => {
  const g = home(3),
    c = g.cat!
  hire(g, 3)
  advance(g, 4)
  assert.equal(invitationToBond(c), undefined)
  assert.equal(c.bond, 2)
  beginEncounter(c, 3)
  assert.equal(c.encounter, undefined)
  careToday(g)
  assert.equal(invitationToBond(c), 3)
  play(g, 3)
  assert.equal(c.firsts?.[3], 7)
})
test("Mốc 14 dùng dấu chân ngay cả khi gắn bó giảm sau bỏ lỡ", () => {
  const g = home(15),
    c = g.cat!
  advance(g, 3)
  assert.ok(c.bond < 14)
  assert.equal(c.stamps, 14)
  assert.equal(invitationToBond(c), undefined)
  play(g, 14)
  assert.equal(c.firsts, undefined)
  care(g, "health")
  assert.equal(invitationToBond(c), 14)
  assert.equal(unlocked(c, 30), false)
  play(g, 14)
  assert.equal(c.firsts?.[14], 18)
})
test("Tải lại khi xoa má, giữ bên má đầu tiên sau khi chơi lại và qua ngày", () => {
  const g = home(11)
  beginEncounter(g.cat!, 10)
  touchEncounter(g, true)
  const saved = restore(JSON.stringify({ ...g, panels: ["heart", "trust"] }))
  assert.deepEqual(saved.history, ["heart", "trust"])
  const c = saved.g.cat!
  assert.deepEqual(currentEncounter(c), { at: 10, step: 1, right: true })
  beginEncounter(c, 10)
  touchEncounter(saved.g)
  assert.equal(greeting(c).gesture, "right")
  assert.match(c.log[0].text, /bên phải/)
  advance(saved.g, 1)
  assert.equal(currentEncounter(c), undefined)
  play(saved.g, 10, false)
  assert.equal(c.firsts?.[10], 11)
  assert.equal(greeting(c).gesture, "right")
})
test("Bản cũ mở mốc cao nhất, bản thử không ghi kỷ niệm ngược vào bản chính", () => {
  const g = home(41)
  const copy = restore(JSON.stringify(g), g.date, true).g
  assert.equal(invitationToBond(copy.cat!), 30)
  play(copy, 30)
  assert.equal(g.cat!.firsts, undefined)
  assert.equal(copy.cat!.firsts?.[30], 41)
  assert.equal(invitationToBond(copy.cat!), undefined)
  assert.equal(unlocked(copy.cat!, 3), true)
})
test("Không chơi khi chưa ký, đang ngủ, dỗi hoặc ở viện, bỏ qua bước lỗi", () => {
  for (const invalid of [{ signed: false }, { asleep: true }, { missed: 2 }, { deadline: 37 }]) {
    const g = home(31),
      c = g.cat!
    beginEncounter(c, 30)
    touchEncounter(g)
    Object.assign(c, invalid)
    touchEncounter(g)
    assert.equal(currentEncounter(c), undefined)
    assert.equal(invitationToBond(c), undefined)
    assert.equal(c.firsts, undefined)
    assert.deepEqual(restore(JSON.stringify({ ...g, panels: ["trust"] })).history, [])
  }
  const g = home(31),
    c = g.cat!
  for (const bad of [
    { at: 30, step: 5 },
    { at: 4, step: 1 },
    { at: 100, step: 1 },
  ]) {
    Object.assign(c, { encounter: bad })
    touchEncounter(g)
    assert.equal(currentEncounter(c), undefined)
    assert.equal(c.firsts, undefined)
  }
})
test("Khi đón bé mới, kỷ niệm và thói quen của bé cũ ở lại trong album", () => {
  const g = home(11)
  play(g, 10, true)
  leave(g, "shelter")
  advance(g, 7)
  adopt(g, 0, "Sữa")
  assert.equal(g.album[0].cat.firsts?.[10], 11)
  assert.equal(g.cat!.firsts, undefined)
  assert.equal(g.cat!.favoriteCheek, undefined)
})
test("Chào theo mức gắn bó, ngửi tay hai nhịp rồi trở về tư thế nghỉ", () => {
  const c = home().cat!
  const result = [0, 3, 10, 30, 100].map((n) => {
    c.bond = n
    const m = greeting(c)
    return [m.pose, m.gesture]
  })
  assert.deepEqual(result, [
    ["normal", "bell"],
    ["normal", "sniff"],
    ["normal", "left"],
    ["happy", "stroke"],
    ["belly", "stroke"],
  ])
  for (const ms of [200, 600]) {
    const frame = catFrame("normal", ms, -1, "sniff")
    assert.ok(frame.breath > catFrame("normal", ms).breath)
    assert.ok(frame.lookY > 0 && !frame.blink)
  }
  assert.deepEqual(catFrame("normal", 1000, -1, "sniff"), catFrame("normal", 1000))
})
