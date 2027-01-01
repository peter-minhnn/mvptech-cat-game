import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, convalescence, newGame, settle, type Game } from "../src/game.ts"
import { favoriteCheek, rubCheek } from "../src/houseState.ts"
import { restore } from "../src/save.ts"
import { answerBell, bellScene } from "../src/bellStory.ts"
import { catFrame } from "../src/pixels.ts"
import { sideRest, earFlick, grooming } from "../src/model/restMotion.ts"
import { brushes, workPace } from "../src/shift.ts"
import { firefly, newMatch } from "../src/play.ts"
import { studio, roomLight } from "../src/model/art.ts"
import { sky } from "../src/room.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Mít")
  return g
}
function resume(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["book", "bellTrail"] }), g.date)
}

test("Trở mình, giật tai và liếm chân không nhảy tư thế ở đầu chu kỳ", () => {
  for (const fps of [30, 60, 120]) {
    for (let i = 1; i <= 40 * fps; i++) {
      const t = i / fps
      for (const motion of [sideRest, earFlick, grooming]) {
        assert.ok(Math.abs(motion(t)) <= 1)
        assert.ok(Math.abs(motion(t) - motion(t - 1 / fps)) < 13 / fps)
      }
    }
  }
  assert.deepEqual([0, 5, 10, 15, 19].map(sideRest), [0, 0.5, 1, 0.5, 0])
})

test("Chỉ liếm mép ở cuối bữa ăn hoặc uống nước", () => {
  for (const gesture of ["eat", "sip", "stroke"] as const) {
    const lick = (time: number) => catFrame("normal", time, -1, gesture).lickLips
    assert.equal(lick(1000), 0)
    assert.equal(lick(1190), gesture === "stroke" ? 0 : 1)
    assert.equal(lick(1350), 0)
  }
})

test("Ghi nhớ má được vuốt ba lần trong năm lần gần nhất, kể cả sau khi tải lại", () => {
  const g = home(),
    c = g.cat!
  for (const side of [-1, 1, -1, 1, 0, NaN]) rubCheek(c, side)
  assert.equal(favoriteCheek(c), 0)
  rubCheek(c, -1)
  const saved = resume(g).g.cat!
  assert.equal(favoriteCheek(saved), -1)
  rubCheek(saved, 1)
  assert.equal(favoriteCheek(saved), 1)
  saved.asleep = true
  rubCheek(saved, -1)
  assert.deepEqual(saved.house?.cheeks, [1, -1, 1, -1, 1])
})

test("Bé dần tỉnh táo sau khám, không hồi hai lần khi lặp một thao tác", () => {
  const g = home()
  advance(g, 3)
  care(g, "health")
  g.coins = 200
  const check = (v: number) => assert.ok(Math.abs(convalescence(g.cat!) - v) < 0.0001)
  check(1)
  care(g, "water")
  care(g, "water")
  check(0.75)
  care(g, "food")
  check(0.5)
  care(g, "litter")
  check(0.35)
  assert.ok(settle(g, "blanket"))
  check(0)
  assert.equal(convalescence(resume(g).g.cat!), 0)
})

test("Tám đường đi của Sỏi đều lưu từng bước và chỉ ghi nhật ký một lần", () => {
  for (let n = 0; n < 8; n++) {
    const route = n.toString(2).padStart(3, "0")
    let g = home()
    const count = g.cat!.log.length
    for (let i = 0; i < 3; i++) {
      const path = route.slice(0, i)
      assert.equal(bellScene(path, "Mít").options.length, 2)
      assert.ok(answerBell(g, path, Number(route[i])))
      assert.equal(answerBell(g, path, 0), false)
      const saved = resume(g)
      assert.deepEqual(saved.history, ["book", "bellTrail"])
      g = saved.g
      assert.equal(g.cat!.house?.bellTrail?.path, route.slice(0, i + 1))
    }
    assert.equal(answerBell(g, route, 0), false)
    assert.equal(g.cat!.log.length, count + 1)
    assert.equal(bellScene(route, "Mít").options.length, 0)
    assert.match(bellScene(route, "Mít").text, route.endsWith("1") ? /nơ/ : /chuông đôi/)
  }
})

test("Bỏ dữ liệu truyện sai và không mở lại truyện khi bé đang ngủ", () => {
  const g = home()
  assert.equal(answerBell(g, "", 2), false)
  for (const [path, day] of [
    ["02", 1],
    ["0000", 1],
    ["1", 2],
  ] as const) {
    g.cat!.house = { bellTrail: { path, day }, cheeks: [2, 0, 1, -1] }
    const h = resume(g).g.cat!.house
    assert.equal(h?.bellTrail, undefined)
    assert.deepEqual(h?.cheeks, [1, -1])
  }
  g.cat!.asleep = true
  assert.equal(answerBell(g, "", 0), false)
  assert.ok(!resume(g).history.includes("bellTrail"))
})

test("Kéo nhanh qua bọt, chạm tại chỗ, hụt bọt và giới hạn nhịp ca làm", () => {
  assert.ok(brushes(0, 0, 100, 100, 50, 50, 4))
  assert.ok(brushes(25, 30, 25, 30, 25, 30, 4))
  assert.ok(!brushes(0, 0, 100, 100, 50, 60, 4))
  assert.ok(!brushes(0, 0, 100, 100, 105, 105, 4))
  assert.equal(workPace(3, 2, 6), workPace(3, 2, 0))
  for (const job of [3, 4]) {
    assert.ok(workPace(job, 1, 4) < workPace(job, 1, 0))
    assert.equal(workPace(job, 1, 4), workPace(job, 1, 20))
  }
})

test("Đom đóm không bay ra ngoài sân và đứng yên khi giảm chuyển động", () => {
  const m = newMatch("lights", 232)
  for (let i = 0; i < 20; i++) {
    m.round = m.score = i
    const start = firefly(m, true)
    for (m.elapsed = 0; m.elapsed < 5000; m.elapsed += 57) {
      const [x, y] = firefly(m, false)
      assert.ok(x >= 20 && x <= 220 && y >= 20 && y <= 100)
      assert.deepEqual(firefly(m, true), start)
    }
  }
})

test("Đổi nắng, mưa, tối dùng lại nguồn sáng và trở về đúng màu ban đầu", () => {
  const stage = studio()
  const lights = stage.children.slice()
  const sun = stage.children[1]
  const day = sky(1, 12)
  roomLight(stage, day)
  const original = sun.toJSON()
  for (const light of ["sunset", "night"] as const) {
    roomLight(stage, { ...day, light, rain: false })
    assert.notDeepEqual(sun.toJSON(), original)
  }
  roomLight(stage, { ...day, rain: true })
  assert.notDeepEqual(sun.toJSON(), original)
  roomLight(stage, day)
  assert.deepEqual(sun.toJSON(), original)
  assert.equal(stage.children.length, lights.length)
  lights.forEach((l, i) => assert.equal(stage.children[i], l))
})
