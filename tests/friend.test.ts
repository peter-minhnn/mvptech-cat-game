import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, age, canMeet, leave, newGame, type Trait } from "../src/game.ts"
import { answerStory, mailPhoto, replyFromMuc, storyFor, windowCharm } from "../src/events.ts"
import { hangPhoto } from "../src/room.ts"
import { gamesWithMuc, pairRound, playWithMuc } from "../src/friend.ts"
import { restore } from "../src/save.ts"

function family(day = 7) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.day = day
  return g
}

test("Ảnh đôi và ảnh trong phòng dùng chung khung. Không thể treo ảnh chưa có", () => {
  const g = family()
  const c = g.cat!
  hangPhoto(c, "timid")
  assert.equal(c.room, undefined)
  c.pairPhotos = { timid: 7 }
  hangPhoto(c, "timid")
  assert.deepEqual(c.room, { explored: [], photos: {}, frame: "timid" })
  const saved = restore(JSON.stringify(g)).g.cat!
  hangPhoto(saved, "close")
  assert.equal(saved.room!.frame, "timid")
  saved.room!.photos.ball = 8
  hangPhoto(saved, "ball")
  assert.equal(saved.room!.frame, "ball")
  assert.deepEqual(saved.pairPhotos, { timid: 7 })
})

test("Thư tháng hai nhớ ảnh đôi đã treo, lựa chọn vẽ và cách chào bạn chân trắng", () => {
  for (const id of Object.keys(gamesWithMuc) as Trait[]) {
    for (const option of [0, 1] as const) {
      const g = family(32)
      const c = g.cat!
      c.choices = { 30: option }
      c.pairPhotos = { close: 10, timid: 12, foodie: 15, playful: 8 }
      hangPhoto(c, id)
      const title = gamesWithMuc[id].title
      assert.ok(storyFor(g)!.text.includes(title))
      answerStory(g, option)
      hangPhoto(c, id === "timid" ? "close" : "timid")
      const saved = restore(JSON.stringify(g)).g
      saved.day = 44
      const letter = storyFor(saved)!
      assert.ok(letter.text.includes(title))
      assert.match(letter.text, option ? /Mực.*lá xanh/ : /Đốm.*cá đỏ/)
      answerStory(saved, option)
      saved.day = 52
      assert.match(storyFor(saved)!.text, option ? /chân trắng/ : /Cộc, cộc/)
      answerStory(saved, option)
      assert.equal(saved.cat!.choices?.[52], option)
      assert.equal(saved.cat!.log.length, 4)
      assert.equal(saved.coins, g.coins)
      assert.equal(saved.cat!.bond, 0)
    }
  }
})

test("Không cần ảnh đôi hay thư trước để nhận kẹp. Tấm thiệp giữ nguyên sau khi chơi cùng Mực", () => {
  const g = family(32)
  assert.match(storyFor(g)!.text, /thiệp in hai dấu chân/)
  answerStory(g, 0)
  g.cat!.pairPhotos = { close: 39 }
  g.day = 44
  assert.equal(mailPhoto(g.cat!), undefined)
  assert.match(storyFor(g)!.text, /thiệp in hai dấu chân/)
  const later = family(52)
  assert.match(storyFor(later)!.text, /bốn chân trắng/)
  answerStory(later, 1)
  assert.deepEqual(later.cat!.choices, { 52: 1 })
  const recent = family(44)
  recent.cat!.pairPhotos = { close: 10, foodie: 40, playful: 29 }
  assert.equal(mailPhoto(recent.cat!), "foodie")
  assert.match(storyFor(recent)!.text, /Bữa tiệc tí hon/)
})

const routes: Record<Trait, number[]> = {
  close: [2, 0, 1],
  playful: [0, 2, 1],
  timid: [2, 0, 1],
  foodie: [1, 2, 0],
}

test("Thư ngày 14 có ảnh món gửi cho Mực, kể cả khi chưa chọn con dấu", () => {
  for (const choice of [0, 1] as const) {
    const g = family(13)
    const c = g.cat!
    answerStory(g, choice)
    assert.equal(replyFromMuc(c, age(g)), undefined)
    advance(g, 1)
    const photo = replyFromMuc(c, age(g))
    assert.equal(photo?.scene, choice ? "bell" : "light")
    assert.match(photo!.text, choice ? /chuông/ : /đốm sáng xanh/)
    assert.equal(windowCharm(c)?.pendant, choice)
    for (const stamp of [0, 1] as const) {
      const branch = structuredClone(g)
      answerStory(branch, stamp)
      const saved = restore(JSON.stringify(branch)).g
      assert.deepEqual(replyFromMuc(saved.cat!, 24), photo)
      assert.deepEqual(saved.cat!.choices, { 13: choice, 14: stamp })
    }
  }
})

