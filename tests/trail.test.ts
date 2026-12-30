import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, leave, newGame, type Game } from "../src/game.ts"
import { mailFor, postcardFor, type PawInk } from "../src/postcard.ts"
import { visitRoom, followClue } from "../src/room.ts"
import { restore } from "../src/save.ts"
import { findPrint, gifts, printInk, routes, spots, unwrap } from "../src/trail.ts"
import { crossing, trailLayout } from "../src/trailPath.ts"

function stamped(ink: PawInk = "blue") {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.day = 17
  g.cat!.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: i + 7, answer }))
  g.cat!.postcard = { read: 16, reply: { day: 17, ink } }
  return g
}

function resume(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["book", "trail"] }), g.date)
}

test("Thư chưa hồi âm, bé ngủ hoặc chưa đến ngày không mở cuộc tìm quà", () => {
  for (const change of [
    { postcard: undefined },
    { postcard: { read: 16 } },
    { asleep: true },
    { missed: 2 },
    { neighbors: [] },
  ]) {
    const g = stamped()
    Object.assign(g.cat!, change)
    assert.deepEqual(resume(g).history, [])
    assert.equal(findPrint(g, 0, "basket"), false)
    assert.equal(unwrap(g), false)
  }
  const early = stamped()
  early.day = 16
  assert.deepEqual(resume(early).history, [])
  const old = resume(stamped())
  assert.deepEqual(old.history, ["book", "trail"])
  assert.equal(mailFor(old.g)?.step, 0)
})

test("Hai tuyến tìm quà có đúng hai dấu trùng màu ở mỗi bước, kể cả khi chơi ngược", () => {
  for (const ink of ["blue", "red"] as const) {
    const route = routes[ink]
    assert.equal(new Set(route).size, 3)
    for (const path of [route, [...route].reverse()]) {
      path.forEach((target, i) => {
        const choices = spots.filter(
          (s) => !path.slice(0, i).includes(s) && printInk(s, path, i, ink) === ink,
        )
        assert.equal(choices.length, 2)
        assert.ok(choices.includes(target))
      })
    }
  }
})

test("Chọn nhầm hoặc chạm hai lần không nhảy bước, mở đúng một quà, giữ manh mối và lượt chơi cũ", () => {
  for (const ink of ["red", "blue"] as const) {
    const g = stamped(ink)
    visitRoom(g, "window")
    followClue(g)
    g.cat!.pairGame = { trait: "playful", step: 1 }
    const before = structuredClone(g)
    routes[ink].forEach((target, i) => {
      assert.equal(unwrap(g), false)
      for (const place of spots) if (place !== target) assert.equal(findPrint(g, i, place), false)
      assert.ok(findPrint(g, i, target))
      assert.equal(findPrint(g, i, target), false)
      assert.equal(mailFor(g)?.step, i + 1)
    })
    assert.ok(unwrap(g))
    assert.equal(unwrap(g), false)
    assert.equal(unwrap(resume(g).g), false)
    assert.equal(mailFor(g)?.giftDay, 17)
    assert.ok(g.cat!.log.shift()!.text.includes(gifts[ink].name))
    delete g.cat!.postcard!.trail
    assert.deepEqual(g, before)
  }
})

test("Lưu từng dấu và hộp chưa mở qua nhiều ngày, Album vẫn giữ quà khi đón bé trùng tên", () => {
  let g = stamped()
  g.cat!.sitterFrom = g.day
  g.cat!.sitterUntil = g.day + 7
  routes.blue.forEach((place, i) => {
    assert.ok(findPrint(g, i, place))
    advance(g, 1)
    g = resume(g).g
    assert.equal(mailFor(g)?.step, i + 1)
    assert.equal(mailFor(g)?.giftDay, undefined)
  })
  assert.ok(unwrap(g))
  leave(g, "home", "Cô Lan")
  advance(g, 7)
  adopt(g, 0, "Bắp")
  const { cat, album } = resume(g).g
  assert.equal(cat!.postcard, undefined)
  const first = album[0]
  const card = postcardFor(first.cat, first.left - first.cat.arrival + 1)
  assert.equal(card?.giftDay, 20)
  assert.equal(card?.reply?.ink, "blue")
})

test("Bỏ qua số bước sai và ngày mở không hợp lệ, giữ màu hồi âm", () => {
  const g = stamped()
  const card = g.cat!.postcard!
  for (const step of [0, -1, 2.3, 4, NaN]) {
    card.trail = { step, opened: 17 }
    assert.equal(mailFor(resume(g).g)?.step, 0)
    assert.equal(unwrap(g), false)
  }
  for (const opened of [16, 17.5, 18]) {
    card.trail = { step: 3, opened }
    const restored = resume(g).g
    assert.equal(mailFor(restored)?.giftDay, undefined)
    assert.equal(mailFor(restored)?.reply?.ink, "blue")
    assert.ok(unwrap(restored))
  }
})

test("Dấu chân trong phòng, đường chạy và cú nhảy kết thúc đúng chỗ khi đổi chiều màn hình", () => {
  for (const w of [125, 152, 270, 335, 480, 641]) {
    const { home, targets } = trailLayout(w)
    for (const { pin, stop } of Object.values(targets)) {
      assert.ok(pin.x > 0 && pin.x < w && pin.y > 50 && pin.y < 180)
      for (const [start, end] of [
        [home, stop],
        [stop, home],
      ]) {
        const { duration, at } = crossing(start, end)
        for (const [t, p] of [
          [0, start],
          [duration, end],
        ] as const) {
          const { x, y, size } = at(t)
          assert.ok(Math.hypot(x - p.x, y - p.y, size - p.size) < 1e-8)
        }
        assert.ok(at(start === home ? duration - 1 : 1).jumping)
        for (let t = 0; t < duration; t += 16) {
          const p = at(t)
          assert.ok(p.x > 0 && p.x < w && p.y <= 198 && p.y > p.size && p.size > 0)
        }
      }
    }
  }
})
