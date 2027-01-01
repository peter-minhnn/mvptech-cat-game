import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, leave, newGame, type Game } from "../src/game.ts"
import {
  aim,
  available,
  boxes,
  checkpoint,
  connectBubbles,
  duration,
  endedMatch,
  firefly,
  games,
  hideAt,
  inProgress,
  newMatch,
  receiver,
  saveStep,
  shoal,
  tick,
  type Activity,
  type Match,
} from "../src/play.ts"
import { rallyToday } from "../src/rally.ts"
import { padX, padY, padAt } from "../src/stepGame.ts"
import { restore } from "../src/save.ts"
import { albumSelection } from "../src/albumPage.ts"

test("Tập không lưu theo đồng hồ và chỉ lưu một lần mỗi cú vồ dù trúng hay hụt", () => {
  const m: Match = { ...newMatch("ball", 1), practice: true }
  for (let second = 0; second < 600; second++) {
    tick(m, 1000)
    assert.equal(saveStep(m), 0)
  }
  for (const x of [receiver(m), 5]) {
    const before = saveStep(m)
    aim(m, [x, 0], true)
    tick(m, 500)
    assert.equal(saveStep(m), before + 1)
    tick(m, 550)
    assert.equal(saveStep(m), before + 1)
  }
  assert.equal(m.score, 1)
  assert.equal(saveStep({ ...m, practice: undefined, elapsed: 19050 }), 19)
})

function home() {
  const g = newGame()
  adopt(g, 0, "Mít")
  g.coins = 1500
  return g
}
const read = (g: Game) => restore(JSON.stringify({ ...g, panels: ["games"] }), g.date).g
function finish(g: Game, mode: Activity, score: number) {
  const m: Match = newMatch(mode, 1)
  g.cat!.match = { ...m }
  m.score = score
  tick(m, duration)
  checkpoint(g, m)
  checkpoint(g, m)
}
function tomorrow(g: Game) {
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
  advance(g, 1)
}

test("Hội đủ 21 cặp, không trùng trò hai ngày liền và không phải chờ tối", () => {
  const g = home(),
    pairs = new Set<string>()
  let last: Activity[] = []
  for (let i = 0; i <= 21; i++, g.day++) {
    const today = rallyToday(g).map((e) => e.mode)
    for (const mode of today) {
      assert.ok(!last.includes(mode))
      for (let hour = 0; hour < 24; hour++) assert.ok(available(mode, hour))
    }
    assert.notEqual(today[0], today[1])
    pairs.add(today.sort().join("-"))
    last = today
  }
  assert.equal(pairs.size, 21)
})

test("Giữ đúng cặp và điểm Hội của bản cũ, kể cả khi đã qua một vòng", () => {
  const g = home()
  g.day = 17
  g.cat!.house = { rally: { day: 17, done: 1, days: 2, flags: [] } }
  const saved = read(g)
  assert.deepEqual(
    rallyToday(saved).map((e) => [e.mode, e.done]),
    [
      ["ball", true],
      ["boxes", false],
    ],
  )
  finish(saved, "boxes", 2)
  assert.equal(saved.cat!.house!.rally!.days, 3)
  saved.day++
  assert.deepEqual(
    rallyToday(read(saved)).map((e) => e.mode),
    ["fish", "hide"],
  )
})

test("Chỉ tính lượt thi đủ điểm, chơi ngược thứ tự và tải lại giữa hai trò", () => {
  let g = home()
  finish(g, "wand", 2)
  finish(g, "lights", 4)
  assert.equal(read(g).cat!.house?.rally, undefined)
  finish(g, "bubbles", 2)
  g = read(g)
  finish(g, "bubbles", 3)
  assert.deepEqual(
    rallyToday(g).map((e) => e.done),
    [false, true],
  )
  finish(g, "wand", 3)
  finish(g, "wand", 4)
  assert.equal(g.cat!.house?.rally?.days, 1)
  assert.equal(g.cat!.house?.rally?.flags.length, 1)
  tomorrow(g)
  assert.ok(rallyToday(g).every((e) => !e.done))
})

test("Cờ ngày 1, 3, 5 cộng dồn qua ngày nghỉ, giữ ảnh lúc nhận kể cả khi về nhà mới", () => {
  const g = home(),
    c = g.cat!
  c.coat = "calico"
  c.house = { look: "bow" }
  for (let i = 1; i <= 6; i++) {
    if (i > 1) tomorrow(g)
    if (i === 2) {
      c.house!.look = undefined
      c.coat = "ginger"
    }
    for (const event of rallyToday(g).slice(0, i === 2 ? 1 : 2)) finish(g, event.mode, event.target)
  }
  const flags = c.house!.rally!.flags
  assert.deepEqual(
    flags.map((f) => f.day),
    [1, 4, 6],
  )
  assert.deepEqual(flags[0], { day: 1, look: "bow", coat: "calico" })
  assert.ok(albumSelection(read(g)).current)
  leave(g, "home", "An")
  assert.deepEqual(albumSelection(read(g)).memory?.cat.house?.rally?.flags, flags)
  Object.assign(flags[1], { look: "?" })
  flags[2].day = 4
  const safe = read(g).album[0].cat.house!.rally!
  assert.equal(safe.flags.length, 2)
  assert.equal(safe.flags[1].look, undefined)
  c.house!.rally!.days = 99
  assert.equal(read(g).album[0].cat.house?.rally, undefined)
})

test("Tập cả tám trò sau 20 giây, giữ điểm khi tải lại nhưng không nhận thưởng", () => {
  for (const mode of games) {
    const g = home(),
      c = g.cat!
    const m: Match = { ...newMatch(mode, 2), practice: true }
    c.match = { ...m }
    tick(m, duration + 2000)
    assert.ok(!endedMatch(m))
    switch (mode) {
      case "ball":
        aim(m, [receiver(m), 0], true)
        break
      case "wand":
        aim(m, [182, 40], true)
        break
      case "lights":
        aim(m, firefly(m, true), true)
        break
      case "hide":
        aim(m, hideAt(m), true)
        break
      case "fish": {
        const f = shoal(m, true).find((f) => f.striped)!
        aim(m, [f.x, f.y], true)
        break
      }
      case "boxes": {
        const row = boxes(m, true)
        aim(m, [row.positions[row.initial], 90], true)
        break
      }
      case "steps":
        for (let i = 0; i < 2; i++) aim(m, [padX(padAt(m, i)), padY], true)
        break
      case "bubbles":
        connectBubbles(m, 2)
        break
    }
    tick(m, 1000)
    checkpoint(g, m)
    assert.equal(m.score, 1, mode)
    checkpoint(g, { ...m, practice: undefined, score: 10 })
    const restored = read(g).cat!
    assert.ok(inProgress(restored))
    assert.equal(restored.match!.score, 1)
    assert.deepEqual(restored.tasks, [])
    assert.equal(restored.records, undefined)
    assert.equal(restored.house?.rally, undefined)
    tomorrow(g)
    assert.equal(c.match, undefined)
  }
})