test("Lỡ thư vẫn xem được ảnh. Không tự điền kỷ vật hay lựa chọn cho ngày cũ", () => {
  const g = family(16)
  assert.equal(replyFromMuc(g.cat!, age(g))?.scene, "mail")
  assert.equal(windowCharm(g.cat!), undefined)
  assert.equal(g.cat!.choices, undefined)
  assert.match(storyFor(g)!.text, /xin một tấm ảnh đôi/)
  for (const slot of routes.close) playWithMuc(g, slot)
  assert.match(storyFor(g)!.text, /xem ảnh đôi/)
})

test("Chỉ mời chơi từ ngày thứ bảy ở nhà, khi bé khỏe và đang thức", () => {
  const g = newGame()
  adopt(g, 2, "Bông")
  const c = g.cat!
  c.signed = true
  g.day = c.arrival + 5
  assert.equal(canMeet(g), false)
  g.day++
  assert.equal(canMeet(g), true)
  for (const change of [{ asleep: true }, { missed: 2 }, { deadline: g.day + 4 }, { signed: false }]) {
    const unavailable = structuredClone(g)
    Object.assign(unavailable.cat!, change)
    const before = structuredClone(unavailable)
    assert.equal(playWithMuc(unavailable, 0), false)
    assert.deepEqual(unavailable, before)
    assert.deepEqual(restore(JSON.stringify({ ...unavailable, panels: ["friend"] })).history, [])
  }
})

test("Bốn trò lưu từng bước, chọn sai không mất lượt, chơi lại giữ ngày chụp đầu tiên", () => {
  for (const id of Object.keys(routes) as Trait[]) {
    const g = family()
    const c = g.cat!
    c.habits = [id, id]
    g.coins = 0
    const [a, b, d] = routes[id]
    const initial = structuredClone(g)
    assert.equal(playWithMuc(g, (a + 1) % 3), false)
    assert.deepEqual(g, initial)
    assert.ok(playWithMuc(g, a))
    const { g: s, history } = restore(JSON.stringify({ ...g, panels: ["play", "friend"] }))
    assert.deepEqual(history, ["play", "friend"])
    assert.deepEqual(pairRound(s.cat!), { trait: id, step: 1 })
    assert.ok(playWithMuc(s, b))
    assert.equal(s.cat!.pairPhotos, undefined)
    assert.ok(playWithMuc(s, d))
    assert.deepEqual(s.cat!.pairPhotos, { [id]: 7 })
    assert.equal(s.cat!.log.length, initial.cat!.log.length + 1)
    assert.equal(playWithMuc(s, d), false)
    const completed = structuredClone(s)
    delete completed.cat!.pairPhotos
    delete completed.cat!.pairGame
    completed.cat!.log.shift()
    assert.deepEqual(completed, initial)
    advance(s, 1)
    assert.equal(s.cat!.pairGame, undefined)
    for (const slot of routes[id]) assert.ok(playWithMuc(s, slot))
    assert.deepEqual(s.cat!.pairPhotos, { [id]: 7 })
    assert.equal(s.cat!.log.filter((e) => e.text.includes("Ảnh đôi")).length, 1)
  }
})

test("Đổi thói quen giữa lượt vẫn chơi tiếp và giữ ảnh riêng khi bé chuyển nhà", () => {
  const g = family()
  playWithMuc(g, 2)
  g.cat!.habits = ["foodie", "foodie"]
  assert.equal(pairRound(g.cat!).trait, "close")
  playWithMuc(g, 0)
  playWithMuc(g, 1)
  advance(g, 1)
  assert.equal(pairRound(g.cat!).trait, "foodie")
  for (const slot of routes.foodie) playWithMuc(g, slot)
  leave(g, "home", "Lan")
  advance(g, 7)
  adopt(g, 0, "Bơ")
  const saved = restore(JSON.stringify(g)).g
  assert.equal(saved.cat!.pairPhotos, undefined)
  assert.deepEqual(saved.album[0].cat.pairPhotos, { close: 7, foodie: 8 })
})
