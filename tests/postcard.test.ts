import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, leave, newGame, type Game } from "../src/game.ts"
import { mailFor, postcardFor, type PawInk } from "../src/postcard.ts"
import { messageFor, readPostcard, stampPostcard } from "../src/postcardStory.ts"
import { answerVisit } from "../src/neighborStories.ts"
import { restore } from "../src/save.ts"

function festival(night = 13, code = 0) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  for (let i = 0; i < 7; i++) {
    g.day = night - 6 + i
    assert.ok(answerVisit(g, i, (code >> i) & 1 ? 1 : 0))
  }
  return g
}
function resume(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["book", "postcard"] }), g.date)
}

test("Đếm ba ngày từ đêm hội thực tế, kể cả khi nhận nuôi muộn và bỏ lỡ ngày thư đến", () => {
  const g = festival(28)
  const c = g.cat!
  g.day += 11
  c.arrival += 11
  c.sitterFrom = g.day
  c.sitterUntil = g.day + 20
  advance(g, 2)
  assert.equal(mailFor(g), undefined)
  assert.deepEqual(resume(g).history, [])
  assert.equal(readPostcard(g), false)
  advance(g, 1)
  assert.equal(mailFor(g)?.arrived, 31)
  assert.deepEqual(resume(g).history, ["book", "postcard"])
  advance(g, 8)
  assert.ok(readPostcard(g))
  assert.equal(mailFor(resume(g).g)?.read, 39)
})

test("Đủ 128 cách chơi, bưu thiếp nhớ cả ba kỷ vật, màu đèn và hai màu dấu chân", () => {
  const versions = new Set<string>()
  for (let i = 0; i < 128; i++) {
    const g = festival(13, i)
    g.day = 16
    const card = mailFor(resume(g).g)!
    const text = messageFor(card).join(" ")
    assert.match(text, i & 2 ? /chiếc lá/ : /ngôi sao/)
    assert.match(text, i & 8 ? /chiếc nơ/ : /quả len/)
    assert.match(text, i & 32 ? /trăng giấy/ : /cá giấy/)
    assert.match(text, i & 64 ? /biển/ : /nắng/)
    assert.equal(card.light, i >> 6)
    versions.add(text)
    for (const ink of ["red", "blue"] as const) {
      const copy = structuredClone(g)
      assert.ok(readPostcard(copy))
      assert.ok(stampPostcard(copy, ink))
      assert.deepEqual(mailFor(resume(copy).g)?.reply, { ink, day: 16 })
    }
  }
  assert.equal(versions.size, 16)
})

test("Một dấu chân duy nhất sau khi đọc, giữ xu, nhiệm vụ, ảnh, kỷ vật và lượt với Mực", () => {
  const g = festival()
  g.day = 17
  g.cat!.pairGame = { trait: "playful", step: 1 }
  g.cat!.pairPhotos = { close: 7 }
  const before = structuredClone(g)
  assert.equal(stampPostcard(g, "blue"), false)
  assert.ok(readPostcard(g))
  assert.equal(readPostcard(g), false)
  g.day++
  const next = resume(g).g
  assert.equal(stampPostcard(next, "orange" as PawInk), false)
  assert.ok(stampPostcard(next, "red"))
  assert.equal(stampPostcard(next, "blue"), false)
  assert.equal(readPostcard(next), false)
  assert.deepEqual(next.cat!.postcard, { read: 17, reply: { ink: "red", day: 18 } })
  assert.match(next.cat!.log.shift()!.text, /đỏ son/)
  delete next.cat!.postcard
  assert.deepEqual(next, { ...before, day: 18 })
})

test("Bản lưu chưa đủ bảy lượt và bé đang nghỉ không mở nhầm thư", () => {
  for (const change of [
    { neighbors: undefined },
    { neighbors: festival().cat!.neighbors!.slice(0, 6) },
    { asleep: true },
    { signed: false },
    { deadline: 23 },
    { missed: 2 },
  ]) {
    const g = festival()
    g.day = 17
    Object.assign(g.cat!, change)
    assert.equal(readPostcard(g), false)
    assert.deepEqual(resume(g).history, [])
  }
})

test("Khôi phục phần hợp lệ khi dữ liệu ngày đọc hoặc dấu chân bị sai", () => {
  const g = festival()
  g.day = 17
  for (const read of [15, 19, 16.7]) {
    g.cat!.postcard = { read, reply: { day: 17, ink: "blue" } }
    assert.equal(mailFor(g)?.read, undefined)
    assert.equal(mailFor(g)?.reply, undefined)
    assert.equal(stampPostcard(g, "red"), false)
  }
  for (const [day, ink] of [
    [16, "red"],
    [18, "red"],
    [17, "violet"],
  ] as const) {
    g.cat!.postcard = { read: 17, reply: { day, ink: ink as PawInk } }
    assert.equal(mailFor(g)?.reply, undefined)
    assert.ok(stampPostcard(g, "blue"))
  }
})

test("Thư và dấu chân ở lại album của bé cũ dù bé mới trùng tên", () => {
  const g = festival()
  g.day = 16
  readPostcard(g)
  stampPostcard(g, "blue")
  leave(g, "home", "Cô Lan")
  advance(g, 7)
  adopt(g, 0, "Bắp")
  g.day += 16
  assert.equal(mailFor(g), undefined)
  const first = resume(g).g.album[0]
  assert.equal(postcardFor(first.cat, first.left - first.cat.arrival + 1)?.reply?.ink, "blue")
})
