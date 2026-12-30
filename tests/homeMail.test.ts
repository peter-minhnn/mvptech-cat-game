import assert from "node:assert/strict"
import { test } from "node:test"
import { coats } from "../src/coats.ts"
import { gamesWithMuc } from "../src/friend.ts"
import {
  adopt,
  advance,
  candidates,
  interview,
  leave,
  newGame,
  rehome,
  treasures,
  type Memory,
} from "../src/game.ts"
import { albumSelection, weeksAway } from "../src/albumPage.ts"
import { homePhoto } from "../src/homeMail.ts"
import { moments } from "../src/room.ts"
import { restore } from "../src/save.ts"

function moved(reason: Memory["reason"] = "home") {
  const g = newGame()
  adopt(g, 0, "Bắp")
  leave(g, reason, reason === "home" ? "Cô Lan" : undefined)
  return g
}

test("Nhà mới gửi tấm đầu sau đủ bảy ngày kể từ hôm chuyển đi", () => {
  const g = newGame()
  adopt(g, 0, "Bắp")
  for (let i = 0; i < 3; i++) {
    if (i) advance(g, 1)
    interview(g)
  }
  rehome(g, 2)
  const m = g.album[0]
  assert.equal(m.left, 3)
  assert.equal(m.owner, "Cô Lan")
  for (const days of [-1, 0, 6]) assert.equal(homePhoto(m, m.left + days, 1), undefined)
  advance(g, 7)
  assert.equal(homePhoto(m, g.day, 1)?.from, "Cô Lan")
  assert.equal(weeksAway(m, g.day + 6), 1)
  assert.equal(weeksAway(m, g.day + 7), 2)
  for (const n of [0, -1, 0.5, 2, NaN, Infinity]) assert.equal(homePhoto(m, g.day, n), undefined)
  assert.equal(weeksAway(m, NaN), 0)
})

test("Ảnh từ gia đình mới không xuất hiện ở trạm hoặc sau lời từ biệt", () => {
  for (const reason of ["shelter", "farewell"] as const) {
    const g = moved(reason)
    advance(g, 365)
    assert.equal(albumSelection(g).total, 0)
    assert.equal(homePhoto(g.album[0], g.day, 1), undefined)
  }
})

test("Tính cách chọn cảnh đầu, đủ tám cảnh rồi có lời nhắn khác", () => {
  const m = moved().album[0]
  const first = { close: "nap", playful: "ball", timid: "box", foodie: "dinner" }
  for (const trait of Object.keys(first) as (keyof typeof first)[]) {
    m.cat.habits = [trait, trait]
    const photos = Array.from({ length: 9 }, (_, i) => homePhoto(m, 64, i + 1)!)
    assert.equal(photos[0].scene, first[trait])
    assert.equal(new Set(photos.slice(0, 8).map((p) => p.scene)).size, 8)
    assert.equal(photos[7].hour, "night")
    assert.equal(photos[8].scene, photos[0].scene)
    assert.notEqual(photos[8].text, photos[0].text)
    assert.deepEqual(homePhoto(m, 8, 1), photos[0])
  }
})

test("Từng gia đình kể chuyện đón cửa riêng, lời nhắn nhớ má bé thích xoa và trò đã chơi", () => {
  const m = moved().album[0]
  const greetings = candidates.map(([owner], i) => {
    const photo = homePhoto({ ...m, owner }, 29, 4)!
    assert.equal(photo.owner, i)
    assert.equal(photo.from, owner)
    return photo.text
  })
  assert.equal(new Set(greetings).size, candidates.length)
  m.cat.favoriteCheek = "right"
  assert.match(homePhoto(m, 8, 1)!.text, /má phải/)
  m.cat.habits = ["playful"]
  m.cat.choices = { 1: 1, 5: 0 }
  assert.equal(homePhoto(m, 8, 1)?.striped, true)
  assert.match(homePhoto(m, 8, 1)!.text, /chuyền trả/)
  m.cat.habits = ["timid"]
  m.cat.choices = { 1: 0, 5: 1 }
  assert.equal(homePhoto(m, 8, 1)?.box, true)
  assert.match(homePhoto(m, 8, 1)!.text, /nấp sau hộp/)
  m.cat.firsts = { 100: 108 }
  assert.match(homePhoto(m, 57, 8)!.text, /tay áo/)
})

