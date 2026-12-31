import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, age, care, leave, newGame, type Game } from "../src/game.ts"
import {
  currentPlot,
  displayPlant,
  gardenFor,
  plantSeed,
  plotsFor,
  sillFor,
  water,
} from "../src/gardenGame.ts"
import type { Flower, Pot } from "../src/garden.ts"
import type { PawInk } from "../src/postcard.ts"
import { restore } from "../src/save.ts"
import { greetGuest, guestFor, takePhoto } from "../src/gardenVisit.ts"
import { hangOrnament, letterFor } from "../src/gardenMail.ts"

function sleep(g: Game, first: 0 | 1, step: 1 | 2 | 3 = 3) {
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
  g.cat!.asleep = true
  g.cat!.dream = { night: age(g), step, first }
  advance(g, 1)
}
function morning(ink: PawInk = "blue", first: 0 | 1 = 0, step: 1 | 2 | 3 = 3) {
  const g = newGame()
  g.day = 11
  adopt(g, 0, "Bắp")
  g.day += 16
  g.cat!.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: i + 7, answer }))
  g.cat!.postcard = { read: 16, reply: { day: 17, ink }, trail: { step: 3, opened: 17 } }
  sleep(g, first, step)
  return g
}
function resume(g: Game, later = 0) {
  return restore(JSON.stringify({ ...g, panels: ["book", "garden"] }), g.date + later)
}
function collect(g: Game, flower: Flower, stage: "soil" | "bud") {
  for (const drop of [4, 1, 2] as const) assert.equal(water(g, flower, stage, drop), true)
}

function flowersReady() {
  const g = morning("red")
  plantSeed(g, "heart", "sea")
  collect(g, "heart", "soil")
  sleep(g, 1)
  collect(g, "heart", "bud")
  plantSeed(g, "paw", "peach")
  collect(g, "paw", "soil")
  sleep(g, 1)
  collect(g, "paw", "bud")
  return g
}

test("Thư mời theo đúng khách, chỗ đậu và thứ tự chụp dù cùng ngày", () => {
  const g = flowersReady()
  const c = g.cat!
  const read = () => letterFor(c, gardenFor(g))
  assert.equal(read(), undefined)
  assert.equal(hangOrnament(g, "fish"), false)
  greetGuest(g, "paw", "flower")
  assert.equal(read(), undefined)
  takePhoto(g, "paw", "flower")
  const first = read()!
  assert.match(first.text, /Sẻ Nâu đậu trên hoa Dấu nắng/)
  assert.match(first.hint, /Bướm Mơ.*Tim đào/)
  assert.equal(first.together, false)
  assert.equal(hangOrnament(g, "fish"), true)
  assert.equal(hangOrnament(g, "fish"), false)
  assert.equal(hangOrnament(g, "bell"), true)
  displayPlant(g, "heart")
  greetGuest(g, "heart", "head")
  takePhoto(g, "heart", "head")
  assert.equal(read()!.text, first.text)
  assert.equal(read()!.together, true)
  assert.equal(sillFor(c, gardenFor(g)), "bell")
  assert.equal(c.log.filter((e) => e.text.startsWith("Thư mời từ khu vườn")).length, 1)
  const restored = resume(g).g
  assert.equal(sillFor(restored.cat!, gardenFor(restored)), "bell")
  assert.deepEqual(letterFor(restored.cat!, gardenFor(restored)), read())
})

test("Thư tự đến với ảnh cũ, chỉ treo khi bé thức, không dùng vật sai hoặc ảnh hỏng", () => {
  const g = morning()
  plantSeed(g, "sun", "peach")
  collect(g, "sun", "soil")
  sleep(g, 0)
  collect(g, "sun", "bud")
  greetGuest(g, "sun", "head")
  takePhoto(g, "sun", "head")
  const c = g.cat!
  delete c.garden!.firstPhoto
  const letter = letterFor(c, gardenFor(g))!
  assert.match(letter.text, /Bướm Mơ đậu trên đầu Bắp/)
  assert.match(letter.hint, /Sẻ Nâu.*Mây hồng/)
  c.asleep = true
  assert.equal(hangOrnament(g, "bell"), false)
  c.asleep = false
  assert.equal(hangOrnament(g, "constructor" as "bell"), false)
  Object.assign(c.garden!, { sill: "bad" })
  assert.equal(sillFor(c, gardenFor(g)), undefined)
  assert.equal(hangOrnament(g, "bell"), true)
  c.garden!.plots.sun!.visit!.photo!.day = 99
  assert.equal(sillFor(c, gardenFor(g)), undefined)
  assert.equal(letterFor(c, gardenFor(g)), undefined)
})

