import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, newGame } from "../src/game.ts"
import {
  bubbleCount,
  bubbleLayout,
  bubbleSlot,
  connected,
  endTrace,
  extendTrace,
  startTrace,
} from "../src/bubbles.ts"
import {
  boxTiming,
  boxes,
  checkpoint,
  connectBubbles,
  duration,
  newMatch,
  tick,
  type Match,
} from "../src/play.ts"
import { playLayout } from "../src/playLayout.ts"
import { restore } from "../src/save.ts"

const rooms = [112, 125, 152, 203, 336, 443, 594].map((w) => playLayout(w))

test("Bốn góc có 24 thứ tự khác nhau và vùng chạm tách biệt trên cả hai hướng màn hình", () => {
  const orders = new Set<string>()
  for (let seed = 0; seed < 24; seed++) {
    const m = { ...newMatch("bubbles", seed), round: 4 }
    const slots = [0, 1, 2, 3].map((i) => bubbleSlot(m, i))
    orders.add(slots.join(""))
    assert.deepEqual(slots.slice().sort(), [0, 1, 2, 3])
    for (const room of rooms) {
      const l = bubbleLayout(room)
      for (let i = 0; i < 4; i++) {
        const [x, y] = l.at(m, i)
        assert.ok(
          x >= l.radius && x <= room.w - l.radius && y - l.radius > 65 && y + l.radius < 190,
        )
        assert.equal(l.slot(x, y), slots[i])
        for (let j = 0; j < i; j++) {
          const [a, b] = l.at(m, j)
          assert.ok(Math.hypot(a - x, b - y) > l.hit * 2)
        }
      }
    }
  }
  assert.equal(orders.size, 24)
})

test("Vuốt qua cả quả bóng giữa hai mẫu ngón tay, nhận đúng thứ tự rồi mới ghi điểm khi thả", () => {
  const l = bubbleLayout(rooms[2])
  const m: Match = { ...newMatch("bubbles", 0), round: 4 }
  const a = l.at(m, 0),
    b = l.at(m, 1)
  const trace = startTrace(m, l, a)!
  extendTrace(m, l, trace, [b[0] + l.hit + 1, b[1]])
  assert.equal(trace.count, 2)
  extendTrace(m, l, trace, l.at(m, 2))
  assert.equal(trace.count, 3)
  const count = endTrace(m, l, trace, l.at(m, 3))!
  assert.equal(connected(m), 0)
  assert.equal(m.score, 0)
  assert.equal(connectBubbles(m, count), true)
  assert.equal(connectBubbles(m, count), false)
  assert.equal(m.score, 1)
  assert.equal(m.phase, "reveal")
  assert.equal(startTrace(m, l, a), undefined)
  tick(m, 520)
  assert.equal(connected(m), 0)
  assert.equal(m.phase, "ready")
})

test("Thả hụt, vuốt ngược và hủy chỉ bỏ phần đang kéo", () => {
  const l = bubbleLayout(rooms[4])
  const m: Match = { ...newMatch("bubbles", 4), round: 2 }
  assert.equal(startTrace(m, l, l.at(m, 2)), undefined)
  connectBubbles(m, 1)
  const before = structuredClone(m)
  const resume = startTrace(m, l, l.at(m, 0))!
  assert.equal(resume.count, 1)
  assert.equal(endTrace(m, l, resume, l.at(m, 1)), 2)
  const trace = startTrace(m, l, l.at(m, 1))!
  assert.equal(endTrace(m, l, trace, [0, 0]), undefined)
  trace.cancelled = 0
  assert.equal(endTrace(m, l, trace, l.at(m, 2)), undefined)
  for (const count of [NaN, 0, 1, 1.5, 4]) assert.equal(connectBubbles(m, count), false)
  assert.deepEqual(m, before)
  assert.equal(connectBubbles(newMatch("ball"), 2), false)
  tick(m, duration)
  assert.equal(connectBubbles(m, 3), false)
})

test("Chạm từng số, xoay và tải lại sau từng số giữ đúng mục tiêu, lưu một kỷ lục và một kỷ niệm", () => {
  let g = newGame()
  adopt(g, 0, "Mít")
  for (let game = 0; game < 2; game++) {
    const m: Match = newMatch("bubbles", game)
    g.cat!.match = { ...m }
    for (const size of [2, 2, 3, 3, 4]) {
      assert.equal(bubbleCount(m), size)
      for (let n = 0; n < size; n++) {
        const l = bubbleLayout(rooms[n * 2])
        tick(m, 125)
        const p = l.at(m, n)
        const trace = startTrace(m, l, p)!
        assert.equal(connectBubbles(m, endTrace(m, l, trace, p)!), true)
        checkpoint(g, m)
        g = restore(JSON.stringify({ ...g, panels: ["games"] }), g.date).g
        assert.deepEqual(g.cat!.match, m)
        assert.equal(connected(g.cat!.match!), (n + 1) % size)
      }
      tick(m, 540)
    }
    assert.equal(m.score, 5)
    assert.equal(m.bestStreak, 5)
    tick(m, duration)
    checkpoint(g, m)
    checkpoint(g, m)
    assert.equal(g.cat!.match!.record, game === 0)
    assert.ok(g.cat!.tasks.includes("play"))
    assert.equal(g.cat!.log.filter((e) => e.text.includes("bong bóng thứ tư")).length, 1)
  }
  advance(g, 1)
  assert.equal(g.cat!.match, undefined)
  assert.equal(g.cat!.records?.bubbles, 5)
})

test("Tín hiệu ghi nhớ, trộn và chọn hộp khớp với vị trí vẽ ở các mốc", () => {
  for (const still of [true, false])
    for (const score of [0, 2, 4]) {
      const m = newMatch("boxes", 44)
      m.score = score
      for (const t of [0, 779, 780, 1499, 1500, 2419, 2420, 2439, 2440, 2469, 2470]) {
        m.elapsed = t
        const clock = boxTiming(m, still)
        const row = boxes(m, still)
        assert.equal(clock.peek, t < 780)
        assert.equal(
          clock.ready,
          t >= (still ? 1500 : score === 0 ? 2420 : score === 2 ? 2440 : 2470),
        )
        assert.equal(row.ready, clock.ready)
        assert.equal(row.peek, clock.peek)
      }
    }
})
