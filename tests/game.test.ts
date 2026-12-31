import { test } from "node:test"
import assert from "node:assert/strict"
import {
  interview,
  newGame,
  adopt,
  origins,
  age,
  sync,
  advance,
  care,
  catPose,
  needs,
  complete,
  finishShift,
  payVet,
  revive,
  revivedCost,
  hire,
  level,
  rehome,
  healthPrice,
  type Game,
} from "../src/game.ts"

function home(id = 0) {
  const g = newGame()
  adopt(g, id, "Bơ")
  return g
}
function daily(g: Game) {
  for (const task of ["health", "food", "water", "litter", "play"] as const) care(g, task)
}

test("Từ lúc còn nấp trong thùng đến khi được chăm đủ và sang ngày mới", () => {
  const g = home()
  assert.equal(catPose(g), "shy")
  assert.equal(catPose(g, true), "happy")
  care(g, "water")
  assert.equal(catPose(g), "shy")
  care(g, "food")
  assert.equal(catPose(g), "normal")
  care(g, "play")
  assert.equal(catPose(g), "happy")
  daily(g)
  assert.equal(catPose(g), "content")
  assert.equal(catPose(JSON.parse(JSON.stringify(g))), "content")
  g.cat!.asleep = true
  assert.equal(catPose(g, true), "sleeping")
  advance(g, 1)
  assert.equal(catPose(g), "hungry")
})

test("Bé dỗi cần được dỗ, bé ốm cần khám trước khi vui chơi", () => {
  const g = home(1)
  advance(g, 2)
  assert.equal(catPose(g, true), "sulking")
  care(g, "treat")
  assert.equal(catPose(g), "hungry")
  advance(g, 3)
  assert.equal(catPose(g, true), "sick")
  care(g, "food")
  assert.equal(catPose(g), "sick")
  care(g, "health")
  assert.equal(catPose(g), "hungry")
  care(g, "food")
  assert.equal(catPose(g), "thirsty")
  care(g, "water")
  assert.equal(catPose(g), "normal")
})

test("Ngày đầu về nhà tính từ khi đón bé, kể cả sau bốn ngày đặt chỗ", () => {
  const g = home(2)
  assert.equal(catPose(g), "normal")
  advance(g, 4)
  g.cat!.signed = true
  assert.equal(catPose(g), "shy")
  care(g, "play")
  assert.equal(catPose(g), "hungry")
})