test("Khách theo loài hoa, chỉ đến chậu đang trưng khi hoa nở và bé có thể chơi", () => {
  assert.deepEqual(
    (["sun", "cloud", "heart", "paw"] as const).map((f) => guestFor(f).name),
    ["Bướm Mơ", "Sẻ Nâu", "Bướm Mơ", "Sẻ Nâu"],
  )
  const g = morning()
  assert.equal(greetGuest(g, "sun", "head"), false)
  plantSeed(g, "sun", "sea")
  collect(g, "sun", "soil")
  assert.equal(greetGuest(g, "sun", "head"), false)
  sleep(g, 1)
  assert.equal(greetGuest(g, "sun", "head"), false)
  collect(g, "sun", "bud")
  for (const change of [
    { asleep: true },
    { missed: 2 },
    { signed: false },
    { deadline: 55 },
    { postcard: undefined },
  ]) {
    const copy = structuredClone(g)
    Object.assign(copy.cat!, change)
    assert.equal(greetGuest(copy, "sun", "flower"), false)
    assert.equal(takePhoto(copy, "sun", "head"), false)
  }
  assert.equal(greetGuest(flowersReady(), "heart", "head"), false)
})

test("Đổi chỗ trước khi chụp, ảnh giữ màu lông và chỉ ghi một chuyện cho mỗi chậu", () => {
  const g = flowersReady()
  const c = g.cat!
  c.coat = "black"
  const control = structuredClone(g)
  assert.equal(takePhoto(g, "paw", "head"), false)
  assert.equal(greetGuest(g, "paw", "head"), true)
  assert.equal(greetGuest(g, "paw", "flower"), true)
  assert.equal(takePhoto(g, "paw", "head"), false)
  assert.equal(takePhoto(g, "paw", "flower"), true)
  assert.equal(greetGuest(g, "paw", "head"), false)
  assert.equal(takePhoto(g, "paw", "flower"), false)
  assert.equal(displayPlant(g, "heart"), true)
  assert.equal(greetGuest(g, "heart", "head"), true)
  assert.equal(takePhoto(g, "heart", "head"), true)
  assert.deepEqual(
    c.log.slice(0, 2).map((e) => e.text.split(" ghé")[0]),
    ["Bướm Mơ", "Sẻ Nâu"],
  )
  const later = resume(g).g
  later.cat!.coat = "grey"
  leave(later, "home", "Thảo")
  advance(later, 7)
  adopt(later, 0, "Bắp")
  const old = plotsFor(later.album[0].cat, 20)
  assert.deepEqual(
    old.map((p) => p.plant!.visit),
    ["head", "flower"].map((perch) => ({ perch, day: 20, photo: { day: 20, coat: "black" } })),
  )
  assert.deepEqual(gardenFor(later), [])
  delete c.garden
  delete control.cat!.garden
  c.log.splice(0, 2)
  assert.deepEqual(g, control)
})

test("Chụp tiếp sau một tuần và bỏ qua dữ liệu khách sai ngày, sai màu lông", () => {
  const g = flowersReady()
  greetGuest(g, "paw", "head")
  g.cat!.sitterFrom = g.day
  g.cat!.sitterUntil = g.day + 6
  const later = resume(g, 7).g
  assert.equal(takePhoto(later, "paw", "head"), true)
  const visit = later.cat!.garden!.plots.paw!.visit!
  assert.equal(visit.day, 20)
  assert.equal(visit.photo!.day, 27)
  for (const bad of [{ day: 19 }, { day: 28 }, { coat: "unknown" }]) {
    const copy = structuredClone(later)
    Object.assign(copy.cat!.garden!.plots.paw!.visit!.photo!, bad)
    assert.equal(gardenFor(copy)[1].plant!.visit!.photo, undefined)
  }
  visit.day = 19
  assert.equal(gardenFor(later)[1].plant!.visit, undefined)
  assert.equal(gardenFor(later)[1].stage, "bloom")
})

test("Mỗi kết thúc mở đúng một hạt theo tuổi bé, kể cả lời kể từ v1.9", () => {
  for (const [ink, first, flower] of [
    ["blue", 0, "sun"],
    ["blue", 1, "cloud"],
    ["red", 0, "heart"],
    ["red", 1, "paw"],
  ] as const) {
    const g = morning(ink, first)
    const story = g.cat!.log.find((e) => e.dream)!
    assert.equal(story.path, first)
    delete story.path
    assert.deepEqual(resume(g).history, ["book", "garden"])
    assert.deepEqual(
      gardenFor(resume(g).g).map((p) => p.flower),
      [flower],
    )
    sleep(g, first)
    assert.deepEqual(
      gardenFor(g).map((p) => [p.flower, p.day, p.stage]),
      [[flower, 18, "seed"]],
    )
  }
})

test("Không mở vườn từ giấc mơ dở, lời kể sai ngày hoặc khi bé không thể gặp bạn", () => {
  const g = morning()
  const story = g.cat!.log.find((e) => e.dream)!
  for (const change of [
    { asleep: true },
    { missed: 2 },
    { signed: false },
    { deadline: 29 },
    { postcard: undefined },
    { log: [] },
    ...[
      { day: 17 },
      { day: 19 },
      { dream: false },
      { path: undefined, text: "Đêm qua • ..." },
      { path: 4 },
    ].map((fields) => ({ log: [{ ...story, ...fields }] })),
  ]) {
    const copy = structuredClone(g)
    Object.assign(copy.cat!, change)
    assert.deepEqual(gardenFor(copy), [])
    assert.deepEqual(resume(copy).history, [])
    assert.equal(plantSeed(copy, "sun", "sea"), false)
  }
  assert.deepEqual(gardenFor(morning("blue", 1, 2)), [])
  assert.equal(plantSeed(g, "paw", "peach"), false)
  assert.equal(plantSeed(g, "sun", "invalid" as Pot), false)
  assert.equal(g.cat!.garden, undefined)
})

