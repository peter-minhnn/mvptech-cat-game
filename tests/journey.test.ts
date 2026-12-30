import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, age, care, newGame, type Game } from "../src/game.ts"
import { journeyFor } from "../src/journeyGame.ts"
import { currentPlot, displayPlant, gardenFor, plantSeed, water } from "../src/gardenGame.ts"
import { greetGuest, takePhoto } from "../src/gardenVisit.ts"
import { restore } from "../src/save.ts"

function home(day = 1) {
  const g = newGame()
  g.day = 32
  adopt(g, 0, "Cam")
  g.day += day - 1
  return g
}
function gift() {
  const g = home(17)
  g.cat!.neighbors = Array.from({ length: 7 }, (_, i) => ({ answer: 0, day: 7 + i }))
  g.cat!.postcard = { read: 16, reply: { ink: "red", day: 17 }, trail: { step: 3, opened: 17 } }
  return g
}
function feed(g: Game) {
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
}
function night(g: Game, first: 0 | 1) {
  feed(g)
  g.cat!.asleep = true
  g.cat!.dream = { night: age(g), step: 3, first }
}
const route = (g: Game) => journeyFor(g)!

test("Hành trình bắt đầu khi ký, dùng tuổi của bé và không ghi thêm dữ liệu", () => {
  assert.equal(journeyFor(newGame()), undefined)
  const g = home()
  const before = structuredClone(g)
  assert.equal(route(g).day, 1)
  assert.equal(route(g).done, 0)
  assert.match(route(g).today.hint, /Ngày 7/)
  assert.equal(route(g).today.action?.panel, "food")
  assert.equal(
    route(g).steps.some((s) => s.action),
    false,
  )
  assert.deepEqual(g, before)
  g.cat!.signed = false
  assert.equal(journeyFor(g), undefined)
  g.cat!.signed = true
  g.cat!.deadline = 3
  assert.equal(journeyFor(g), undefined)
})

test("Lỡ một buổi gặp, tính ngày thư đến từ đêm hội thực tế và giữ từng dấu chân", () => {
  const g = home(7)
  const c = g.cat!
  assert.equal(route(g).today.action?.panel, "neighbors")
  c.neighbors = [{ day: 7, answer: 1 }]
  assert.equal(route(g).today.action?.label, "Xem lại")
  g.day += 10
  assert.match(route(g).today.hint, /Mây.*2\/7/)
  for (let i = 0; i < 5; i++) {
    c.neighbors.push({ day: age(g), answer: 0 })
    g.day++
  }
  assert.equal(route(g).today.action?.label, "Dự đêm hội")
  c.neighbors.push({ day: age(g), answer: 0 })
  assert.equal(route(g).done, 1)
  assert.match(route(g).today.hint, /ngày 25/)
  g.day += 3
  assert.equal(route(g).today.action?.label, "Đọc thư")
  c.postcard = { read: 25 }
  assert.equal(route(g).today.action?.label, "Hồi âm")
  c.postcard.reply = { day: 25, ink: "blue" }
  assert.equal(route(g).today.action?.label, "Tìm quà")
  c.postcard.trail = { step: 2 }
  assert.equal(route(g).today.action?.label, "Tìm tiếp")
  assert.match(route(g).today.hint, /2\/3.*xanh biển/)
  c.postcard.trail = { step: 3, opened: 26 }
  assert.equal(route(g).today.action?.label, "Mở quà")
  assert.equal(route(g).done, 2)
  g.day++
  assert.equal(route(g).done, 3)
})

test("Chăm bé, chờ ngủ và tiếp tục giấc mơ, không mở nhầm trò ban ngày", () => {
  const g = gift()
  const c = g.cat!
  c.missed = 3
  assert.equal(route(g).today.action?.panel, "vet")
  assert.ok(route(g).steps.every((s) => !s.action))
  c.missed = 2
  assert.equal(route(g).today.action?.panel, "play")
  c.missed = 0
  g.coins = 0
  assert.equal(route(g).today.action?.panel, "work")
  g.coins = 100
  for (const [task, label] of [
    ["food", "Cho ăn"],
    ["water", "Thay nước"],
    ["litter", "Dọn cát"],
    ["health", "Kiểm tra"],
    ["play", "Chơi cùng bé"],
  ] as const) {
    assert.equal(route(g).today.action?.label, label)
    care(g, task)
  }
  assert.equal(route(g).today.action?.panel, "sleep")
  c.asleep = true
  assert.equal(route(g).today.action?.label, "Mơ cùng bé")
  c.dream = { night: 17, step: 2, first: 0 }
  assert.equal(route(g).today.action?.label, "Mơ tiếp")
  assert.deepEqual(
    route(g).steps.flatMap((s) => s.action?.panel ?? []),
    ["dream"],
  )
  c.dream.step = 3
  assert.equal(route(g).done, 4)
  assert.equal(route(g).today.action, undefined)
  assert.match(route(g).today.hint, /Sáng mai/)
  advance(g, 1)
  delete c.log.find((entry) => entry.dream)!.path
  assert.equal(route(g).today.action?.flower, "heart")
})

test("Hứng sương, đón khách, chụp ảnh và tìm hạt thứ hai mà vẫn trưng đúng chậu", () => {
  const g = gift()
  night(g, 0)
  advance(g, 1)
  assert.equal(route(g).today.action?.label, "Gieo hạt")
  plantSeed(g, "heart", "peach")
  water(g, "heart", "soil", 4)
  assert.match(route(g).today.hint, /1\/3/)
  for (const drop of [1, 2] as const) water(g, "heart", "soil", drop)
  assert.match(route(g).today.hint, /Sáng mai/)
  feed(g)
  advance(g, 1)
  assert.equal(route(g).today.action?.label, "Hứng sương")
  for (const drop of [1, 2, 4] as const) water(g, "heart", "bud", drop)
  assert.equal(route(g).done, 5)
  assert.equal(route(g).today.action?.label, "Làm quen")
  greetGuest(g, "heart", "head")
  assert.equal(route(g).today.action?.label, "Chụp ảnh")
  takePhoto(g, "heart", "head")
  assert.equal(route(g).done, 6)
  assert.equal(route(g).today.action?.panel, "album")
  assert.match(route(g).today.hint, /Chân Mực/)
  night(g, 1)
  advance(g, 1)
  const target = route(g).today.action!
  assert.equal(target.flower, "paw")
  displayPlant(g, target.flower!, true)
  assert.equal(g.cat!.garden?.preview, "paw")
  assert.equal(currentPlot(g.cat!, gardenFor(g)).flower, "heart")
  plantSeed(g, "paw", "sea")
  assert.equal(g.cat!.garden?.preview, undefined)
  assert.equal(route(g).done, 6)
})

test("Khôi phục trang hành trình trong ngày, bỏ liên kết cũ khi sang ngày hoặc chưa có thư", () => {
  const g = gift()
  const panels = ["book", "journey"]
  const raw = JSON.stringify({ ...g, panels })
  assert.deepEqual(restore(raw, g.date).history, panels)
  assert.deepEqual(restore(raw, g.date + 1).history, [])
  g.cat!.postcard!.reply!.day = 18
  assert.equal(route(g).done, 1)
  assert.equal(route(g).today.action?.label, "Hồi âm")
  assert.equal(route(g).steps[2].action, undefined)
  delete g.cat!.neighbors
  assert.equal(route(g).done, 0)
})
