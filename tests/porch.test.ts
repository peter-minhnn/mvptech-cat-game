import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, newGame, finishShift, type Game } from "../src/game.ts"
import { getHouse } from "../src/house.ts"
import { growth, keeps } from "../src/houseState.ts"
import { restore } from "../src/save.ts"
import { assist, improve, order, serve } from "../src/living.ts"
import {
  grams,
  groom,
  signs,
  helpNeighbor,
  outing,
  celebrate,
  chimes,
  chime,
  moments,
} from "../src/porch.ts"
import { catFrame } from "../src/pixels.ts"
function setup(day = 1) {
  const g = newGame()
  adopt(g, 0, "Mít")
  g.day = day
  return g
}
const home = (g: Game) => getHouse(g.cat!)
const load = (g: Game) => restore(JSON.stringify(g), g.date).g
test("Bé đổi dáng theo tuổi, mở một mắt khi đang ngủ rồi nhắm lại", () => {
  assert.deepEqual([1, 29, 30, 119, 120, 500].map(growth), [0, 0, 1, 1, 2, 2])
  assert.ok(catFrame("sleeping", 300, -1, "peek").peek)
  assert.equal(catFrame("sleeping", 1000, -1, "peek").peek, false)
  assert.ok(catFrame("content", 100, -1, "enough").enough)
  assert.equal(keeps({ toys: [0, 0, 1, 1] }), 1)
  assert.equal(keeps({ toys: [1, 1, 1, 0, 2] }), 1)
})
test("Tan ca có thể gặp cuộn giấy, giữ việc đang làm và dọn theo ngày", () => {
  const g = setup(3)
  finishShift(g, 0)
  assert.equal(home(g).mess, true)
  advance(g, 1)
  assert.equal(home(g).mess, undefined)
})
test("Cân và chăm sóc chỉ ghi một lần trong ngày, cân nặng giữ tối đa bảy lần", () => {
  let g = setup()
  const init = grams(g)
  for (let i = 1; i <= 9; i++) {
    for (let n = 0; n < 4; n++) {
      assert.ok(groom(g, n))
      assert.equal(groom(g, n), false)
      g = load(g)
    }
    assert.equal(home(g).groomed, 15)
    advance(g, 1)
    g.cat!.missed = 0
    g.cat!.unfed = 0
    assert.equal(home(g).groomed, undefined)
  }
  assert.equal(home(g).scales!.length, 7)
  assert.ok(grams(g) > init)
  g.cat!.recovering = true
  assert.match(signs(g), /Phòng khám/)
})
test("Mỗi điểm trong khu phố giữ một việc dở, gặp lại có việc khác", () => {
  let g = setup()
  for (let i = 0; i < 3; i++) {
    home(g).district = i
    assert.equal(helpNeighbor(g, i, 1), false)
    assert.ok(helpNeighbor(g, i, 0))
    assert.equal(helpNeighbor(g, i, 0), false)
  }
  g = load(g)
  for (let i = 0; i < 3; i++) {
    home(g).district = i
    assert.ok(helpNeighbor(g, i, 1))
    assert.equal(helpNeighbor(g, i, 0), false)
  }
  advance(g, 1)
  assert.equal(outing(g, 0).move?.label, "Tìm chủ")
  assert.equal(outing(g, 1).move?.label, "Ươm cây")
  assert.equal(outing(g, 2).move?.label, "Buộc nơ")
})
test("Góc chủ tiệm mở đúng mốc, khách quay lại và bé chỉ phụ một lần", () => {
  let g = setup(5)
  g.career = { shifts: 3, served: 0, opened: true }
  for (let i = 0; i < 6; i++) {
    if (i === 0) assert.equal(improve(g, 0), false)
    if (i === 1) assert.ok(improve(g, 0))
    if (i === 3) assert.ok(improve(g, 1))
    const o = order(g),
      balance = g.coins
    assert.equal(o.visits > 0, i >= 4)
    if (i < 3) assert.equal(assist(g, 0), false)
    if (i >= 3) {
      assert.ok(assist(g, 0))
      g = load(g)
      assert.equal(assist(g, 1), false)
    }
    for (let n = order(g).step; n < 3; n++) assert.ok(serve(g, n, o.picks[n]))
    assert.equal(g.coins, balance + o.pay)
    assert.equal(g.shifts, 1)
    assert.equal(assist(g, 3), false)
    advance(g, 1)
    g.cat!.missed = 0
    g.cat!.unfed = 0
  }
  assert.equal(g.career?.served, 6)
  assert.deepEqual(g.career?.clients, [2, 1, 1, 2])
})
test("Không mất sinh nhật hay ngày nhận nuôi khi bỏ qua ngày. Ảnh giữ phụ kiện", () => {
  const g = setup(46)
  assert.deepEqual(moments(g), [45, 30, 15, 7, 1])
  assert.equal(celebrate(g, 60), false)
  home(g).look = "flower"
  assert.ok(celebrate(g, 30))
  home(g).look = "star"
  assert.ok(celebrate(g, 1))
  assert.equal(celebrate(load(g), 30), false)
  assert.deepEqual(home(load(g)).parties, [
    { day: 30, look: "flower" },
    { day: 1, look: "star" },
  ])
})
test("Tiếng chuông nối cả hai kết thúc cũ, qua 32 chuỗi lựa chọn, ba đoạn kết", () => {
  const first = new Set(),
    last = new Set()
  for (const branch of [0, 1])
    for (let n = 0; n < 32; n++) {
      let g = setup(25)
      assert.equal(chime(g, 0), false)
      home(g).camp = { days: [1, 2, 3, 4, 5, 8, 14, 21], step: 0, choices: [0, 0, 0, 0, 1, 1, 1, 1] }
      home(g).key = { days: [21, 22, 23, 24], choices: [0, 0, 0, branch] }
      first.add(chimes(g.cat!).title)
      for (let i = 0; i < 5; i++) {
        assert.equal(chime(g, i, 0), false)
        assert.ok(chime(g, i))
        g = load(g)
        assert.equal(chime(g, i), false)
        assert.ok(chime(g, i, (n >> i) & 1))
        assert.equal(chime(g, i + 1), false)
        g.day++
      }
      last.add(chimes(load(g).cat!).title)
    }
  assert.equal(first.size, 2)
  assert.equal(last.size, 3)
})
test("Lọc dữ liệu sai, giữ đồ trong phòng và không mở sớm phần truyện", () => {
  const g = setup(7)
  g.cat!.house = {
    toys: [4, 2, 0, 0, -2],
    parties: [{ day: 7 }, { day: 7 }, { day: 120 }, { day: 3 }],
    stops: [],
    scales: [{ day: 1, grams: -100 }],
    chime: { days: [5], choices: [1] },
    look: "bow",
  }
  const h = home(load(g))
  assert.equal(h.look, "bow")
  assert.equal(h.chime, undefined)
  assert.equal(h.stops, undefined)
  assert.deepEqual(h.scales, [])
  assert.deepEqual(h.parties, [{ day: 7 }])
  assert.deepEqual(h.toys, [2, 0, 0])
})
