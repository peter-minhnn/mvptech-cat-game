import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, leave, newGame, remember, type Game } from "../src/game.ts"
import { storyFor } from "../src/events.ts"
import { catFrame } from "../src/pixels.ts"
import {
  canExplore,
  followClue,
  hangPhoto,
  invitation,
  idleVisit,
  leadTo,
  momentAt,
  outing,
  personality,
  photos,
  sky,
  spots,
  steps,
  visitRoom,
  type Place,
} from "../src/room.ts"
import { restore } from "../src/save.ts"

function home(origin = 0) {
  const g = newGame()
  adopt(g, origin, "Mít")
  return g
}

test("Bé chọn nắng, đồ chơi và hơi tay theo thời tiết, thói quen và độ thân", () => {
  const g = home()
  const c = g.cat!
  c.tasks = ["food", "water", "health", "litter"]
  const plan = (weather = sky(1, 11)) => [1, 4, 8].map((turn) => idleVisit(g, weather, turn))
  c.bond = 9
  assert.deepEqual(plan(), ["sunbath", "seek", undefined])
  assert.deepEqual(plan(sky(1, 22)), [undefined, "seek", undefined])
  c.bond = 10
  assert.deepEqual(plan(), ["nuzzle", "seek", "sunbath"])
  assert.deepEqual(plan(sky(3, 11)), ["nuzzle", "seek", undefined])
  c.habits = ["playful", "playful"]
  assert.deepEqual(plan(sky(1, 17)), ["seek", "sunbath", "nuzzle"])
  assert.deepEqual(plan(sky(6, 11)), [undefined, undefined, undefined])
  assert.equal(idleVisit(g, sky(1, 11), 0), undefined)
  assert.equal(idleVisit(g, sky(1, 11), 13), "seek")
})

test("Bé dừng làm nũng khi còn việc cần chăm, không tự tính lượt chơi", () => {
  const g = home()
  const c = g.cat!
  c.bond = 30
  const ready = () => idleVisit(g, sky(1, 10), 1)
  c.tasks = ["food", "health"]
  assert.equal(ready(), undefined)
  c.tasks.push("water")
  assert.equal(ready(), undefined)
  c.tasks.push("litter")
  const before = JSON.stringify(g)
  assert.equal(ready(), "nuzzle")
  assert.equal(JSON.stringify(g), before)
  c.asleep = true
  assert.equal(ready(), undefined)
  c.asleep = false
  c.rest = "ready"
  assert.equal(ready(), undefined)
  delete c.rest
  c.refill = { round: 2, food: false, water: true }
  assert.equal(ready(), undefined)
})

test("Bé ưu tiên bữa ăn, chỉ rủ chơi khi khỏe và còn muốn chơi", () => {
  const g = home()
  const c = g.cat!
  assert.equal(leadTo(g, false), undefined) // still hiding in the box
  g.day = 10
  assert.equal(leadTo(g, true), "bowl")
  c.tasks = ["food"]
  assert.equal(leadTo(g, false), "bowl")
  c.tasks.push("water")
  assert.equal(leadTo(g, false), undefined) // check-up due
  c.tasks.push("health")
  assert.equal(leadTo(g, false), "tray")
  c.scooped = [0, 2]
  assert.equal(leadTo(g, true), "tray")
  care(g, "litter")
  assert.equal(leadTo(g, true), undefined)
  assert.equal(leadTo(g, false), "nudge")
  c.house = { playedOn: 10 }
  assert.equal(leadTo(g, false), undefined)
  c.tasks.push("play")
  c.refill = { round: 3, food: false, water: true }
  assert.equal(leadTo(g, false), "bowl")
  c.rest = "ready"
  assert.equal(leadTo(g, false), undefined)
  delete c.rest
  c.asleep = true
  assert.equal(leadTo(g, false), undefined)
  c.asleep = false
  c.missed = 3
  assert.equal(leadTo(g, false), undefined)
})

test("Nhìn xuống tô rồi ngoái đầu, chạm đồ chơi đúng nhịp chân", () => {
  for (const pose of ["hungry", "thirsty"] as const) {
    const down = catFrame(pose, 500, -1, "ask")
    const back = catFrame(pose, 1200, -1, "ask")
    assert.ok(down.look < back.look && down.lookY > back.lookY && down.lean < back.lean)
  }
  const push = (t: number) => catFrame("bat", t, -1, "push")
  assert.ok(push(400).reach > push(0).reach)
  assert.ok(push(400).look > push(1400).look)
  assert.equal(push(1700).reach, 0)
})