test("Giữ từng giọt, không tưới trùng hay nở ngay, một tuần sau vẫn có thể chăm tiếp", () => {
  const g = morning()
  assert.equal(plantSeed(g, "sun", "honey"), true)
  assert.equal(plantSeed(g, "sun", "peach"), false)
  assert.equal(water(g, "sun", "soil", 2), true)
  assert.equal(water(g, "sun", "soil", 2), false)
  assert.equal(water(g, "sun", "bud", 1), false)
  assert.equal(water(g, "sun", "soil", 3 as 1), false)
  const saved = resume(g).g
  assert.deepEqual(gardenFor(saved)[0].plant, { planted: 18, pot: "honey", drops: 2 })
  water(saved, "sun", "soil", 1)
  water(saved, "sun", "soil", 4)
  assert.equal(gardenFor(saved)[0].stage, "sprout")
  assert.equal(water(saved, "sun", "soil", 1), false)
  assert.equal(water(saved, "sun", "bud", 1), false)
  saved.cat!.sitterFrom = saved.day
  saved.cat!.sitterUntil = saved.day + 6
  const { g: later, history } = resume(saved, 7)
  assert.deepEqual(history, [])
  assert.equal(gardenFor(later)[0].stage, "bud")
  const control = structuredClone(later)
  collect(later, "sun", "bud")
  assert.equal(water(later, "sun", "bud", 2), false)
  const plot = gardenFor(resume(later).g)[0]
  assert.equal(plot.stage, "bloom")
  assert.deepEqual(plot.plant, { planted: 18, pot: "honey", watered: 18, bloom: 25, drops: 0 })
  const entry = later.cat!.log.shift()!
  assert.match(entry.text, /Sao mật nở/)
  assert.equal(entry.day, 25)
  delete later.cat!.garden
  delete control.cat!.garden
  assert.deepEqual(later, control)
})

test("Hai chậu độc lập, đổi chậu trưng bên cửa sổ và không gieo lại khi mơ cùng lối", () => {
  const g = morning("red", 1)
  plantSeed(g, "paw", "honey")
  collect(g, "paw", "soil")
  sleep(g, 0)
  assert.equal(displayPlant(g, "heart"), false)
  assert.equal(plantSeed(g, "heart", "sea"), true)
  water(g, "heart", "soil", 2)
  collect(g, "paw", "bud")
  assert.equal(displayPlant(g, "heart"), true)
  sleep(g, 1)
  const next = resume(g).g
  const plots = gardenFor(next)
  assert.deepEqual(
    plots.map((p) => [p.flower, p.day, p.stage, p.plant!.pot, p.plant!.drops]),
    [
      ["paw", 18, "bloom", "honey", 0],
      ["heart", 19, "soil", "sea", 2],
    ],
  )
  assert.equal(currentPlot(next.cat!, plots).flower, "heart")
  assert.equal(plantSeed(next, "paw", "peach"), false)
  assert.equal(next.cat!.log.filter((e) => e.text.includes("Dấu nắng nở")).length, 1)
})

test("Dữ liệu chậu hỏng không làm mất hạt hay nhận hoa trước ngày", () => {
  const g = morning()
  plantSeed(g, "sun", "sea")
  const plant = g.cat!.garden!.plots.sun!
  for (const patch of [{ planted: 17 }, { planted: 19 }, { pot: "constructor" }, { pot: ["sea"] }]) {
    const copy = structuredClone(g)
    Object.assign(copy.cat!.garden!.plots.sun!, patch)
    assert.equal(gardenFor(resume(copy).g)[0].stage, "seed")
    assert.equal(plantSeed(copy, "sun", "peach"), true)
  }
  Object.assign(plant, { watered: 19, bloom: 20, drops: 9 })
  assert.deepEqual(gardenFor(g)[0].plant, { pot: "sea", planted: 18, drops: 0 })
  Object.assign(plant, { watered: 18, bloom: 18 })
  assert.equal(gardenFor(g)[0].stage, "sprout")
})

test("Hoa đi cùng Album của bé cũ, bé mới trùng tên có vườn riêng", () => {
  const g = morning("blue", 1)
  plantSeed(g, "cloud", "peach")
  collect(g, "cloud", "soil")
  sleep(g, 1)
  collect(g, "cloud", "bud")
  leave(g, "home", "Thảo")
  advance(g, 7)
  adopt(g, 0, "Bắp")
  assert.deepEqual(gardenFor(g), [])
  const memory = g.album[0]
  const [plot] = plotsFor(memory.cat, memory.left - memory.cat.arrival + 1)
  assert.equal(plot.flower, "cloud")
  assert.equal(plot.plant!.bloom, 19)
})
