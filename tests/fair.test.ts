import { test } from "node:test"
import assert from "node:assert/strict"
import { newGame, adopt, advance, leave, type Game } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { stamps, stampJob, readLetter, patrons } from "../src/regulars.ts"
import { invite, finishPlaydate, preferences } from "../src/playdateGame.ts"
import { visits, packGift, discover } from "../src/visitGame.ts"
import { gifts, type Gift, type Pair } from "../src/guestBook.ts"
import {
  greeting,
  hangGift,
  newGroups,
  stringFlags,
  swapGifts,
  takeGroupPhoto,
} from "../src/fairGame.ts"

const panels = ["book", "fair"]
function visit(g: Game, i: number, gift: Gift = "fish", steps = 3) {
  stampJob(g, i)
  stampJob(g, 0, i)
  readLetter(g, i)
  assert.ok(invite(g, i))
  assert.ok(finishPlaydate(g, preferences[i].favorite))
  assert.ok(packGift(g, gift))
  for (const [index] of visits[i].clues.slice(0, steps)) assert.ok(discover(g, index))
}
function family() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  visit(g, 1, "star")
  return g
}
function load(g: Game, date = g.date) {
  return restore(JSON.stringify({ ...g, panels }), date)
}

test("Mở hội sau hai chuyến, giữ hai bên khi qua ngày, chỉ ghi ảnh nhóm một lần", () => {
  let g = family()
  visit(g, 3, "flower", 2)
  const pair: Pair = [1, 3]
  assert.deepEqual(load(g).history, [])
  assert.equal(stringFlags(g, pair), false)
  assert.ok(discover(g, visits[3].clues[2][0]))
  assert.deepEqual(load(g).history, panels)
  const coins = g.coins
  const trips = structuredClone(g.cat!.regulars!.visits)
  assert.ok(stringFlags(g, pair))
  assert.equal(stringFlags(g, pair), false)
  assert.equal(swapGifts(g), false)
  assert.equal(hangGift(g, 3, false), false)
  assert.ok(hangGift(g, 1, true))
  assert.equal(hangGift(g, 3, true), false)
  assert.equal(takeGroupPhoto(g), false)
  const next = load(g, g.date + 1)
  assert.deepEqual(next.history, [])
  g = next.g
  assert.deepEqual(g.cat!.regulars!.fair, { guests: pair, step: 2, firstRight: true })
  assert.ok(hangGift(g, 3, false))
  assert.ok(swapGifts(g))
  g = load(g).g
  assert.equal(g.cat!.regulars!.fair!.firstRight, false)
  assert.ok(swapGifts(g))
  g.cat!.coat = "siamese"
  const entries = g.cat!.log.length
  assert.equal(takeGroupPhoto(g, 4), false)
  assert.ok(takeGroupPhoto(g, 3))
  assert.equal(takeGroupPhoto(g), false)
  assert.equal(stringFlags(g, pair), false)
  assert.deepEqual(g.cat!.regulars!.visits, trips)
  assert.equal(g.coins, coins)
  assert.equal(g.shifts, 0)
  assert.equal(g.cat!.log.length, entries + 1)
  g.cat!.coat = "white"
  leave(g, "home", "Bình")
  advance(g, 7)
  adopt(g, 0, "Bơ")
  const restored = load(g)
  assert.deepEqual(restored.history, [])
  assert.deepEqual(restored.g.album[0].cat.regulars!.groups, [
    { guests: [3, 1], day: 2, coat: "siamese", wave: 3 },
  ])
  assert.equal(restored.g.cat!.regulars, undefined)
})

test("Sáu bạn có 15 nhóm khác nhau, mỗi món quà gợi một chuyện riêng", () => {
  const messages = new Set<string>()
  for (const gift of gifts) {
    let g = newGame()
    adopt(g, 0, "Mía")
    for (const i of patrons.keys()) {
      visit(g, i, gift)
      messages.add(greeting(g.cat!.regulars!, i))
    }
    const guests = stamps(g.cat!)
    const pairs = newGroups(g.cat!.regulars!)
    assert.equal(pairs.length, 15)
    for (const [i, pair] of pairs.entries()) {
      assert.ok(guests.includes(pair[0]) && guests.includes(pair[1]))
      assert.ok(stringFlags(g, pair))
      assert.ok(hangGift(g, pair[0], true))
      assert.ok(hangGift(g, pair[1], false))
      assert.ok(takeGroupPhoto(g, -1))
      g = load(g).g
      assert.equal(g.cat!.regulars!.groups!.length, i + 1)
    }
    assert.deepEqual(newGroups(g.cat!.regulars!), [])
  }
  assert.equal(messages.size, 18)
})

test("Từ chối bản ghi trùng, khách không hợp lệ và ảnh trước lần ghé thăm", () => {
  const g = family()
  advance(g, 1)
  visit(g, 3)
  const c = g.cat!,
    book = c.regulars!
  c.asleep = true
  assert.equal(stringFlags(g, [1, 3]), false)
  assert.deepEqual(load(g).history, [])
  c.asleep = false
  c.missed = 2
  assert.deepEqual(load(g).history, [])
  c.missed = 0
  const photo = { guests: [1, 3] as Pair, day: 2, coat: "calico" as const }
  book.groups = [
    { ...photo, day: 1 },
    { ...photo, day: 3 },
    { ...photo, guests: [3, 3] },
    { ...photo, guests: [1, 0] },
    photo,
    { ...photo, guests: [3, 1] },
  ]
  book.fair = { guests: [3, 1], step: 1, firstRight: false }
  assert.deepEqual(load(g).g.cat!.regulars, { visits: book.visits, invited: 3, groups: [photo] })
  delete book.groups
  book.fair = { guests: [1, 8], step: 2, firstRight: true }
  assert.equal(load(g).g.cat!.regulars!.fair, undefined)
})
