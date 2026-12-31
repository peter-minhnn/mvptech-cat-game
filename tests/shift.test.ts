import { test } from "node:test"
import assert from "node:assert/strict"
import {
  adopt,
  advance,
  care,
  hire,
  jobs,
  newGame,
  payVet,
  remainingCare,
  vetPayments,
} from "../src/game.ts"
import { collectPay, scoreShift, shiftMs, laneAt, nextSeed, streak } from "../src/shift.ts"
import { restore } from "../src/save.ts"

const shift = (job: number) => ({ job, started: true, seed: 0, round: 0, score: 0, remaining: shiftMs })

test("Không lặp đơn vừa làm, hai mép đường thuộc làn ngoài và kéo ra ngoài không chọn làn", () => {
  for (let seed = 0; seed < 12; seed++) {
    const options = new Set<number>()
    for (let i = 0; i < 8; i++) {
      const next = nextSeed(seed, i / 8)
      assert.ok(next >= 0 && next < 12)
      assert.notEqual(next % 3, seed % 3)
      options.add(next)
    }
    assert.equal(options.size, 8)
  }
  assert.deepEqual(
    [-1, 0, 99, 100, 199, 200, 300, 301].map((x) => laneAt(x, 300)),
    [undefined, 0, 0, 1, 1, 2, 2, undefined],
  )
})

test("Giữ chuỗi tốt nhất qua lần sai và tải lại ca cũ, lương giữ nguyên", () => {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.shift = shift(5)
  assert.deepEqual(streak(g.shift), { current: 0, best: 0 })
  for (let i = 0; i < 3; i++) scoreShift(g.shift, true, 25000 - i, 2 + i)
  scoreShift(g.shift, false, 22000, 9)
  const s = restore(JSON.stringify({ ...g, panels: ["work"] })).g
  assert.deepEqual(streak(s.shift!), { current: 0, best: 3 })
  const coins = s.coins
  for (let i = 0; i < 3; i++) scoreShift(s.shift!, true, 20000 - i, 2 + i)
  assert.deepEqual(streak(s.shift!), { current: 3, best: 3 })
  assert.ok(collectPay(s))
  assert.equal(s.coins, coins + jobs[5][1])
  assert.equal(collectPay(s), false)
})

test("Đủ 5 điểm ở cả sáu việc thì nhận xu ngay, tải lại không nhận hai lần", () => {
  for (const [job, [, pay]] of jobs.entries()) {
    const g = newGame()
    adopt(g, 0, "Mít")
    const balance = g.coins
    g.shift = shift(job)
    for (let i = 0; i < 4; i++) scoreShift(g.shift, true, 29000 - i * 1000, i)
    assert.equal(collectPay(g), false)
    scoreShift(g.shift, true, 25000, 5)
    assert.equal(g.shift.remaining, 0)
    scoreShift(g.shift, false, 24990, 7)
    const saved = restore(JSON.stringify({ ...g, panels: ["work"] })).g
    assert.equal(saved.shift!.score, 5)
    assert.ok(collectPay(saved))
    assert.equal(collectPay(saved), false)
    assert.equal(saved.coins, balance + pay)
    assert.equal(saved.shifts, 1)
    assert.equal(saved.cat!.items.ball, job === 5 ? 1 : 0)
    assert.equal(saved.shift, undefined)
  }
})

test("Hết giờ khi chưa đạt thì không trả xu hoặc trừ ca, có thể thử lại", () => {
  const g = newGame()
  g.shift = shift(1)
  scoreShift(g.shift, false, 15000, 2)
  assert.equal(g.shift.score, 0)
  g.shift.score = 4
  scoreShift(g.shift, true, 0, 4)
  assert.equal(collectPay(g), false)
  assert.equal(g.shifts, 0)
  g.shift = shift(2)
  g.shift.score = 5
  g.shifts = g.limit
  assert.equal(collectPay(g), false)
  g.shifts--
  assert.ok(collectPay(g))
  assert.equal(g.shifts, g.limit)
})

test("Số xu trả góp chừa đúng phần còn thiếu cho ăn và cát, kể cả khi có người trông", () => {
  const g = newGame()
  adopt(g, 0, "Mít")
  assert.equal(remainingCare(g), 30)
  assert.deepEqual(vetPayments(g), [50, 490])
  payVet(g, 490)
  assert.deepEqual(vetPayments(g), [])
  care(g, "food")
  assert.equal(remainingCare(g), 10)
  care(g, "litter")
  assert.equal(remainingCare(g), 0)
  g.coins = 100
  hire(g, 1)
  advance(g, 1)
  assert.equal(remainingCare(g), 0)
  assert.deepEqual(vetPayments(g), [30])
})

test("Cả ba cách đón đều còn 110 xu sau một ngày chăm đủ, ba ca cà phê và thanh toán viện phí", () => {
  for (let i = 0; i < 3; i++) {
    const g = newGame()
    adopt(g, i, "Mít")
    if (i === 2) {
      advance(g, 4)
      g.cat!.signed = true
    }
    for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
    for (let j = 0; j < 3; j++) {
      g.shift = { ...shift(0), score: 5, remaining: 0 }
      assert.ok(collectPay(g))
    }
    assert.equal(g.coins, [630, 510, 260][i])
    payVet(g, g.cat!.vetDue)
    assert.equal(g.coins, 110)
  }
})
