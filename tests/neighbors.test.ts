import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, leave, newGame, type Game } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { albumSelection } from "../src/albumPage.ts"
import { invitation, visits, festival, finale, type Answer } from "../src/neighbors.ts"
import { answerVisit, chapter } from "../src/neighborStories.ts"
import { playWithMuc } from "../src/friend.ts"
import { visitRoom, followClue } from "../src/room.ts"

function family(day = 7) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.day = day
  return g
}
function resume(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["book", "neighbors"] }), g.date)
}

test("Từ ngày ở nhà thứ 7, bản lưu cũ có lời mời kể cả khi bỏ lỡ ngày Mực ghé", () => {
  const g = family(6)
  assert.equal(invitation(g), undefined)
  assert.deepEqual(resume(g).history, [])
  g.day = 47
  assert.deepEqual(resume(g).history, ["book", "neighbors"])
  assert.equal(invitation(g), 0)
  assert.equal(g.cat!.neighbors, undefined)
  g.cat!.arrival = 42
  assert.equal(invitation(g), undefined)
  for (const change of [{ asleep: true }, { signed: false }, { deadline: 50 }, { missed: 2 }]) {
    const s = family()
    Object.assign(s.cat!, change)
    assert.equal(answerVisit(s, 0, 0), false)
    assert.deepEqual(resume(s).history, [])
  }
})

test("Chỉ ghi một lần mỗi ngày. Không bỏ chương, không tính xu hay công chăm", () => {
  const g = family()
  const c = g.cat!
  const oldLog = c.log.length
  const initial = structuredClone(g)
  assert.equal(answerVisit(g, 1, 0), false)
  assert.equal(answerVisit(g, 0, 2 as Answer), false)
  assert.ok(answerVisit(g, 0, 1))
  const recorded = structuredClone(g)
  assert.equal(invitation(g), undefined)
  assert.equal(answerVisit(g, 0, 0), false)
  assert.equal(answerVisit(g, 1, 0), false)
  assert.deepEqual(g, recorded)
  assert.equal(c.log.length, oldLog + 1)
  assert.deepEqual(
    { ...g, cat: { ...c, neighbors: undefined, log: [] } },
    { ...initial, cat: { ...initial.cat!, neighbors: undefined, log: [] } },
  )
  c.sitterFrom = 8
  c.sitterUntil = 20
  advance(g, 10)
  const next = resume(g).g
  assert.equal(invitation(next), 1)
  assert.match(chapter(next.cat!, 1).text, /chiếc lá lần trước/)
  assert.ok(answerVisit(next, 1, 0))
  assert.deepEqual(visits(next.cat!), [
    { day: 7, answer: 1 },
    { day: 17, answer: 0 },
  ])
})

test("128 đường đi đều nhớ lời chào, ba món trang trí và màu đèn sau khi tải lại", () => {
  const paths = new Set<string>()
  for (let code = 0; code < 128; code++) {
    let g = family()
    const bits = Array.from({ length: 7 }, (_, i) => ((code >> i) & 1) as Answer)
    for (let i = 0; i <= finale; i++) {
      g.day = 7 + i
      assert.equal(invitation(g), i)
      const text = chapter(g.cat!, i).text
      if (i === 1) assert.match(text, bits[0] ? /chiếc lá/ : /Chớp, chớp/)
      if (i === 3) assert.match(text, bits[2] ? /lông vũ/ : /chặn len/)
      if (i === 5) assert.match(text, bits[4] ? /cánh hoa/ : /nhịp chuông/)
      if (i === finale) {
        assert.match(text, bits[1] ? /chiếc lá/ : /ngôi sao/)
        assert.match(text, bits[3] ? /chiếc nơ/ : /quả len/)
        assert.match(text, bits[5] ? /trăng giấy/ : /cá giấy/)
      }
      assert.ok(answerVisit(g, i, bits[i]))
      g = resume(g).g
      assert.equal(invitation(g), undefined)
      assert.equal(albumSelection(g).current, i === finale)
    }
    g.day++
    assert.equal(invitation(g), undefined)
    assert.equal(festival(g.cat!), bits[6])
    paths.add(g.cat!.log.map((v) => v.text).join("/"))
  }
  assert.equal(paths.size, 128)
})

test("Không thay lượt chơi, ảnh treo của Mực, nội thất hay dấu chân đang tìm ở ô kính", () => {
  const g = family()
  const c = g.cat!
  c.pairPhotos = { playful: 7 }
  assert.ok(playWithMuc(g, 2))
  visitRoom(g, "window")
  followClue(g)
  c.room!.frame = "playful"
  g.decor = { basket: "whale", rug: "koi", owned: ["whale", "koi"] }
  const before = structuredClone(g)
  assert.ok(answerVisit(g, 0, 1))
  assert.deepEqual(c.pairGame, before.cat!.pairGame)
  assert.deepEqual(c.pairPhotos, before.cat!.pairPhotos)
  assert.deepEqual(c.room, before.cat!.room)
  assert.deepEqual(g.decor, before.decor)
  assert.ok(playWithMuc(g, 0))
  assert.ok(playWithMuc(g, 1))
  assert.equal(c.pairPhotos.close, 7)
})

test("Ảnh và lựa chọn đi theo từng bé kể cả khi đặt trùng tên", () => {
  const g = family()
  for (let i = 0; i <= finale; i++) {
    g.day = i + 7
    answerVisit(g, i, 0)
  }
  leave(g, "home", "Cô Lan")
  advance(g, 7)
  adopt(g, 0, "Bắp")
  assert.equal(festival(g.album[0].cat), 0)
  assert.equal(festival(g.cat!), undefined)
  assert.equal(albumSelection(g).current, false)
  g.day += 6
  assert.equal(invitation(g), 0)
  assert.ok(answerVisit(g, 0, 1))
  assert.equal(visits(g.album[0].cat).length, 7)
})

test("Bỏ phần lịch sử sai thứ tự, tiếp tục được từ lần gặp cuối hợp lệ", () => {
  const g = family(12)
  g.cat!.neighbors = [
    { day: 7, answer: 0 },
    { day: 7, answer: 1 },
    { day: 10, answer: 0 },
  ]
  assert.equal(invitation(g), 1)
  assert.ok(answerVisit(g, 1, 1))
  assert.deepEqual(visits(g.cat!), [
    { day: 7, answer: 0 },
    { day: 12, answer: 1 },
  ])
})
