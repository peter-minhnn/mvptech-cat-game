import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, newGame } from "../src/game.ts"
import {
  aim,
  available,
  boxes,
  checkpoint,
  duration,
  firefly,
  hideAt,
  inProgress,
  launchX,
  newMatch,
  offerGame,
  receiver,
  tick,
} from "../src/play.ts"
import { nextTrip, sky } from "../src/room.ts"
import { restore } from "../src/save.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Mít")
  return g
}

test("Cần câu chỉ ghi điểm khi bé nhảy đủ xa, kéo đổi hướng trước khi vồ", () => {
  const m = newMatch("wand", 1)
  aim(m, [70, 66], false)
  tick(m, 800)
  assert.equal(m.score, 0)
  aim(m, [112, 66], false)
  tick(m, 60)
  aim(m, [193, 55], false)
  tick(m, 800)
  assert.equal(m.cat, 193)
  assert.equal(m.score, 1)
  aim(m, [30, 43], false)
  tick(m, 800)
  assert.equal(m.phase, "ready")
  assert.equal(m.score, 1)
  aim(m, [30, 50], false)
  tick(m, 900)
  assert.equal(m.score, 2)
})

test("Trốn tìm có năm chỗ, chạm nhầm không được điểm, không ghi hai lần khi chạm nhanh", () => {
  const spots = new Set<string>()
  const m = newMatch("hide", 6)
  for (let i = 0; i < 50; i++) {
    const target = hideAt(m)
    spots.add(String(target))
    aim(m, target, false)
    aim(m, target, false)
    tick(m, 550)
  }
  assert.equal(spots.size, 5)
  assert.equal(m.score, Math.ceil(duration / 550))
  const wrong = newMatch("hide", 7)
  aim(wrong, hideAt(wrong)[0] > 80 ? [40, 49] : [199, 50], false)
  assert.equal(wrong.score, 0)
})

test("Bóng trúng theo đường vuốt, nảy về trước lượt mới và có thể chuyền bằng chạm", () => {
  const m = newMatch("ball", 14)
  const a = receiver(m)
  const x = launchX([120, 124], [a, 56])
  assert.equal(x, a)
  aim(m, [x, 56], false)
  tick(m, 450)
  assert.equal(m.score, 0)
  tick(m, 30)
  assert.equal(m.score, 1)
  tick(m, 550)
  assert.notEqual(receiver(m), a)
  aim(m, [a, 56], false)
  tick(m, 1000)
  assert.equal(m.score, 1)
  tick(m, 600)
  aim(m, [receiver(m), 44], false)
  tick(m, 500)
  assert.equal(m.score, 2)
})

test("Ba hộp trộn 3, 4 rồi 5 lần, không đảo lại ngay, vị trí đáp án không phụ thuộc làn", () => {
  for (const [score, count, ms] of [
    [0, 3, 500],
    [2, 4, 380],
    [4, 5, 310],
  ]) {
    const ends = [new Set<number>(), new Set<number>(), new Set<number>()]
    for (let seed = 0; seed < 120; seed++) {
      const m = { ...newMatch("boxes", seed), score }
      let last = -1
      for (let i = 0; i < count; i++) {
        m.elapsed = 920 + i * ms + Math.floor(ms / 2)
        const row = boxes(m, false)
        assert.equal(row.swaps, count)
        assert.equal(row.ready || row.peek, false)
        assert.equal(row.lift.filter((v) => v > 0).length, 1)
        assert.equal(row.lift.filter((v) => v < 0).length, 1)
        const fixed = row.positions[row.lift.indexOf(0)]
        assert.notEqual(fixed, last)
        last = fixed
      }
      m.elapsed = 920 + count * ms
      const row = boxes(m, false)
      assert.ok(row.ready)
      ends[row.initial].add(row.positions[row.initial])
      aim(m, [row.positions[(row.initial + 1) % 3], 90], false)
      aim(m, [row.positions[row.initial], 90], false)
      assert.equal(m.score, score)
    }
    assert.deepEqual(
      ends.map((s) => s.size),
      [3, 3, 3],
    )
  }
})

test("Hộp trộn xong mới được đoán. Vị trí lúc mở giống lúc chọn, kể cả lượt thứ ba", () => {
  for (const still of [true, false]) {
    const m = newMatch("boxes", 111)
    for (let i = 0; i < 5; i++) {
      const start = boxes(m, still)
      assert.equal(start.peek, true)
      aim(m, [120, 90], still)
      assert.equal(m.phase, "ready")
      tick(m, 2500)
      const end = boxes(m, still)
      assert.equal(end.ready, true)
      assert.deepEqual(
        [...end.positions].sort((a, b) => a - b),
        [44, 120, 196],
      )
      if (still) assert.deepEqual(end.positions, start.positions)
      aim(m, [end.positions[end.initial], 90], still)
      assert.deepEqual(boxes(m, still).positions, end.positions)
      assert.equal(m.score, i + 1)
      tick(m, 550)
    }
  }
})

