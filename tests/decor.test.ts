import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, care, leave, newGame, type Game } from "../src/game.ts"
import { baskets, designs, furnishings, offer, place, rugs } from "../src/decor.ts"
import { restore } from "../src/save.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  return g
}
function reload(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["shop", "decor"] }), g.date)
}

test("Bản cũ dùng giỏ mây và thảm xanh, xem thử cả tám mẫu không sửa bản lưu", () => {
  const g = home()
  const { g: old, history } = reload(g)
  assert.deepEqual(history, ["shop", "decor"])
  assert.deepEqual(furnishings(old), { basket: "wicker", rug: "blue", owned: [] })
  for (const item of [...baskets, ...rugs]) {
    const o = offer(old, item)
    assert.equal(o.placed, item === "wicker" || item === "blue")
    assert.equal(o.price, designs[item].cost)
  }
  assert.deepEqual(old, g)
  old.decor = { basket: "moon", rug: "koi", owned: ["koi"] }
  assert.equal(furnishings(old).basket, "wicker")
  assert.equal(furnishings(old).rug, "koi")
})

test("Mua một lần mỗi mẫu, thay riêng từng món kể cả khi hết xu", () => {
  const g = home()
  g.coins = 600
  const count = g.cat!.log.length
  for (const item of [...baskets.slice(1), ...rugs.slice(1)]) {
    const coins = g.coins
    assert.ok(place(g, item))
    const after = structuredClone(g)
    assert.equal(place(g, item), false)
    assert.equal(g.coins, coins - designs[item].cost)
    assert.deepEqual(g, after)
  }
  const { g: next } = reload(g)
  next.coins = 0
  for (const item of ["blue", "wicker", "koi", "berry"] as const) {
    assert.equal(offer(next, item).price, 0)
    assert.ok(place(next, item))
  }
  assert.deepEqual(next.decor, {
    basket: "berry",
    rug: "koi",
    owned: ["berry", "whale", "moon", "daisy", "koi", "stars"],
  })
  assert.equal(next.cat!.log.length, count + 6)
  assert.equal(next.coins, 0)
  assert.deepEqual(next.cat!.tasks, [])
  assert.equal(next.cat!.bond, 0)
})

test("Chừa đủ tiền thức ăn và cát, kiểm tra lại khi đặt", () => {
  const g = home()
  g.coins = 119
  const before = structuredClone(g)
  assert.deepEqual(offer(g, "whale"), { price: 90, short: 1, reserve: 30, placed: false })
  assert.equal(place(g, "whale"), false)
  assert.deepEqual(g, before)
  g.coins = 120
  assert.ok(place(g, "whale"))
  assert.equal(g.coins, 30)
  care(g, "food")
  assert.equal(offer(g, "moon").reserve, 10)
  care(g, "litter")
  assert.equal(offer(g, "moon").reserve, 0)
})

test("Căn nhà giữ đồ khi qua ngày và đón bé khác", () => {
  const g = home()
  place(g, "moon")
  place(g, "daisy")
  advance(g, 1)
  leave(g, "home", "Cô Lan")
  assert.equal(place(g, "koi"), false)
  advance(g, 7)
  adopt(g, 0, "Cam")
  assert.deepEqual(furnishings(reload(g).g), { basket: "moon", rug: "daisy", owned: ["moon", "daisy"] })
})

test("Không mở lại bảng hoặc mua khi bé chưa ở nhà, đang ngủ hoặc cần hồi phục", () => {
  for (const changes of [{ signed: false }, { asleep: true }, { missed: 2 }, { deadline: 4 }]) {
    const g = home()
    Object.assign(g.cat!, changes)
    const before = structuredClone(g)
    assert.equal(place(g, "berry"), false)
    assert.deepEqual(g, before)
    assert.deepEqual(reload(g).history, [])
  }
})