function finish(g: Game, place: Place) {
  visitRoom(g, place)
  for (let i = 0; i < steps; i++) followClue(g)
}

test("Bóng len đôi có ngày chụp riêng, đổi bóng hoặc chơi lại vẫn giữ kỷ niệm đầu", () => {
  const g = home()
  const c = g.cat!
  finish(g, "toy")
  assert.equal(c.room?.woolPhoto, undefined)
  advance(g, 1)
  c.wool = "coat"
  visitRoom(g, "toy")
  followClue(g)
  followClue(g)
  assert.equal(c.room?.woolPhoto, undefined)
  const h = restore(JSON.stringify(g), g.date).g
  followClue(h)
  finish(h, "toy")
  h.cat!.wool = "purple"
  finish(h, "toy")
  const saved = restore(JSON.stringify(h), h.date).g.cat!
  assert.equal(saved.room?.photos.ball, 1)
  assert.equal(saved.room?.woolPhoto, 2)
  assert.equal(saved.room?.frame, "ball")
  assert.equal(saved.log.filter((l) => l.text.includes("Bóng len đôi")).length, 1)
  for (const invalid of [0, 1.5, 3, "1", true]) {
    const raw: string = JSON.stringify({
      ...h,
      cat: { ...saved, room: { ...saved.room, woolPhoto: invalid } },
    })
    assert.equal(restore(raw, h.date).g.cat?.room?.woolPhoto, undefined)
  }
})

test("Bản lưu cũ có tính cách ban đầu, chỉ thay đổi sau lần chăm thành công", () => {
  for (const [origin, trait] of ["close", "timid", "playful"].entries()) {
    const g = home(origin)
    const old = restore(JSON.stringify(g), g.date).g.cat!
    assert.equal(old.room, undefined)
    assert.equal(personality(old), trait)
  }
  const g = home(1),
    c = g.cat!
  g.coins = 0
  care(g, "food")
  care(g, "treat")
  assert.equal(g.cat?.habits, undefined)
  g.coins = 100
  care(g, "food")
  care(g, "food")
  care(g, "treat")
  assert.equal(personality(c), "foodie")
  assert.deepEqual(c.habits, ["foodie", "foodie"])
  care(g, "play", true)
  care(g, "play")
  assert.equal(c.habits?.at(-1), "playful")
  for (let i = 0; i < 12; i++) remember(c, "close")
  assert.deepEqual(c.habits, Array(12).fill("close"))
  assert.equal(personality(c), "close")
  // The initial trait no longer breaks a tie after twelve interactions.
  for (let i = 0; i < 6; i++) remember(c, "timid")
  for (let i = 0; i < 6; i++) remember(c, "playful")
  assert.equal(personality(c), "playful")
})

test("Tạm dừng khi chưa đón, đang ngủ, giận hoặc nằm viện. Cây cào cần mua trước", () => {
  const g = home(2),
    c = g.cat!
  visitRoom(g, "window")
  assert.equal(g.cat?.room, undefined)
  c.signed = true
  c.arrival = g.day
  visitRoom(g, "scratch")
  assert.equal(g.cat?.room, undefined)
  visitRoom(g, "toy")
  for (const blocked of [{ asleep: true }, { missed: 2 }, { deadline: 9 }]) {
    Object.assign(c, { asleep: false, missed: 0, deadline: 0 }, blocked)
    assert.equal(canExplore(c), false)
    visitRoom(g, "plant")
    followClue(g)
    assert.deepEqual(c.room?.visit, { place: "toy", step: 0, moment: "ball" })
    assert.deepEqual(restore(JSON.stringify({ ...g, panels: ["explore"] }), g.date).history, [])
  }
})

