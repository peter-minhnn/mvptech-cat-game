import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, age, care, newGame, advance, type Game } from "../src/game.ts"
import { answerBell } from "../src/bellStory.ts"
import { knockOrder, finishKnocks, knockRound, paneAt } from "../src/knocks.ts"
import { albumSelection } from "../src/albumPage.ts"
import { restore } from "../src/save.ts"

function family() {
  const g = newGame()
  adopt(g, 0, "Mít")
  g.coins = 500
  for (const path of ["", "1", "11"]) answerBell(g, path, 1)
  return g
}
function play(g: Game, round: number) {
  const day = age(g)
  return finishKnocks(g, day, round, knockOrder("111", day, round))
}
function nextDay(g: Game) {
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
  advance(g, 1)
}
function read(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["book", "bellTrail", "knocks"] }), g.date)
}

test("Mật hiệu theo ngày và nhánh truyện luôn có 3, 4, 5 lượt gõ tách biệt", () => {
  for (let choice = 0; choice < 8; choice++) {
    const path = choice.toString(2).padStart(3, "0")
    for (let day = 1; day < 121; day++) {
      for (let i = 0; i < 3; i++) {
        const order = knockOrder(path, day, i)
        assert.equal(order.length, 3 + i)
        assert.ok(order.every((p, j) => p >= 0 && p < 3 && p !== order[j - 1]))
        assert.deepEqual(order, knockOrder(path, day, i))
        assert.notDeepEqual(order, knockOrder(path, day + 1, i))
      }
    }
  }
})

test("Nhận đúng ô khi thả giữa cửa, bỏ qua khe cửa và thả ra ngoài", () => {
  for (let i = 0; i < 3; i++) {
    assert.equal(paneAt(0.2 + i * 0.3, 0.47), i)
    assert.equal(paneAt(0.2 + i * 0.3, 0.9), undefined)
  }
  for (const x of [-1, 0.35, 0.65, 1.1]) assert.equal(paneAt(x, 0.33), undefined)
})

test("Không ghi nhận chuỗi ngắn, sai, trùng, quá ngày hay khi bé nghỉ", () => {
  const g = family()
  const day = age(g)
  const order = knockOrder("111", day, 0)
  assert.ok(!finishKnocks(g, day, 0, order.slice(0, -1)))
  assert.ok(!finishKnocks(g, day, 0, order.toReversed().concat(0)))
  assert.ok(!finishKnocks(g, day, 0, [2, 2, 2]))
  assert.ok(!play(g, 1))
  assert.ok(play(g, 0))
  assert.ok(!play(g, 0))
  nextDay(g)
  assert.equal(knockRound(g), 1)
  assert.ok(!finishKnocks(g, day, 1, knockOrder("111", day, 1)))
  g.cat!.asleep = true
  assert.ok(!play(g, 1))
  assert.deepEqual(read(g).history, [])
  assert.equal(knockRound(g), 1)
})

test("Lưu vòng qua tải lại, giữ ba ảnh đúng áo và màu lông, không trao trùng", () => {
  let g = family()
  assert.equal(albumSelection(g).current, false)
  const coats = ["calico", "grey", "white", "persian"] as const
  for (const [i, coat] of coats.entries()) {
    g.cat!.coat = coat
    g.cat!.house!.look = i ? "star" : "bow"
    for (let n = 0; n < 3; n++) {
      assert.equal(knockRound(g), n)
      assert.ok(play(g, n))
      const loaded = read(g)
      assert.equal(loaded.history.at(-1), "knocks")
      g = loaded.g
    }
    assert.equal(knockRound(g), 3)
    assert.equal(albumSelection(g).current, true)
    const log = g.cat!.log.length
    assert.ok(!play(g, 2))
    assert.ok(!play(g, 3))
    assert.equal(g.cat!.log.length, log)
    assert.equal(g.cat!.house?.knocks?.photos.length, Math.min(3, i + 1))
    nextDay(g)
  }
  assert.deepEqual(g.cat!.house?.knocks?.photos, [
    { day: 1, coat: "calico", look: "bow" },
    { day: 2, coat: "grey", look: "star" },
    { day: 3, coat: "white", look: "star" },
  ])
  g.album.push({ cat: g.cat!, reason: "home", left: g.day })
  g.cat = null
  assert.equal(read(g).g.album.at(-1)?.cat.house?.knocks?.photos[0].coat, "calico")
})

test("Bỏ ảnh sai, vòng sai và đường dẫn đến trò chơi chưa mở", () => {
  const g = family()
  const h = g.cat!.house!
  h.knocks = {
    day: 1,
    round: 3,
    photos: [
      { coat: "blue", day: 1 },
      { coat: "white", day: 1 },
      { coat: "grey", day: 2 },
    ],
  }
  assert.equal(read(g).g.cat!.house?.knocks?.photos.length, 1)
  h.knocks.round = 9
  assert.equal(read(g).g.cat!.house?.knocks, undefined)
  h.knocks.round = 1
  h.bellTrail!.path = "11"
  assert.ok(!play(g, 1))
  assert.deepEqual(read(g).history, [])
  assert.equal(read(g).g.cat!.house?.knocks, undefined)
})
