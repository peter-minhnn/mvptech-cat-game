import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, newGame, type Game } from "../src/game.ts"
import { finishStroke, nextStroke, strokedToday, zoneAt } from "../src/cuddles.ts"
import { favoriteCheek } from "../src/houseState.ts"
import { restore } from "../src/save.ts"
import { catFrame } from "../src/pixels.ts"
import { contactSound, playbackSession } from "../src/audio.ts"

function family() {
  const g = newGame()
  adopt(g, 0, "Mít")
  g.coins = 1000
  return g
}

function read(g: Game) {
  return restore(JSON.stringify({ ...g, panels: ["play"] }), g.date).g
}

test("Vùng vuốt tính theo ảnh, giữ phản ứng ở sát ranh giới và bỏ qua chỗ thả hụt", () => {
  assert.equal(zoneAt(0.25, 0.16), "ear")
  assert.equal(zoneAt(0.25, 0.23, "ear"), "ear")
  assert.equal(zoneAt(0.25, 0.23, "cheek"), "cheek")
  assert.equal(zoneAt(0.45, 0.49), "chin")
  assert.equal(zoneAt(0.45, 0.44, "chin"), "chin")
  assert.equal(zoneAt(0.45, 0.44), "cheek")
  assert.equal(zoneAt(0.76, 0.49), "cheek")
  for (const [x, y] of [
    [-1, 0.2],
    [0.9, 0.5],
    [0.5, 0.7],
    [NaN, 0.1],
    [0.4, Infinity],
  ])
    assert.equal(zoneAt(x, y, "ear"), undefined)
})

test("Chỉ xoa má mới dạy bé thích một bên, vuốt đủ ba chỗ chỉ tính một lần kể cả sau khi tải lại", () => {
  let g = family()
  const before = g.cat!
  assert.equal(nextStroke(g), "cheek")
  for (let i = 0; i < 3; i++) finishStroke(g, "cheek", -1)
  assert.equal(nextStroke(g), "ear")
  for (let i = 0; i < 4; i++) finishStroke(g, "ear", 1)
  g = read(g)
  assert.equal(favoriteCheek(g.cat!), -1)
  assert.equal(nextStroke(g), "chin")
  assert.equal(finishStroke(g, "chin"), true)
  g = read(g)
  assert.equal(finishStroke(g, "ear"), false)
  assert.equal(g.cat!.house?.cuddles?.days, 1)
  assert.equal(g.cat!.log.filter((e) => e.text.includes("đạp sữa")).length, 1)
  assert.deepEqual(g.cat!.tasks, [])
  assert.equal(g.cat!.stamps, before.stamps)
  assert.equal(g.cat!.bond, before.bond)
  assert.equal(g.coins, 1000)
})

test("Không cộng dồn chỗ vuốt qua đêm, nhật ký đếm cả những ngày không liên tiếp", () => {
  let g = family()
  const milestones: number[] = []
  for (let day = 1; day <= 8; day++) {
    assert.equal(strokedToday(g, "ear"), false)
    const entries = g.cat!.log.length
    assert.equal(finishStroke(g, "chin"), false)
    assert.equal(finishStroke(g, "ear"), false)
    if (day !== 2) assert.equal(finishStroke(g, "cheek"), true)
    if (g.cat!.log.length > entries) milestones.push(day)
    g = read(g)
    assert.equal(g.cat!.house?.cuddles?.days, day < 2 ? 1 : day - 1)
    for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
    advance(g, 1)
  }
  assert.deepEqual(milestones, [1, 4, 8])
})

test("Bé đang ngủ hoặc chưa thể chơi không ghi thêm lần vuốt", () => {
  for (const state of [{ asleep: true }, { signed: false }, { missed: 2 }, { deadline: 5 }]) {
    const g = family()
    Object.assign(g.cat!, state)
    const before = structuredClone(g)
    assert.equal(finishStroke(g, "cheek", 1), false)
    assert.deepEqual(g, before)
  }
})

test("Đọc bản lưu cũ, gộp chỗ trùng và bỏ tiến độ không hợp lệ", () => {
  const g = family()
  assert.equal(nextStroke(read(g)), "cheek")
  finishStroke(g, "ear")
  const visit = g.cat!.house!.cuddles!
  Object.assign(visit, { zones: ["ear", "ear", "tail"] })
  assert.deepEqual(read(g).cat!.house?.cuddles?.zones, ["ear"])
  for (const change of [{ day: 2 }, { day: 1, days: 1 }, { days: 0, zones: null }]) {
    Object.assign(visit, change)
    assert.equal(read(g).cat!.house?.cuddles, undefined)
  }
})

test("Tai nghiêng theo tay, cằm ngẩng lên và hai chân đổi nhịp khi đạp sữa", () => {
  const left = catFrame("content", 300, -1, "earLeft")
  const right = catFrame("content", 300, -1, "earRight")
  assert.ok(left.ear < 0 && left.lean < 0 && right.ear > 0 && right.lean > 0)
  assert.ok(catFrame("content", 400, -1, "chin").lookY < 0)
  assert.equal(catFrame("content", 1100, -1, "chin").gesture, undefined)
  const start = catFrame("knead", 160, -1, "knead")
  assert.ok(start.blink && start.reach > 0 && catFrame("knead", 500, -1, "knead").reach < 0)
})

test("Tiếng rừ rừ dùng lại mẫu, kéo dài khi đạp sữa và im khi tắt loa hoặc ẩn trang", async (t) => {
  const tab = { hidden: false }
  const starts: number[] = []
  let buffers = 0
  let disconnected = 0
  class Context {
    state = "running"
    sampleRate = 48000
    createBuffer(_: number, length: number, sampleRate: number) {
      buffers++
      return {
        sampleRate,
        duration: length / sampleRate,
        getChannelData: () => new Float32Array(length),
      }
    }
    createBufferSource() {
      return {
        loop: false,
        connect() {},
        disconnect() {
          disconnected++
        },
        start(_: number, offset: number, duration: number) {
          assert.equal(offset, 0)
          assert.equal(this.loop, duration > 1)
          starts.push(Math.round(duration * 1000))
        },
      }
    }
  }
  for (const [key, value] of Object.entries({ AudioContext: Context, document: tab })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  await contactSound("purr")
  await contactSound("purr", true)
  const pending = contactSound("purr")
  playbackSession(false)
  await pending
  tab.hidden = true
  await contactSound("purr")
  assert.deepEqual(starts, [780, 2340])
  assert.equal(buffers, 1)
  assert.equal(disconnected, 2)
})
