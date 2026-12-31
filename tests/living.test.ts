import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, finishShift, newGame, serving, type Game } from "../src/game.ts"
import { getHouse } from "../src/house.ts"
import { imprint, natures } from "../src/houseState.ts"
import {
  arrange,
  comfort,
  feeling,
  keyStory,
  order,
  rank,
  serve,
  together,
  unlock,
} from "../src/living.ts"
import { nature } from "../src/room.ts"
import { restore } from "../src/save.ts"

function family(day = 1) {
  const g = newGame()
  adopt(g, 0, "Cam")
  g.day = day
  return g
}
const reload = (g: Game) => restore(JSON.stringify(g), g.date).g
const home = (g: Game) => getHouse(g.cat!)

test("An ủi theo tình huống, nhớ bước đầu và chỉ ghi nhật ký một lần", () => {
  for (const [i, day] of [2, 1, 4, 6, 3].entries()) {
    let g = family(day)
    if (i === 2) home(g).away = 3
    if (i === 4) {
      g.cat!.recovering = true
      g.cat!.tasks.push("health")
    }
    assert.equal(feeling(g), i)
    assert.equal(comfort(g, (i + 1) % 5, 0), false)
    assert.equal(comfort(g, i, 0), true)
    g = reload(g)
    const size = g.cat!.log.length
    assert.equal(comfort(g, i, 0), false)
    assert.equal(comfort(g, i, 1), true)
    assert.equal(comfort(g, i, 1), false)
    assert.equal(comfort(g, i, 2), false)
    assert.equal(g.cat!.log.length, size + 1)
    assert.equal(nature(g.cat!), "cuddle")
    advance(g, 1)
    assert.equal(home(g).comfort, undefined)
  }
})

test("Hai bạn chơi luân phiên chỉ mở thêm một bữa, mỗi bạn thêm một điểm mỗi ngày", () => {
  let g = family()
  home(g).friends = [
    { id: 1, days: 0, needs: 0 },
    { id: 2, days: 1, needs: 0 },
  ]
  care(g, "food")
  care(g, "water")
  assert.equal(together(g, 2, 0), false)
  assert.equal(together(g, 1, 1), false)
  for (const slot of [1, 2, 1]) {
    home(g).pair = { partner: slot, played: home(g).pair?.played ?? 0, step: 0 }
    for (let i = 0; i < 5; i++) {
      if (i === 3) g = reload(g)
      assert.equal(together(g, slot, i), true)
      assert.equal(together(g, slot, i), false)
    }
    assert.equal(serving(g.cat!).round, 2)
    care(g, "food")
    care(g, "water")
  }
  assert.deepEqual(home(g).closeness, [0, 0, 1, 1])
  advance(g, 1)
  assert.equal(home(g).pair, undefined)
  assert.deepEqual(home(g).closeness, [0, 0, 1, 1])
})

test("Tám trải nghiệm gần đây đổi tính cách và vẫn giữ các lựa chọn cũ", () => {
  const g = family()
  const c = g.cat!
  const log = c.log.slice()
  for (const n of natures) {
    for (let i = 0; i < 8; i++) imprint(c, n)
    assert.equal(nature(reload(g).cat!), n)
    assert.equal(c.house?.temperament?.length, 8)
  }
  assert.deepEqual(c.log, log)
})

test("Đồ trong phòng phải nằm trên sàn và không đè lên nhau", () => {
  const g = family()
  const c = g.cat!
  assert.ok(arrange(c, "basket", 21, 70))
  for (const [x, y] of [
    [0, 75],
    [88, 91],
    [24, 70],
    [20, 65],
    [30, 40],
    [80.4, 74],
  ]) {
    assert.equal(arrange(c, "ball", x, y), false)
  }
  assert.ok(arrange(c, "ball", 78, 69))
  assert.ok(arrange(c, "ball", 82, 80))
  assert.deepEqual(home(reload(g)).furnishing, {
    wall: 0,
    pieces: { basket: [21, 70], ball: [82, 80] },
    sniff: "ball",
  })
  c.asleep = true
  assert.equal(arrange(c, "ball", 60, 80), false)
})

