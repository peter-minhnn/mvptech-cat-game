import assert from "node:assert/strict"
import { test } from "node:test"
import { adopt, advance, care, newGame, settle } from "../src/game.ts"
import { aim, checkpoint, duration, newMatch, shoal, tick } from "../src/play.ts"
import { catFrame, sameFrame } from "../src/pixels.ts"
import { restore } from "../src/save.ts"
import { answerStory, storyFor } from "../src/events.ts"
import { fishName } from "../src/boatState.ts"

function family() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.day = 10
  const c = g.cat!
  c.taste = { first: "tuna", favorite: "chicken", found: 7 }
  c.lunch = { flavor: "tuna", day: 9, slide: 100 }
  c.boat = {
    distance: 100,
    read: true,
    reply: "star",
    strokes: [1, 2, 1, 2, 1],
    best: 7,
    photo: { day: 10, coat: "calico", wish: "travel" },
  }
  return g
}

test("Ba thư chờ ngày trống, nhớ tên, món tủ và điều ước sau khi tải lại", () => {
  for (const answer of [0, 1] as const) {
    const g = family()
    const c = g.cat!
    g.day = 11
    assert.equal(storyFor(g)!.letter, undefined)
    g.day = 12
    assert.match(storyFor(g)!.text, /ngôi sao/)
    answerStory(g, answer)
    answerStory(g, answer)
    assert.equal(fishName(c), answer ? "Vây" : "Bọt")
    assert.equal(storyFor(g)!.letter, 1)
    g.day = 14
    assert.equal(storyFor(g)!.letter, undefined)
    g.day = 17
    assert.equal(storyFor(g)!.letter, 2)
    assert.match(storyFor(g)!.text, /Vây|Bọt/)
    assert.match(storyFor(g)!.choices[0][1], /hạt gà/)
    answerStory(g, answer)
    const { g: h } = restore(JSON.stringify(g), g.date)
    h.day = 20
    assert.match(storyFor(h)!.text, answer ? /sóng xanh/ : /tô hạt/)
    assert.match(storyFor(h)!.text, /đi thật xa/)
    answerStory(h, answer)
    assert.deepEqual(h.cat!.boat!.letters, [12, 17, 20])
    assert.equal(storyFor(h)!.letter, 3)
    assert.equal(h.cat!.log.length, c.log.length + 1)
    h.day = 22
    assert.equal(storyFor(h), undefined)
    assert.equal(h.coins, g.coins)
    assert.deepEqual(h.cat!.tasks, [])
  }
})

test("Không giao thư lúc bé bệnh, không mất ảnh khi dữ liệu ngày đọc hỏng", () => {
  const g = family(),
    c = g.cat!
  g.day = 12
  c.missed = 3
  assert.equal(storyFor(g), undefined)
  care(g, "health")
  answerStory(g, 1)
  for (const value of [[12, 12], [12, 9], [15], [7], { bad: 0 }, [11]]) {
    const h = structuredClone(g)
    Object.assign(h.cat!.boat!, { letters: value })
    const boat = restore(JSON.stringify(h), g.date).g.cat!.boat!
    assert.equal(boat.letters, undefined)
    assert.deepEqual(boat.photo, c.boat!.photo)
  }
})

test("Sau khám chỉ ghi chuyện bữa ăn một lần khi đủ hai tô, không thu lại phí", () => {
  for (const kind of ["routine", "hungry", "pillow", "blanket"] as const) {
    const g = family(),
      c = g.cat!
    if (kind !== "routine") c.missed = 5
    const old = c.vetDue
    care(g, "health")
    care(g, "health")
    assert.equal(c.vetDue, old + (kind === "routine" ? 0 : 250))
    care(g, "water")
    if (kind !== "hungry") care(g, "food")
    if (kind === "blanket" || kind === "pillow") settle(g, kind)
    const h = restore(JSON.stringify(g), g.date).g
    assert.equal(!!h.cat!.recovering, kind !== "routine")
    advance(h, 2)
    assert.equal(h.cat!.recovering, undefined)
    const notes = h.cat!.log.filter((n) => n.recovery)
    if (kind === "routine" || kind === "hungry") assert.equal(notes.length, 0)
    else {
      assert.equal(notes.length, 1)
      assert.equal(notes[0].day, 11)
      assert.match(notes[0].text, kind === "pillow" ? /chiếc gối/ : /tấm khăn/)
    }
  }
})

test("Cá có sọc không phụ thuộc màu, giữ vị trí khi vồ và chỉ tính điểm một lần", () => {
  const colors = new Set<boolean>()
  for (const still of [true, false])
    for (let seed = 0; seed < 24; seed++) {
      const m = newMatch("fish", seed)
      tick(m, 420)
      const row = shoal(m, still)
      const striped = row.filter((f) => f.striped)
      assert.equal(striped.length, 1)
      colors.add(striped[0].warm)
      const f = row.find((t) => !t.striped)!
      aim(m, [f.x, f.y], still)
      tick(m, 600)
      assert.equal(m.score, 0)
      tick(m, 600)
      const next = shoal(m, still)
      const t = next.find((a) => a.striped)!
      aim(m, [t.x, t.y], still)
      tick(m, 200)
      assert.deepEqual(shoal(m, still), next)
      const h = structuredClone(m)
      tick(h, 500)
      aim(h, [t.x, t.y], still)
      assert.equal(h.score, 1)
      assert.deepEqual(shoal(h, still), next)
    }
  assert.equal(colors.size, 2)
})

test("Kết thúc vồ cá mở bữa sau một lần và giữ kỷ lục", () => {
  const g = family(),
    c = g.cat!
  care(g, "food")
  care(g, "water")
  c.match = newMatch("fish", 4)
  const end = { ...c.match, score: 4, elapsed: duration }
  checkpoint(g, end)
  checkpoint(g, end)
  assert.equal(c.records!.fish, 4)
  assert.deepEqual(c.refill, { round: 2, food: false, water: false })
  assert.ok(c.tasks.includes("play"))
})

test("Bé nghiêng đầu về từng tô, chỉ vẽ lại khi khung pixel thay đổi", () => {
  const eat = catFrame("normal", 400, -1, "eat")
  const sip = catFrame("normal", 400, -1, "sip")
  assert.ok(eat.lean < 0 && sip.lean > 0)
  assert.equal(sameFrame(eat, sip), false)
  assert.equal(sameFrame(eat, { ...eat }), true)
  assert.equal(sameFrame(eat, { ...eat, blink: true }), false)
  assert.equal(sameFrame(catFrame("normal", 1700), catFrame("normal", 1700, -1, "sip")), true)
})
