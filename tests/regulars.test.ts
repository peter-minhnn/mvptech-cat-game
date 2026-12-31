import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, jobs, leave, newGame, type Game } from "../src/game.ts"
import { chooseShift, collectPay, goal, scoreShift, startShift } from "../src/shift.ts"
import { nextGuest, orderNames, patrons, readLetter, showGift, stamps } from "../src/regulars.ts"
import { restore, saveGame, storageKey, switchTrial, trialKey } from "../src/save.ts"

function family() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  return g
}

function end(g: Game, job: number) {
  chooseShift(g, job)
  const s = g.shift!
  startShift(s)
  for (let i = 0; i < goal; i++) scoreShift(s, true, 20000 - i, i)
  assert.equal(collectPay(g), true)
}

test("Sáu dấu riêng theo bé, không thưởng lại khi xem thư hay đổi kỷ vật", () => {
  const g = family()
  const c = g.cat!
  assert.equal(patrons.length, jobs.length)
  assert.equal(showGift(g, 5), false)
  let coins = g.coins
  for (let i = 0; i < jobs.length; i++) {
    if (g.limit === g.shifts) advance(g, 1)
    assert.ok(orderNames[patrons[i].order])
    end(g, i)
    coins += jobs[i][1]
    assert.equal(collectPay(g), false)
    assert.equal(readLetter(g, i), true)
    assert.equal(readLetter(g, i), false)
    assert.equal(showGift(g, i), true)
    assert.equal(showGift(g, i), false)
    assert.equal(restore(JSON.stringify(g)).g.cat!.regulars?.display, i)
    assert.equal(g.coins, coins)
  }
  assert.deepEqual(stamps(c), [0, 1, 2, 3, 4, 5])
  assert.equal(showGift(g), true)
  assert.equal(c.items.ball, 1)
  assert.equal(c.stamps, 0)
  chooseShift(g, 0)
  assert.equal(g.shift, undefined)
  leave(g, "home", "Chị Linh")
  advance(g, 7)
  adopt(g, 0, "Nếp")
  assert.deepEqual(stamps(g.cat!), [])
  assert.equal(stamps(g.album[0].cat).length, 6)
})

test("Tép đợi món quen qua lần sai, tạm nghỉ, hết giờ và chỉ viết tiếp khi nhận lương", () => {
  let g = family()
  end(g, 5)
  end(g, 5)
  assert.deepEqual(stamps(g.cat!), [5])
  assert.equal(nextGuest(g), 5)
  readLetter(g, 5)
  showGift(g, 5)
  chooseShift(g, 0)
  let s = g.shift!
  startShift(s)
  scoreShift(s, false, 20000, 0)
  g = restore(JSON.stringify(g)).g
  s = g.shift!
  assert.equal(s.guest, 5)
  assert.equal(s.seed, 1)
  scoreShift(s, true, 19000, 0)
  assert.ok(s.served)
  s.remaining = 0
  assert.equal(collectPay(g), false)
  assert.deepEqual(g.cat!.regulars, { visits: [{ job: 5, day: 1, read: true }], display: 5 })
  startShift(s)
  assert.equal(s.seed, 1)
  assert.equal(s.served, undefined)
  for (let i = 0; i < 5; i++) scoreShift(s, true, 14000 - i, 2)
  g = restore(JSON.stringify(g)).g
  assert.deepEqual(g.cat!.regulars?.visits[0], { job: 5, day: 1, read: true })
  assert.equal(collectPay(g), true)
  assert.deepEqual(g.cat!.regulars, {
    visits: [
      { job: 5, day: 1, reunion: 1 },
      { job: 0, day: 1 },
    ],
    display: 5,
  })
  assert.equal(nextGuest(g), 0)
  assert.equal(g.shifts, 3)
  assert.equal(g.cat!.items.ball, 2)
})

test("Dấu cũ lấy từ lần nhận lương đầu, bỏ qua dòng gần giống và không cộng lại tiền", () => {
  const g = family()
  g.day = 12
  g.cat!.log = [
    { day: 9, text: "Quán cà phê mèo • +40 xu." },
    { day: 7, text: "Phụ trạm cứu hộ • +25 xu và một quả bóng len của trạm." },
    { day: 6, text: "Giao pate • +35 xu?" },
    { day: 3, text: "Quán cà phê mèo • +40 xu." },
  ]
  const { g: after, history } = restore(JSON.stringify({ ...g, panels: ["book", "regulars"] }))
  assert.deepEqual(history, ["book", "regulars"])
  assert.deepEqual(after.cat!.regulars?.visits, [
    { job: 0, day: 3 },
    { job: 5, day: 7 },
  ])
  assert.equal(nextGuest(after), 5)
  assert.equal(after.cat!.items.ball, 0)
  assert.equal(after.shifts, 0)
  assert.equal(after.coins, g.coins)
  assert.deepEqual(restore(JSON.stringify(after)).g, after)
})

test("Bỏ dấu lỗi, khách giả, ngày sai và đồ chưa có mà không mất ca hợp lệ", () => {
  const g = family()
  chooseShift(g, 0)
  const dirty = {
    ...g,
    shift: { ...g.shift, guest: 77, served: true },
    cat: {
      ...g.cat,
      regulars: {
        visits: [
          null,
          { job: 12, day: 1 },
          { job: 1, day: 4 },
          { job: 0, day: 1, reunion: 7 },
          { job: 0, day: 1 },
        ],
        display: 4,
      },
    },
  }
  const clean = restore(JSON.stringify(dirty)).g
  assert.deepEqual(clean.cat!.regulars, { visits: [{ job: 0, day: 1 }] })
  assert.deepEqual(clean.shift, g.shift)
})

test("Bản thử đổi đồ độc lập, bản chính giữ thư chưa đọc", () => {
  const g = family()
  end(g, 5)
  const data = new Map<string, string>()
  const store: Storage = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
    get length() {
      return data.size
    },
    clear: () => data.clear(),
    key: (n) => Array.from(data.keys())[n] ?? null,
  }
  assert.ok(saveGame(g, ["book"], store))
  const copy = switchTrial(g, g.date, store)!
  readLetter(copy, 5)
  showGift(copy, 5)
  saveGame(copy, ["book", "regulars"], store)
  assert.equal(restore(data.get(trialKey)!, g.date, true).g.cat!.regulars?.display, 5)
  assert.deepEqual(restore(data.get(storageKey)!).g.cat!.regulars, { visits: [{ job: 5, day: 1 }] })
})
