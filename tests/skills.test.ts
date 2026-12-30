import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, leave, newGame, type Game } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { personality } from "../src/room.ts"
import {
  cueMatches,
  learned,
  levelOf,
  nextRain,
  practice,
  rainyInvitation,
  selectTrick,
  showOff,
  startRain,
  tricks,
} from "../src/skills.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  return g
}
function reload(g: Game, panels: string[]) {
  return restore(JSON.stringify({ ...g, panels }), g.date)
}

test("Bốn trò có tiến độ riêng. Đổi lông, sang ngày và diễn lại vẫn giữ dấu chân", () => {
  const g = home()
  const old = reload(g, ["play"]).g
  assert.equal(old.cat!.lessons, undefined)
  practice(old, "turn")
  const { g: next, history } = reload(old, ["play", "training"])
  assert.deepEqual(history, ["play", "training"])
  const c = next.cat!
  assert.equal(levelOf(c, "turn"), 1)
  c.coat = "tuxedo"
  for (const t of tricks) {
    selectTrick(c, t)
    for (let i = levelOf(c, t) + 1; i <= 3; i++) assert.equal(practice(next, t), i)
  }
  assert.deepEqual(learned(c), tricks)
  assert.equal(c.log.length, g.cat!.log.length + 4)
  assert.equal(c.stamps, 0)
  assert.equal(c.bond, 0)
  assert.equal(next.coins, g.coins)
  const before = structuredClone(next)
  assert.equal(practice(next, "pretend"), 3)
  assert.deepEqual(next, before)
  advance(next, 1)
  assert.deepEqual(learned(c), tricks)
  assert.equal(c.lessons?.choice, "pretend")
  leave(next, "home", "Cô Lan")
  advance(next, 7)
  adopt(next, 0, "Cam")
  assert.deepEqual(learned(next.cat!), [])
  assert.deepEqual(learned(next.album[0].cat), tricks)
})

test("Chỉ bé đã ký, thức và khỏe mới nhận hiệu lệnh hoặc khoe trò", () => {
  const g = home()
  for (const trick of ["turn", "five"] as const) for (let i = 0; i < 3; i++) practice(g, trick)
  assert.equal(showOff(g.cat!, 0), undefined)
  care(g, "food")
  assert.equal(showOff(g.cat!, 0), "five")
  assert.equal(showOff(g.cat!, 1), undefined)
  assert.equal(showOff(g.cat!, 5), "turn")
  assert.equal(showOff(g.cat!, 10), "five")
  for (const changes of [{ asleep: true }, { signed: false }, { missed: 2 }, { deadline: 4 }]) {
    const s = structuredClone(g)
    Object.assign(s.cat!, changes)
    const before = structuredClone(s)
    assert.equal(practice(s, "down"), undefined)
    selectTrick(s.cat!, "pretend")
    assert.equal(showOff(s.cat!, 0), undefined)
    assert.deepEqual(s, before)
    assert.ok(!reload(s, ["play", "training"]).history.includes("training"))
  }
})

test("Tập xoay và giả ngủ làm bé tinh nghịch, đập tay và nằm xuống khiến bé quấn người hơn", () => {
  const g = home()
  practice(g, "turn")
  practice(g, "pretend")
  assert.equal(personality(g.cat!), "playful")
  practice(g, "five")
  practice(g, "down")
  assert.equal(personality(g.cat!), "close")
})

test("Câu chuyện tính theo ngày ở nhà, không giành thư, tiếp tục sau mưa và chỉ ghi kỷ niệm một lần", () => {
  const g = home()
  g.cat!.arrival = g.day = 8
  assert.deepEqual(reload(g, ["rainPaw"]).history, [])
  practice(g, "five")
  assert.equal(rainyInvitation(g), false)
  startRain(g)
  assert.equal(g.cat!.lessons?.rain, undefined)
  g.day = 10
  assert.ok(rainyInvitation(g))
  startRain(g)
  nextRain(g)
  const { g: s, history } = reload(g, ["play", "training", "rainPaw"])
  assert.deepEqual(history, ["play", "training", "rainPaw"])
  const c = s.cat!
  assert.equal(c.lessons?.rain, 2)
  advance(s, 1)
  assert.ok(rainyInvitation(s))
  startRain(s)
  assert.equal(c.lessons?.rain, 2)
  const event = c.eventDone
  nextRain(s)
  assert.equal(c.lessons?.keepsake, 4)
  assert.equal(levelOf(c, "five"), 3)
  assert.equal(rainyInvitation(s), false)
  assert.equal(c.eventDone, event)
  const before = structuredClone(s)
  startRain(s)
  nextRain(s)
  nextRain(s)
  nextRain(s)
  assert.deepEqual(s, before)
})

test("Thành thạo trước ngày mưa vẫn có bất ngờ, bé đang dỗi không nhận kỷ niệm", () => {
  const g = home()
  g.day = 3
  assert.equal(rainyInvitation(g), false)
  for (let i = 0; i < 3; i++) practice(g, "five")
  startRain(g)
  nextRain(g)
  const n = g.cat!.log.length
  g.cat!.missed = 2
  nextRain(g)
  assert.equal(g.cat!.log.length, n)
  assert.equal(g.cat!.lessons?.keepsake, undefined)
  g.cat!.missed = 0
  nextRain(g)
  assert.equal(g.cat!.log.length, n + 1)
  assert.equal(g.cat!.lessons?.keepsake, 3)
})

test("Nhận vòng tròn hai chiều, vuốt xuống và giữ tay, không tính cú quẹt ngang", () => {
  const arc: [number, number][] = [
    [60, 64],
    [112, 15],
    [164, 64],
    [112, 110],
    [60, 64],
  ]
  assert.ok(cueMatches("turn", arc, 1200))
  assert.ok(cueMatches("turn", arc.reverse(), 1200))
  assert.ok(
    !cueMatches(
      "turn",
      [
        [60, 64],
        [164, 64],
      ],
      800,
    ),
  )
  assert.ok(
    !cueMatches(
      "down",
      [
        [60, 64],
        [164, 90],
      ],
      500,
    ),
  )
  assert.ok(
    cueMatches(
      "down",
      [
        [110, 28],
        [114, 95],
      ],
      300,
    ),
  )
  assert.ok(!cueMatches("pretend", [[112, 64]], 550))
  assert.ok(cueMatches("pretend", [[112, 64]], 600))
  assert.ok(cueMatches("five", [[95, 64]], 45))
})