test("Ảnh giữ chín bộ lông, tám cách trang trí cửa sổ, ảnh trên tường và luân phiên quà", () => {
  const m = moved().album[0],
    c = m.cat
  c.gifts = [treasures[0], ...treasures, "Vật lạ"]
  c.room = { photos: { butterfly: 4 }, explored: [], frame: "butterfly" }
  for (const coat of coats) {
    c.coat = coat
    assert.equal(homePhoto(m, 8, 1)?.coat, coat)
  }
  for (const shape of [0, 1] as const)
    for (const ribbon of [0, 1] as const)
      for (const pendant of [0, 1] as const) {
        c.choices = { 6: shape, 9: ribbon, 13: pendant, 52: shape }
        const photo = homePhoto(m, 15, 2)!
        assert.deepEqual(photo.charm, { shape, ribbon, pendant })
        assert.equal(photo.clip, shape)
        assert.equal(photo.frame, "butterfly")
        assert.ok(photo.details.join(" ").includes(moments.butterfly.title))
        assert.ok(photo.text.includes(shape === 0 ? "cá giấy" : "ngôi sao giấy"))
      }
  c.room.frame = "close"
  assert.equal(homePhoto(m, 8, 1)?.frame, undefined)
  c.pairPhotos = { close: 7 }
  const before = structuredClone(m)
  for (let i = 0; i < 8; i++) {
    const photo = homePhoto(m, 57, i + 1)!
    assert.equal(photo.frame, "close")
    assert.ok(photo.details.join(" ").includes(gamesWithMuc.close.title))
    assert.equal(photo.gift, treasures[i % 4])
  }
  assert.deepEqual(m, before)
})

test("Bản cũ thiếu lựa chọn và màu lông vẫn xem được ảnh sau khi đi vắng", () => {
  const g = moved()
  const m = g.album[0]
  m.cat.origin = 1
  delete m.cat.coat
  delete m.owner
  Reflect.deleteProperty(m.cat, "gifts")
  const { g: s } = restore(JSON.stringify(g), g.date + 21)
  const photo = homePhoto(s.album[0], s.day, 3)!
  assert.equal(photo.from, "Nhà mới")
  assert.equal(photo.coat, "grey")
  assert.equal(photo.trait, "timid")
  assert.equal(photo.gift, undefined)
  assert.equal(photo.charm, undefined)
  assert.ok(photo.details.length)
})

test("Bé trùng tên, ảnh đôi của bé hiện tại và ảnh cũ có trang riêng", () => {
  const g = moved()
  const first = g.album[0]
  advance(g, 14)
  const card = homePhoto(first, g.day, 1)
  g.albumPage = { left: first.left, week: 1 }
  adopt(g, 0, "Bắp")
  assert.equal(g.albumPage, undefined)
  g.cat!.coat = "tuxedo"
  g.cat!.pairPhotos = { foodie: 1 }
  assert.equal(albumSelection(g).memory, undefined)
  g.albumPage = { left: first.left, week: 1 }
  assert.equal(albumSelection(g).memory, first)
  leave(g, "home", "Anh Duy")
  assert.equal(g.albumPage, undefined)
  advance(g, 7)
  const latest = albumSelection(g)
  assert.equal(latest.memory, g.album[0])
  assert.equal(homePhoto(latest.memory!, g.day, 1)?.coat, "tuxedo")
  g.albumPage = { left: first.left, week: 1 }
  assert.equal(albumSelection(g).total, 3)
  assert.deepEqual(homePhoto(albumSelection(g).memory!, g.day, 1), card)
})

test("Mở lại đúng tuần trên bản chính và bản thử, bỏ trang cũ khi sang ngày", () => {
  const g = moved()
  advance(g, 28)
  g.albumPage = { left: g.album[0].left, week: 2 }
  const raw = JSON.stringify({ ...g, panels: ["album"] })
  for (const trial of [false, true]) {
    const { g: reloaded, history } = restore(raw, g.date + (trial ? 30 : 0), trial)
    assert.deepEqual(history, ["album"])
    assert.equal(albumSelection(reloaded).week, 2)
    advance(reloaded, 1)
    assert.equal(reloaded.albumPage, undefined)
    assert.equal(albumSelection(reloaded).week, 4)
  }
  for (const week of [0, -1, 0.5, 5]) {
    g.albumPage.week = week
    assert.equal(albumSelection(g).week, 4)
  }
  g.albumPage = { left: 999, week: 2 }
  assert.equal(albumSelection(g).week, 4)
})