test("Tổng chi phí đón mỗi bé là 600 xu, đặt chỗ nhận bé ngày 5", () => {
  for (const [i, origin] of origins.entries()) {
    const g = home(i)
    assert.equal(
      origin.costs.reduce((sum, [, price]) => sum + price, 0),
      600,
    )
    assert.equal(600 - g.coins + g.cat!.vetDue, 600)
    assert.equal(g.cat!.signed, i !== 2)
    if (i === 2) {
      advance(g, 4)
      assert.equal(age(g), 1)
      assert.equal(g.cat!.missed, 0)
    }
  }
})
test("Bác sĩ cho khám trước khi không còn xu", () => {
  const g = newGame()
  g.coins = 0
  adopt(g, 0, "Mít")
  advance(g, 3)
  assert.equal(healthPrice(g), 100)
  care(g, "food")
  assert.deepEqual(g.cat!.tasks, [])
  care(g, "health")
  assert.equal(g.cat!.vetDue, 700)
  assert.equal(g.cat!.missed, 0)
  finishShift(g, 0)
  payVet(g, 50)
  assert.equal(g.coins, 0)
  assert.equal(g.cat!.vetDue, 660)
})
test("Chăm đủ nhận dấu đúng một lần, không mua được gắn bó bằng pate", () => {
  const g = home()
  care(g, "treat")
  assert.equal(g.cat!.bond, 0)
  daily(g)
  daily(g)
  care(g, "brush")
  assert.equal(g.coins, 520 - 25 - 30 + 20)
  assert.deepEqual(needs(g), [100, 100, 100, 100])
  assert.equal(g.cat!.bond, 1)
  assert.equal(g.cat!.stamps, 1)
  assert.equal(complete(g.cat!), true)
})
test("Bỏ lỡ ngày không xóa thẻ, sau hai ngày cần dỗ bé", () => {
  const g = home()
  daily(g)
  advance(g, 3)
  assert.equal(g.cat!.missed, 2)
  daily(g)
  assert.equal(complete(g.cat!), false)
  care(g, "treat")
  assert.equal(complete(g.cat!), true)
  assert.equal(g.cat!.stamps, 2)
  assert.equal(g.cat!.items.pate, 1)
})
test("Điểm danh, quà và báo cáo nhiều tháng", () => {
  const g = home()
  g.coins = 6000
  for (let day = 1; day <= 100; day++) {
    if (day > 1) advance(g, 1)
    assert.equal(healthPrice(g), day % 30 === 0 ? 80 : 0)
    daily(g)
    if (day === 7) assert.equal(g.coins, 6000 - 7 * 30 + 90)
    if (day === 28) assert.equal(new Set(g.cat!.gifts).size, 4)
    if (day === 30) assert.equal(level(g.cat!), 3)
  }
  assert.equal(level(g.cat!), 4)
  assert.deepEqual(
    g.cat!.reports.map((r) => r.days),
    [90, 60, 30],
  )
  assert.deepEqual(g.cat!.reports[2], { days: 30, litter: 30, paid: 80, unfed: 0 })
})
test("Giới hạn ca làm và sự kiện đua đêm", () => {
  const g = home()
  for (let i = 0; i < 4; i++) finishShift(g, 0)
  assert.equal(g.coins, 640)
  advance(g, 2)
  for (let i = 0; i < 3; i++) finishShift(g, 3)
  assert.equal(g.shifts, 2)
  assert.equal(g.coins, 730)
  advance(g, 1)
  assert.equal(g.limit, 3)
  assert.equal(g.shifts, 0)
})
test("Người trông bảo vệ đúng 14 ngày bắt đầu từ ngày mai", () => {
  const g = home()
  g.coins = 1200
  hire(g, 15)
  assert.equal(g.coins, 1200)
  hire(g, 14)
  hire(g, 14)
  assert.equal(g.coins, 640)
  daily(g)
  advance(g, 15)
  assert.equal(g.cat!.lives, 9)
  assert.equal(g.cat!.missed, 0)
  assert.equal(g.cat!.stamps, 1)
  assert.equal(g.cat!.unfed, 0)
  advance(g, 1)
  assert.equal(g.cat!.missed, 1)
})
test("Không trừ mạng trước ngày thứ 7", () => {
  for (let i = 1; i < 7; i++) {
    const g = home()
    advance(g, i)
    assert.equal(g.cat!.lives, 9)
    assert.equal(healthPrice(g), i < 3 ? 0 : i < 5 ? 100 : 250)
  }
})
test("Vắng một tháng, bác sĩ chờ từ lúc quay lại. Đồng hồ lùi không đổi mốc.", () => {
  const g = home(),
    date = g.date
  sync(g, date + 30)
  assert.equal(g.cat!.deadline, g.day + 7)
  assert.equal(g.cat!.lives, 8)
  sync(g, date + 29)
  sync(g, date + 30)
  assert.equal(g.day, 31)
  advance(g, 6)
  assert.ok(g.cat)
  advance(g, 1)
  assert.equal(g.cat, null)
  assert.equal(g.album[0].reason, "farewell")
})
test("Tám lần hồi sinh tăng giá, lần thứ chín chia tay", () => {
  for (const kids of [false, true]) {
    const g = home()
    g.kids = kids
    g.cat!.bond = 50
    for (let i = 0; i < 8; i++) {
      advance(g, 7)
      const cost = 500 + i * 250
      assert.equal(revivedCost(g.cat!), cost)
      g.coins = cost - 1
      revive(g)
      assert.ok(g.cat!.deadline)
      g.coins++
      revive(g)
      assert.equal(g.coins, 0)
      assert.equal(g.cat!.deadline, 0)
      if (!i) assert.equal(level(g.cat!), 2)
    }
    advance(g, 7)
    assert.equal(g.cat, null)
    assert.equal(g.album[0].reason, kids ? "shelter" : "farewell")
  }
})
test("Nhà mới đủ điểm, 3 cuộc phỏng vấn và chờ 7 ngày", () => {
  const g = home()
  g.cat!.bond = 35
  rehome(g, 2)
  assert.ok(g.cat)
  interview(g)
  interview(g)
  assert.equal(g.cat!.interviews.length, 1)
  advance(g, 1)
  interview(g)
  advance(g, 1)
  interview(g)
  rehome(g, 0)
  assert.ok(g.cat)
  rehome(g, 1)
  assert.equal(g.album[0].owner, "Anh Duy")
  advance(g, 6)
  adopt(g, 0, "Bắp")
  assert.equal(g.cat, null)
  advance(g, 1)
  adopt(g, 0, "Bắp")
  assert.ok(g.cat)
})
test("Không thu hai lần tiền hạt và cát vào ngày có người trông", () => {
  const g = home()
  daily(g)
  hire(g, 1)
  advance(g, 1)
  const balance = g.coins
  daily(g)
  assert.equal(g.coins, balance)
  assert.equal(g.cat!.stamps, 2)
})
test("Chỉ chải lông mà quên cho ăn không xóa số ngày bỏ bê", () => {
  const g = home()
  advance(g, 1)
  care(g, "brush")
  advance(g, 1)
  assert.equal(g.cat!.missed, 2)
  assert.equal(g.cat!.unfed, 2)
})
