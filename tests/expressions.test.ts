import { test } from "node:test"
import assert from "node:assert/strict"
import {
  adopt,
  advance,
  afterExercise,
  care,
  careSigns,
  catPose,
  complete,
  leave,
  needs,
  newGame,
  settle,
} from "../src/game.ts"
import { catFrame } from "../src/pixels.ts"
import { albumSelection } from "../src/albumPage.ts"
import { keepPrint, printFor } from "../src/theatre.ts"
import { restore } from "../src/save.ts"

function setup() {
  const g = newGame()
  adopt(g, 0, "Mơ")
  return g
}

test("Mực Bụng vơi theo hai lần chờ, không đổi phần thưởng và không tự đói sau bữa ba", () => {
  const g = setup()
  const c = g.cat!
  for (const t of ["food", "water", "health", "litter", "play"] as const) care(g, t)
  const stamps = c.stamps
  for (let i = 0; i < 2; i++) {
    const end = c.nextMealAt!
    const snapshot = structuredClone(g)
    assert.deepEqual(
      [200, 180, 135, 90, 45, 1, 0, -1].map((m) => needs(g, end - m * 60000)[0]),
      [100, 100, 90, 80, 70, 61, 60, 60],
    )
    assert.deepEqual(g, snapshot)
    afterExercise(c)
    assert.ok(complete(c))
    assert.equal(needs(g)[0], 60)
    assert.equal(catPose(g), "hungry")
    care(g, "food")
    assert.equal(catPose(g), "thirsty")
    assert.equal(needs(g)[0], 80)
    care(g, "water")
    assert.equal(c.stamps, stamps)
  }
  assert.equal(c.nextMealAt, undefined)
  assert.deepEqual(needs(g, Date.now() + 8 * 3600000), [100, 100, 100, 100])
})
test("Các thước vơi riêng theo giờ chăm, không xóa nhiệm vụ và không phạt bản lưu cũ", () => {
  const g = setup()
  for (const t of ["food", "water", "health", "litter", "play"] as const) care(g, t)
  const later = Date.now() + 90 * 60000
  assert.deepEqual(needs(g, later), [80, 96, 99, 91])
  assert.ok(complete(g.cat!))
  const loaded = restore(JSON.stringify(g))
  assert.deepEqual(needs(loaded.g, later), [80, 96, 99, 91])
  delete g.cat!.caredAt
  assert.deepEqual(needs(g, later), [80, 100, 100, 100])
})

test("Đói, khát, bụi và mệt có thể đi cùng nhau, tự hết sau khi được chăm", () => {
  const g = setup(),
    c = g.cat!
  const cues = careSigns(g)!
  assert.ok(cues.dusty && cues.tired)
  assert.ok(catFrame(catPose(g), 0, -1, undefined, cues).askFromBox)
  g.day = 2
  const pose = catPose(g)
  const frames = Array.from({ length: 90 }, (_, i) => catFrame(pose, i * 100, -1, undefined, cues))
  assert.ok(frames.some((f) => f.droop && f.mouth === 9))
  assert.ok(frames.some((f) => f.dusty && f.washing))
  assert.equal(catFrame(pose, 1700, -1, "eat", cues).droop, false)
  care(g, "litter")
  assert.equal(careSigns(g)?.dusty, false)
  care(g, "food")
  assert.match(careSigns(g)!.description, /Khát/)
  care(g, "water")
  care(g, "health")
  assert.equal(careSigns(g)?.description, "")
  c.asleep = true
  assert.equal(careSigns(g), undefined)
})
test("Chườm lạnh khi ốm, mệt khi vừa về và dịu lại sau khi được nghỉ", () => {
  const g = setup(),
    c = g.cat!
  c.missed = 3
  assert.equal(catPose(g), "sick")
  assert.equal(catFrame("sick", 1600, -1, undefined, careSigns(g)).droop, false)
  care(g, "health")
  assert.ok(careSigns(g)?.tired)
  settle(g, "pillow")
  assert.equal(careSigns(g)?.tired, false)
})
test("Bưu thiếp lưu từng cảnh cùng bộ lông, đèn và phụ kiện kể cả sau khi chuyển nhà", () => {
  const g = setup(),
    c = g.cat!
  c.coat = "tuxedo"
  c.house = { theatre: { cue: 5 }, look: "leaf" }
  const show = c.house.theatre!
  assert.equal(keepPrint(g, 0), false)
  show.cue = 6
  show.lamp = 1
  assert.equal(keepPrint(g, 3), false)
  for (const i of [0, 1, 2, 0]) assert.ok(keepPrint(g, i))
  assert.equal(show.cards?.length, 3)
  show.lamp = 0
  c.house.look = "star"
  c.coat = "ginger"
  assert.ok(keepPrint(g, 2))
  const cards = restore(JSON.stringify(g)).g.cat!.house!.theatre!.cards!
  assert.equal(cards[0].lamp, 0)
  assert.equal(cards[1].lamp, 1)
  assert.equal(cards[1].coat, "tuxedo")
  assert.equal(cards[1].look, "leaf")
  assert.ok(albumSelection(g).current)
  show.cue = 0
  assert.equal(printFor(g, 0), undefined)
  leave(g, "home", "Hà")
  g.album[0].cat.house!.theatre!.cards!.push({ ...cards[0], scene: 999 })
  advance(g, 7)
  adopt(g, 0, "Cam")
  const next = restore(JSON.stringify(g)).g
  assert.deepEqual(next.album[0].cat.house!.theatre!.cards, cards)
  assert.equal(albumSelection(next).current, false)
})
test("Bỏ ảnh hỏng và ảnh trùng, vẫn giữ cảnh đang chơi", () => {
  const g = setup(),
    c = g.cat!
  c.house = { theatre: { cue: 6, lamp: 0 } }
  const card = printFor(g, 0)!
  c.house.theatre!.cards = [
    { ...card, scene: -1 },
    { ...card, day: 15 },
    card,
    card,
    { ...card, scene: 3 },
  ]
  const show = restore(JSON.stringify(g)).g.cat!.house!.theatre!
  assert.equal(show.cue, 6)
  assert.equal(show.cards?.length, 1)
  assert.equal(show.cards?.[0].scene, 0)
})
