import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, care, leave, newGame } from "../src/game.ts"
import { boatPage, canSail } from "../src/boatState.ts"
import {
  launchBoat,
  letter,
  wave,
  readBoat,
  sendDrawing,
  paddle,
  restartRace,
  lightLantern,
} from "../src/boatGame.ts"
import { restore } from "../src/save.ts"
import { albumSelection } from "../src/albumPage.ts"

function ready() {
  const g = newGame()
  adopt(g, 0, "Mận")
  g.day = 10
  const c = g.cat!
  c.coat = "calico"
  for (const task of ["food", "water", "health", "litter", "play"] as const) care(g, task)
  c.taste = { first: "tuna", favorite: "tuna", found: 7 }
  c.lunch = { flavor: "tuna", slide: 100, day: 9 }
  return g
}
function racing() {
  const g = ready()
  launchBoat(g)
  wave(g, 50)
  wave(g, 50)
  readBoat(g)
  sendDrawing(g, "fish")
  return g
}

test("Thư chỉ đến sau bữa trưa và đợi bé thức, khỏe, đã ký giấy", () => {
  const g = ready()
  const c = g.cat!
  assert.equal(canSail(g), true)
  for (const change of [
    { lunch: undefined },
    { lunch: { slide: 43 } },
    { lunch: { ...c.lunch, day: 10 } },
    { signed: false },
    { asleep: true },
    { deadline: 12 },
    { missed: 2 },
  ]) {
    const h = structuredClone(g)
    Object.assign(h.cat!, change)
    assert.equal(launchBoat(h), false)
    assert.equal(h.cat!.boat, undefined)
  }
  assert.match(letter(c), /Trán/)
  c.lunch!.flavor = "chicken"
  assert.match(letter(c), /tô xanh/)
  assert.deepEqual(restore(JSON.stringify(g), g.date).g.cat!.lunch, c.lunch)
})

test("Thả thuyền và đẩy sóng qua ngày, gửi hình một lần, giữ xu cùng nhiệm vụ", () => {
  const g = ready()
  const c = g.cat!
  const before = structuredClone(c)
  assert.ok(launchBoat(g))
  assert.equal(launchBoat(g), false)
  for (const push of [-20, 0, NaN, Infinity]) assert.equal(wave(g, push), false)
  assert.ok(wave(g, 31))
  assert.equal(c.boat!.distance, 32)
  assert.equal(readBoat(g), false)
  const { g: h, history } = restore(JSON.stringify({ ...g, panels: ["boat"] }), g.date + 1)
  assert.deepEqual(history, [])
  assert.equal(h.cat!.boat!.distance, 32)
  assert.ok(wave(h, 1000))
  assert.equal(h.cat!.boat!.distance, 82)
  assert.ok(wave(h, 1))
  assert.equal(h.cat!.boat!.distance, 100)
  assert.equal(wave(h, 15), false)
  assert.equal(sendDrawing(h, "fish"), false)
  assert.ok(readBoat(h))
  assert.equal(readBoat(h), false)
  assert.ok(sendDrawing(h, "star"))
  assert.equal(sendDrawing(h, "fish"), false)
  assert.equal(h.cat!.boat!.reply, "star")
  assert.equal(h.cat!.log.filter((m) => m.text.includes("Chiếc thuyền giấy")).length, 1)
  assert.equal(h.coins, g.coins)
  assert.deepEqual(c.tasks, before.tasks)
  assert.equal(c.bond, before.bond)
})

test("Năm nhịp, không cộng đúp, đua thua vẫn được thả đèn, kỷ lục chỉ tăng", () => {
  const g = racing()
  const c = g.cat!,
    before = structuredClone(g)
  assert.equal(boatPage(c), "regatta")
  assert.equal(lightLantern(g, "home"), false)
  assert.equal(restartRace(g), false)
  for (const value of [0, -1, 4, NaN, 2.5]) assert.equal(paddle(g, 0, value), false)
  for (let i = 0; i < 5; i++) {
    assert.ok(paddle(g, i, 1))
    assert.equal(paddle(g, i, 2), false)
  }
  assert.equal(paddle(g, 5, 3), false)
  assert.equal(boatPage(c), "lantern")
  assert.ok(lightLantern(g, "travel"))
  assert.ok(!lightLantern(g, "home"))
  for (const value of [3, 2]) {
    assert.ok(restartRace(g))
    for (let i = 0; i < 5; i++) assert.ok(paddle(g, i, value))
    assert.equal(c.boat!.best, 15)
  }
  assert.equal(c.log.length, before.cat!.log.length + 2)
  assert.equal(g.coins, before.coins)
  assert.deepEqual(c.tasks, before.cat!.tasks)
  assert.equal(c.bond, before.cat!.bond)
  assert.deepEqual(c.boat!.photo, { day: 10, coat: "calico", wish: "travel" })
})

test("Đổi mèo, giữ thư, ảnh và màu lông của bé cũ trong Album", () => {
  const g = racing()
  for (let i = 0; i < 5; i++) paddle(g, i, 2)
  lightLantern(g, "home")
  const photo = structuredClone(g.cat!.boat!.photo)
  g.cat!.coat = "black"
  leave(g, "home", "Mai")
  g.day = g.next
  adopt(g, 0, "Mận")
  const { g: h } = restore(JSON.stringify(g), g.date)
  assert.equal(h.cat!.boat, undefined)
  assert.deepEqual(albumSelection(h).memory!.cat.boat!.photo, photo)
  assert.equal(h.album[0].cat.boat!.reply, "fish")
  assert.equal(photo!.coat, "calico")
})

test("Khôi phục đúng cảnh, chặn mở sớm và chỉ bỏ phần bản lưu không hợp lệ", () => {
  const g = racing()
  const trip = g.cat!.boat!
  const load = (panels = ["boat", "regatta"]) => restore(JSON.stringify({ ...g, panels }), g.date)
  paddle(g, 0, 2)
  assert.deepEqual(load(["lantern"]).history, [])
  assert.deepEqual(load().history, ["boat", "regatta"])
  assert.deepEqual(load().g.cat!.boat, trip)
  trip.strokes = [9, 0]
  assert.deepEqual(load().g.cat!.boat!.strokes, [])
  trip.strokes = [3, 3, 3, 3, 3]
  trip.photo = { wish: "home", coat: "black", day: 11 }
  assert.equal(load().g.cat!.boat!.best, 15)
  assert.equal(load().g.cat!.boat!.photo, undefined)
  trip.distance = 50
  assert.deepEqual(load().history, [])
  assert.deepEqual(load(["boat"]).history, ["boat"])
  assert.deepEqual(load().g.cat!.boat, { distance: 50, strokes: [] })
  trip.distance = -1
  assert.equal(load().g.cat!.boat, undefined)
  assert.deepEqual(load().g.cat!.lunch, g.cat!.lunch)
})