test("Ca làm cũ được tính theo biên nhận khi nâng cấp và không bị đếm lần nữa", () => {
  const g = family()
  for (const i of [0, 2, 5]) finishShift(g, i)
  assert.equal(g.career?.shifts, 3)
  delete g.career
  const upgraded = reload(reload(g))
  assert.deepEqual(upgraded.career, { shifts: 3, served: 0 })
  assert.equal(upgraded.coins, g.coins)
  assert.deepEqual([0, 1, 2, 3, 9, 10].map(rank), [0, 1, 1, 2, 2, 3])
})

test("Gói đơn theo ngày, khách đặc biệt, thêm tiền công và ngăn nhận lương trùng", () => {
  let g = family(8)
  g.career = { shifts: 8, served: 0, opened: true }
  const orders = new Set()
  for (let n = 0; n < 3; n++) {
    const start = g.coins
    const o = order(g)
    orders.add(o.picks.join())
    assert.equal(o.vip, n === 2)
    assert.equal(o.pay, n === 2 ? 70 : 45)
    for (const [i, id] of o.picks.entries()) {
      assert.equal(serve(g, i, id ^ 1), false)
      assert.equal(g.coins, start)
      assert.equal(serve(g, i, id), true)
      g = reload(g)
      assert.equal(order(g).step, i + 1)
      assert.equal(serve(g, i, id), false)
    }
    assert.equal(serve(g, 0, order(g).picks[0]), false)
    assert.equal(g.coins, start + o.pay)
    assert.equal(g.shifts, 1)
    assert.equal(g.career?.served, n + 1)
    care(g, "food")
    care(g, "water")
    care(g, "health")
    care(g, "litter")
    care(g, "play")
    advance(g, 1)
    assert.equal(order(g).step, 0)
  }
  assert.equal(orders.size, 3)
  g.shifts = g.limit
  assert.equal(serve(g, 0, order(g).picks[0]), false)
})

test("Mây nhận ra bé từng gặp ở cửa sổ", () => {
  const g = family(23)
  home(g).camp = { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 }
  home(g).key = { days: [21, 22], choices: [1, 1] }
  assert.equal(keyStory(g.cat!).title, "Tên bạn là Mây")
  g.cat!.neighbors = [{ day: 7, answer: 1 }]
  assert.match(keyStory(reload(g).cat!).line, /Nhận ra bạn bên cửa sổ/)
})

test("Ba kết thúc ở lều mở ba lối, 16 tổ hợp lựa chọn dẫn tới hai đoạn kết", () => {
  const routes = new Set(),
    finals = new Set()
  for (const end of [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 1, 0, 0],
  ]) {
    for (let path = 0; path < 16; path++) {
      let g = family(22)
      assert.equal(unlock(g, 0), false)
      home(g).camp = { days: [1, 2, 3, 4, 5, 8, 14, 21], step: 0, choices: [0, 0, 0, 0, ...end] }
      routes.add(keyStory(g.cat!).path.place)
      for (let i = 0; i < 4; i++) {
        assert.equal(unlock(g, i), true)
        g = reload(g)
        assert.equal(unlock(g, i), false)
        assert.equal(unlock(g, i, 2), false)
        assert.equal(unlock(g, i, (path >> i) & 1), true)
        assert.equal(unlock(g, i + 1), false)
        g.day++
      }
      const result = reload(g)
      assert.deepEqual(home(result).key?.days, [22, 23, 24, 25])
      finals.add(keyStory(result.cat!).title)
    }
  }
  assert.equal(routes.size, 3)
  assert.equal(finals.size, 2)
})

test("Bản lưu lỗi bỏ đúng phần sai, không mở khóa sớm hoặc xóa đồ đặt đúng", () => {
  const g = family()
  g.career = { shifts: 2, served: 0, opened: true, order: { day: 1, step: 3 } }
  g.cat!.house = {
    key: { choices: [1], days: [1] },
    pair: { partner: 1, step: 10, played: 0 },
    comfort: { kind: 9, step: 0 },
    furnishing: { wall: 90, pieces: { ball: [20, 77], pillow: [23, 77] }, sniff: "pillow" },
  }
  const copy = reload(g)
  assert.deepEqual(copy.career, { shifts: 2, served: 0 })
  assert.equal(home(copy).key, undefined)
  assert.equal(home(copy).pair, undefined)
  assert.equal(home(copy).comfort, undefined)
  assert.deepEqual(home(copy).furnishing, { pieces: { ball: [20, 77] }, wall: 0 })
})