test("Đom đóm xuất hiện từ 19 giờ đến trước 6 giờ, đứng yên khi giảm chuyển động", () => {
  assert.deepEqual(
    [5, 6, 18, 19, 23].map((h) => available("lights", h)),
    [true, false, false, true, true],
  )
  const m = newMatch("lights", 72)
  const a = firefly(m, true),
    b = firefly(m, false)
  tick(m, 360)
  assert.deepEqual(firefly(m, true), a)
  assert.notDeepEqual(firefly(m, false), b)
  aim(m, [0, 0], false)
  assert.equal(m.phase, "ready")
  aim(m, firefly(m, false), false)
  tick(m, 350)
  assert.equal(m.score, 1)
})

test("Tải lại giữa đường bóng giữ nguyên lượt. Đổi ngày xóa lượt dở, giữ kỷ lục", () => {
  const g = home()
  const c = g.cat!
  offerGame(c, "ball")
  const m = { ...c.match! }
  aim(m, [receiver(m), 0], false)
  tick(m, 300)
  checkpoint(g, m)
  assert.equal(inProgress(c), true)
  offerGame(c, "wand")
  assert.deepEqual(c.match, m)
  const raw = JSON.stringify({ ...g, panels: ["play", "games"] })
  const { g: saved, history } = restore(raw, g.date)
  assert.deepEqual(history, ["play", "games"])
  assert.deepEqual(saved.cat?.match, m)
  const resumed = { ...saved.cat!.match! }
  tick(resumed, 200)
  tick(resumed, duration)
  checkpoint(saved, resumed)
  assert.equal(saved.cat?.records?.ball, 1)
  assert.deepEqual(restore(raw, g.date + 1).history, [])
  advance(saved, 1)
  assert.equal(saved.cat?.match, undefined)
  assert.equal(saved.cat?.records?.ball, 1)
})

test("Chơi lại chỉ tăng kỷ lục. Hoàn tất việc cuối ngày 30 vẫn nhận đúng một dấu chân và báo cáo", () => {
  const g = home(),
    c = g.cat!
  g.day = 30
  for (const task of ["food", "water", "litter", "health"] as const) care(g, task)
  const coins = g.coins
  for (const points of [0, 1, 2, 1]) {
    c.match = newMatch("wand", points)
    const done = { ...c.match, elapsed: duration, score: points }
    checkpoint(g, done)
    checkpoint(g, done)
    if (!points) assert.ok(!c.tasks.includes("play"))
    if (points === 1 && c.records?.wand === 1) assert.ok(c.match.report)
  }
  assert.equal(c.stamps, 1)
  assert.equal(c.bond, 1)
  assert.equal(g.coins, coins + 20)
  assert.equal(c.reports.length, 1)
  assert.equal(c.records?.wand, 2)
  assert.equal(c.match?.record, false)
})

test("Không nhận điểm từ lượt cũ, khi đang dỗi, ốm, ngủ hoặc chưa ký", () => {
  const g = home(),
    c = g.cat!
  c.match = newMatch("ball", 1)
  checkpoint(g, { ...c.match, score: 1, elapsed: duration, seed: 2 })
  for (const blocked of [
    { missed: 2 },
    { missed: 3 },
    { asleep: true },
    { deadline: 9 },
    { signed: false },
  ]) {
    Object.assign(c, { asleep: false, missed: 0, deadline: 0, signed: true }, blocked)
    checkpoint(g, { ...c.match, score: 1, elapsed: duration })
    assert.equal(c.records, undefined)
    assert.deepEqual(restore(JSON.stringify({ ...g, panels: ["games"] }), g.date).history, [])
  }
})

test("Lời rủ chơi xen kẽ đường đi trong phòng và khác nhau theo tính cách", () => {
  const g = home(),
    c = g.cat!
  assert.equal(nextTrip(c, sky(1, 11), 0), "paw")
  care(g, "food")
  for (const trait of ["close", "playful", "foodie", "timid"] as const) {
    c.habits = [trait, trait, trait]
    assert.equal(
      nextTrip(c, sky(1, 11), 1),
      { close: "paw", playful: "wand", foodie: "knock", timid: "paw" }[trait],
    )
    assert.deepEqual([1, 3, 5].map((i) => nextTrip(c, sky(2, 10), i)).sort(), ["knock", "paw", "wand"])
    assert.equal(nextTrip(c, sky(6, 12), 0), "hide")
    assert.equal(nextTrip(c, sky(1, 20), 2), "dash")
  }
})