test("Chơi dở vẫn tiếp tục đúng bước. Chơi lại trong ngày không cộng thêm hay thay đổi thư", () => {
  const g = home(),
    story = storyFor(g)
  visitRoom(g, "window")
  followClue(g)
  visitRoom(g, "window")
  followClue(g)
  const { g: saved, history } = restore(JSON.stringify({ ...g, panels: ["explore"] }), g.date)
  const c = saved.cat!
  assert.deepEqual(history, ["explore"])
  assert.equal(c.room?.visit?.step, 2)
  assert.deepEqual(c.room?.photos, {})
  followClue(saved)
  followClue(saved)
  assert.equal(c.room?.frame, "butterfly")
  assert.deepEqual(c.habits, ["playful"])
  const after = structuredClone(saved)
  finish(saved, "window")
  assert.deepEqual(saved, after)
  assert.deepEqual(storyFor(saved), story)
  assert.equal(c.bond, 0)
  assert.equal(c.stamps, 0)
  assert.equal(saved.coins, g.coins)
  assert.deepEqual(c.tasks, [])
})

test("Gợi ý ưu tiên ảnh còn thiếu. Qua ngày giữ ảnh và thói quen, xóa lượt dở", () => {
  const g = home(),
    c = g.cat!
  for (const place of spots) if (place !== "scratch") finish(g, place)
  assert.equal(invitation(c, 1), undefined)
  c.items.post = 1
  assert.equal(invitation(c, 1), "scratch")
  visitRoom(g, "scratch")
  followClue(g)
  const { g: next, history } = restore(JSON.stringify({ ...g, panels: ["explore"] }), g.date + 1)
  assert.deepEqual(history, [])
  assert.deepEqual(next.cat?.room?.explored, [])
  assert.equal(next.cat?.room?.visit, undefined)
  assert.deepEqual(next.cat?.room?.photos, c.room?.photos)
  assert.deepEqual(next.cat?.habits, c.habits)
  assert.ok(["window", "drawer", "scratch"].includes(invitation(next.cat!, 2)!))
  advance(g, 1)
  finish(g, "basket")
  assert.equal(c.habits?.length, 6)
  assert.equal(c.room?.photos.dream, 1)
})

test("Mở đủ 10 ảnh, chỉ treo ảnh đã có, giữ bộ ảnh khi bé chuyển nhà", () => {
  const g = home(),
    c = g.cat!
  c.items.post = 1
  finish(g, "toy")
  hangPhoto(c, "visitor")
  assert.equal(c.room?.frame, "ball")
  for (const day of [1, 2, 3, 7]) {
    g.day = day
    for (const place of spots) finish(g, place)
  }
  assert.equal(photos.length, 10)
  assert.deepEqual(Object.keys(c.room!.photos).sort(), [...photos].sort())
  assert.equal(c.room?.photos.visitor, 7)
  assert.equal(c.room?.photos.rain, 3)
  assert.equal(c.log.filter((l) => l.text.startsWith("Ảnh mới")).length, 10)
  hangPhoto(c, "visitor")
  leave(g, "shelter")
  assert.equal(g.album[0].cat.room?.frame, "visitor")
  assert.deepEqual(g.album[0].cat.room?.photos, c.room?.photos)
})

test("Ánh sáng theo giờ, thời tiết và vị khách theo tuần cùng khớp với lộ trình của bé", () => {
  assert.deepEqual(
    [5, 6, 16, 17, 18, 19].map((h) => sky(1, h).light),
    ["night", "day", "day", "sunset", "sunset", "night"],
  )
  for (let day = 1; day <= 30; day++) {
    assert.equal(momentAt("window", day) === "rain", sky(day, 10).rain)
    assert.equal(momentAt("window", day) === "visitor", day % 7 === 0)
  }
  const c = home().cat!
  assert.equal(outing(c, sky(1, 12), 0), "basket")
  assert.equal(outing(c, sky(6, 12), 0), "hide")
  assert.equal(outing(c, sky(1, 20), 1), "dash")
  c.items.post = 1
  assert.equal(outing(c, sky(1, 12), 2), "scratch")
  for (const trait of ["timid", "foodie", "playful"] as const) {
    remember(c, trait)
    assert.equal(outing(c, sky(1, 12), 0), { timid: "hide", foodie: "bowl", playful: "toy" }[trait])
  }
})

test("Bước chân lặp sau sáu khung hình, tư thế thò đầu không làm thay đổi mèo đứng", () => {
  assert.deepEqual(
    Array.from({ length: 7 }, (_, i) => catFrame("walking", 100 * i).stride),
    [0, 1, 2, 3, 4, 5, 0],
  )
  assert.notEqual(catFrame("peeking", 0).duck, catFrame("peeking", 600).duck)
  assert.equal(catFrame("normal", 500).stride, 0)
  assert.equal(catFrame("normal", 500).duck, 0)
})
