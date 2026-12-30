import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, age, care, newGame } from "../src/game.ts"
import { answerStory, favouriteGame, storyFor, windowCharm } from "../src/events.ts"
import { restore } from "../src/save.ts"

test("Hai nhánh của 19 chuyện đầu và các thư sau tháng đầu đều có hồi âm", () => {
  for (const answer of [0, 1] as const) {
    const g = newGame()
    g.coins = 10000
    adopt(g, answer, "Mơ")
    const c = g.cat!
    for (let day = 1; day <= 61; day++) {
      const chapter = storyFor(g)
      if (chapter) {
        assert.doesNotMatch(chapter.text, /undefined/)
        const before = structuredClone(g)
        answerStory(g, answer)
        assert.equal(c.choices?.[day], answer)
        assert.equal(c.eventDone, g.day)
        assert.equal(c.log.length, before.cat!.log.length + 1)
        assert.ok(c.log[0].text.includes(chapter.choices[answer][1]))
        assert.equal(c.bond, before.cat!.bond)
        assert.equal(g.coins, before.coins)
        assert.deepEqual(c.tasks, [])
        const saved = restore(JSON.stringify({ ...g, panels: ["story"] }))
        assert.deepEqual(saved.history, ["story"])
        answerStory(saved.g, answer === 0 ? 1 : 0)
        assert.deepEqual(saved.g, g)
      }
      if (day === 2) assert.match(chapter!.text, answer ? /khăn sọc/ : /chiếc hộp/)
      if (day === 5) assert.equal(favouriteGame(c), answer ? "Rình sau hộp" : "Lăn bóng vải")
      if (day === 21) assert.match(chapter!.text, answer ? /Bức vẽ/ : /ảnh hai bé/)
      if (day === 28) assert.match(chapter!.text, answer ? /khăn/ : /quả bóng/)
      if (day === 30) assert.equal(Object.keys(c.choices!).length, 19)
      if (day === 36) assert.match(chapter!.title, answer ? /Trang sổ/ : /Đốm/)
      if (day === 41) assert.match(chapter!.text, answer ? /đồ chơi/ : /tô thức ăn/)
      for (const task of ["health", "food", "water", "litter", "play"] as const) care(g, task)
      advance(g, 1)
    }
    assert.equal(c.bond, 61)
    assert.equal(c.stamps, 61)
  }
})

test("Kỷ vật giữ đủ tám cách kết hợp và hồi âm nhắc đúng món quà", () => {
  const choices = [0, 1] as const
  for (const shape of choices)
    for (const ribbon of choices)
      for (const pendant of choices) {
        const g = newGame()
        adopt(g, 0, "Bơ")
        assert.equal(windowCharm(g.cat!), undefined)
        g.day = 6
        answerStory(g, shape)
        g.day = 9
        assert.match(storyFor(g)!.text, shape ? /ngôi sao giấy/ : /chú cá giấy/)
        answerStory(g, ribbon)
        g.day = 13
        assert.match(storyFor(g)!.text, ribbon ? /nơ xanh/ : /nơ đỏ/)
        answerStory(g, pendant)
        assert.deepEqual(windowCharm(restore(JSON.stringify(g)).g.cat!), { shape, ribbon, pendant })
      }
})

test("Bỏ lỡ thư trước vẫn nhận được quà của Mực, không tự ghi lựa chọn vào ngày đã qua", () => {
  for (const day of [9, 13]) {
    const g = newGame()
    adopt(g, 0, "Bơ")
    g.day = day
    assert.match(storyFor(g)!.text, /ngôi sao giấy/)
    answerStory(g, 0)
    assert.equal(windowCharm(g.cat!)?.shape, 1)
    assert.deepEqual(g.cat!.choices, { [day]: 0 })
  }
})

test("Ưu tiên chăm mèo đang dỗi, ốm hoặc ngủ. Mèo chờ đón tính chuyện từ ngày ký", () => {
  const g = newGame()
  adopt(g, 2, "Bông")
  advance(g, 4)
  assert.equal(age(g), 1)
  assert.equal(storyFor(g), undefined)
  const c = g.cat!
  c.signed = true
  assert.match(storyFor(g)!.text, /bốn ngày/)
  c.asleep = true
  assert.equal(storyFor(g), undefined)
  c.asleep = false
  c.missed = 2
  answerStory(g, 1)
  assert.equal(c.choices, undefined)
  c.missed = 3
  assert.equal(storyFor(g), undefined)
  care(g, "health")
  answerStory(g, 0)
  assert.equal(c.eventDone, 5)
  assert.equal(c.choices?.[1], 0)
})
