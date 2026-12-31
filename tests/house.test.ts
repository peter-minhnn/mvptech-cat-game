import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, care, advance, newGame, leave, serving, afterExercise } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { nextTrip, sky } from "../src/room.ts"
import { changeDay, learn, prankIndex, type House } from "../src/houseState.ts"
import {
  adoptFriend,
  current,
  ending,
  enter,
  memory,
  nextChapter,
  perform,
  progressCamp,
  season,
  tend,
  unlocked,
} from "../src/house.ts"

function family(h: House = {}) {
  const g = newGame()
  adopt(g, 0, "Lam")
  g.cat!.house = h
  return g
}
test("Nhà • Cuộn giấy một lần, hết bảy trò bé mới thôi bày trò. Qua ngày bắt đầu lại", () => {
  const g = family({ page: "prank" }),
    c = g.cat!,
    h = c.house!
  for (let i = 0; i < 7; i++) {
    h.prank = prankIndex(c, 1)
    assert.equal(h.prank, i)
    const move = current(g)!
    assert.equal(perform(g, move), "ok")
    assert.equal(perform(g, move), "")
    assert.equal(current(g), undefined)
  }
  assert.equal(c.log.length, 2)
  assert.equal(prankIndex(c, 1), -1)
  advance(g, 1)
  assert.equal(prankIndex(c, 2), 1)
})
test("Bé nhận ra người hay vuốt đầu, lăn bóng, cho pate và đưa bé đi khám", () => {
  const g = family(),
    c = g.cat!
  care(g, "food")
  for (let i = 0; i < 3; i++) learn(c, "stroke")
  assert.equal(nextTrip(c, sky(1, 13), 0), "paw")
  for (let i = 0; i < 4; i++) learn(c, "ball")
  assert.equal(nextTrip(c, sky(1, 13), 0), "toy")
  assert.match(memory(c), /len/)
  for (let i = 0; i < 3; i++) learn(c, "treat")
  assert.match(memory(c), /pate/)
  c.missed = 3
  care(g, "health")
  assert.equal(c.house?.memories?.clinic, 1)
  advance(g, 2)
  assert.match(memory(c), /Vắng 2 ngày/)
  leave(g, "home")
  advance(g, 8)
  adopt(g, 0, "Lam")
  assert.equal(g.cat?.house, undefined)
})
test("Bếp • dùng chung hạt, tiền, hai tô và sở thích với giờ ăn chính", () => {
  const g = family({ room: "kitchen", recipe: 1 }),
    c = g.cat!
  g.coins = 0
  perform(g, current(g)!)
  const serve = current(g)!
  assert.match(perform(g, serve), /xu/)
  assert.equal(serving(c).food, false)
  g.coins = 20
  perform(g, serve)
  assert.equal(g.coins, 0)
  assert.equal(serving(c).food, true)
  assert.equal(perform(g, serve), "")
  care(g, "water")
  afterExercise(c)
  const b = family({ room: "kitchen", recipe: 1 })
  care(b, "food")
  care(b, "water")
  afterExercise(b.cat!)
  perform(b, current(b)!)
  perform(b, current(b)!)
  assert.equal(b.cat?.taste?.first, "chicken")
  assert.equal(b.coins, 500)
})
test("Bốn phòng giữ bước riêng, tắm xong mới tính chải lông, chơi sân vườn mở bữa sau", () => {
  let g = family()
  care(g, "food")
  care(g, "water")
  for (const room of ["bed", "bath", "balcony", "garden"] as const) {
    enter(g.cat!.house!, "rooms", room)
    assert.equal(perform(g, current(g)!), "ok")
  }
  assert.equal(serving(g.cat!).round, 1)
  g = restore(JSON.stringify(g), g.date).g
  const c = g.cat!,
    h = c.house!
  assert.deepEqual(h.progress, { bed: 1, bath: 1, balcony: 1, garden: 1 })
  for (const room of ["balcony", "garden", "bed", "bath"] as const) {
    enter(h, "rooms", room)
    assert.equal(perform(g, current(g)!), "ok")
    if (room === "bath") {
      assert.equal(c.tasks.includes("brush"), false)
      assert.equal(perform(g, current(g)!), "ok")
    }
    assert.equal(current(g), undefined)
  }
  assert.ok(c.tasks.includes("brush"))
  assert.equal(serving(c).round, 2)
  assert.equal(c.stamps, 0)
  advance(g, 1)
  assert.equal(h.progress, undefined)
})
test("Chăm riêng từng bé, mỗi ngày chỉ ghi một lần, không đổi thưởng và tiền của bé đầu", () => {
  const g = family({ page: "family" }),
    c = g.cat!
  for (const id of [0, 2]) assert.ok(adoptFriend(g, id))
  for (const id of [1, 2, -1]) assert.equal(adoptFriend(g, id), false)
  const [a, b] = c.house!.friends!
  const coins = g.coins
  for (let i = 0; i < 5; i++) {
    assert.ok(tend(g, a, i))
    assert.ok(!tend(g, a, i))
  }
  assert.deepEqual([a.needs, a.days, b.needs, b.days, c.stamps, g.coins], [31, 1, 0, 0, 0, coins])
  b.look = "bow"
  const restored = restore(JSON.stringify(g), g.date).g
  advance(restored, 1)
  assert.deepEqual(
    restored.cat!.house!.friends!.map((f) => f.needs),
    [0, 0],
  )
  assert.equal(restored.cat!.house!.friends![1].look, "bow")
  assert.equal(restored.cat!.house!.friends![0].days, 1)
})
test("Căn cứ • tám chương, giữ bước đặt gối, chờ ngày trống và có ba kết thúc", () => {
  const titles = new Set<string>()
  for (let branch = 0; branch < 8; branch++) {
    let g = family({ page: "tent" })
    for (const [i, d] of [1, 2, 3, 4, 5, 8, 14, 21].entries()) {
      assert.equal(nextChapter(g.cat!.house!), d)
      g.day = d
      if (i === 1) {
        assert.ok(progressCamp(g))
        g = restore(JSON.stringify(g), g.date).g
        assert.equal(current(g)!.item, "pillow")
      }
      assert.ok(progressCamp(g, i < 5 ? 0 : (branch >> (i - 5)) & 1))
      assert.equal(progressCamp(g), false)
      assert.equal(g.cat!.log.length, i + 2)
      g = restore(JSON.stringify(g), g.date).g
    }
    titles.add(ending(g.cat!.house!)!)
    assert.equal(nextChapter(g.cat!.house!), Infinity)
    assert.equal(current(g), undefined)
  }
  assert.equal(titles.size, 3)
})
test("Căn cứ • đến muộn không nhảy chương, không thể chọn hai lần cùng ngày", () => {
  const g = family({ page: "tent" })
  g.day = 15
  assert.ok(progressCamp(g))
  g.day = 42
  assert.equal(current(g)?.label, "Dựng mái")
  assert.ok(progressCamp(g))
  assert.equal(current(g)?.label, "Đặt gối")
  assert.ok(progressCamp(g))
  assert.equal(nextChapter(g.cat!.house!), 43)
  assert.equal(progressCamp(g), false)
  assert.deepEqual(g.cat!.house!.camp!.days, [15, 42])
})
test("Dã ngoại • ba kỷ vật, hội theo mùa, đồ cài theo bé, không mất khi đổi ngày", () => {
  const g = family(),
    c = g.cat!,
    h = c.house!
  assert.equal(unlocked(h, "star"), false)
  for (let i = 0; i < 4; i++) {
    g.day = i * 7 + 1
    changeDay(c, 1)
    enter(h, "party")
    assert.equal(season(g), i)
    for (let j = 0; j < 2; j++) perform(g, current(g)!)
    assert.equal(current(g), undefined)
    if (i < 3) {
      enter(h, "walk")
      h.route = i
      for (let j = 0; j < 3; j++) perform(g, current(g)!)
    }
  }
  assert.deepEqual([h.marks, h.festivals], [7, 15])
  assert.ok(unlocked(h, "star") && unlocked(h, "leaf"))
})
test("Nhà • đọc lại dữ liệu thiếu, loại bước lỗi, không mở khi bé bệnh hay ngủ", () => {
  const h = {
    page: "tent",
    room: "garbage",
    look: "hat",
    camp: { days: [1, 1], step: 12, choices: [0, 0] },
    friends: [{ id: 0, needs: -2, days: -1 }, { id: 0 }, null],
    progress: { bath: 5 },
  } as unknown as House
  const g = family(h)
  g.cat!.missed = 3
  const { g: copy, history } = restore(JSON.stringify({ ...g, panels: ["house"] }), g.date)
  assert.deepEqual(history, [])
  assert.deepEqual(copy.cat!.house, {
    page: "tent",
    friends: [{ id: 0, needs: 0, days: 0 }],
    progress: {},
  })
  assert.equal(adoptFriend(g, 1), false)
  assert.equal(progressCamp(g), false)
  copy.cat!.missed = 0
  copy.cat!.asleep = true
  assert.deepEqual(restore(JSON.stringify({ ...copy, panels: ["house"] }), copy.date).history, [])
  assert.equal(adoptFriend(copy, 1), false)
})
