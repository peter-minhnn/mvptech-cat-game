import { test } from "node:test"
import assert from "node:assert/strict"
import { adopt, advance, care, leave, needs, newGame, revive, type Game } from "../src/game.ts"
import { hygieneAlert, spillDelay } from "../src/careFace.ts"
import { cleanFloor, floorWarning, pendingFloor, spill, wipePrint } from "../src/floor.ts"
import { restore, saveGame, switchTrial } from "../src/save.ts"

function home(day = 3) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  advance(g, day - 1)
  g.cat!.greeted = g.day
  return g
}
function next(g: Game) {
  cleanFloor(g, { ...g.cat!.floor! })
}

test("Bé khỏe chờ khay sau bữa ăn, hai kiểu sự cố đều phải dọn riêng, kể cả qua tải lại", () => {
  for (const day of [1, 2]) {
    const g = home(1)
    const c = g.cat!
    g.day = c.greeted = day
    assert.equal(hygieneAlert(g)?.label, "Đầy!")
    care(g, "water")
    assert.equal(spillDelay(g), 0)
    care(g, "food")
    assert.equal(spillDelay(g), 60000)
    assert.equal(hygieneAlert(g)?.label, "Gấp!")
    spill(g, day, 59999)
    assert.equal(pendingFloor(c), undefined)
    spill(g, day, 60000)
    assert.equal(pendingFloor(c)?.kind, day === 1 ? "poop" : "pee")
    assert.equal(hygieneAlert(g)?.route, "floor")
    assert.equal(needs(g)[1], 15)
    care(g, "litter")
    assert.equal(needs(g)[1], 15)
    const coins = g.coins
    next(g)
    const h = restore(JSON.stringify(g), g.date).g
    assert.equal(hygieneAlert(h)?.label, day === 1 ? "Bỏ túi" : "Lau!")
    if (day === 1) next(h)
    assert.equal(h.cat!.floor?.step, "wipe")
    assert.equal(needs(h)[1], 45)
    next(h)
    assert.equal(needs(h)[1], 100)
    assert.equal(hygieneAlert(h)?.route, "floor")
    for (const i of [1, 0, 2]) wipePrint(h, day, i)
    assert.equal(hygieneAlert(h), undefined)
    assert.equal(h.coins, coins)
    assert.equal(spillDelay(h), 0)
  }
})

test("Dấu chân lau theo ý, lưu giữa lượt, ưu tiên khay và chỉ ghi nhật ký một lần", () => {
  const g = home()
  spill(g, g.day)
  wipePrint(g, g.day, 1)
  assert.equal(g.cat!.floor!.prints, undefined)
  next(g)
  next(g)
  next(g)
  assert.equal(hygieneAlert(g)?.label, "Đầy!")
  wipePrint(g, g.day, 1)
  const h = restore(JSON.stringify(g), g.date).g
  const c = h.cat!
  const before = structuredClone(c)
  for (const i of [1, -1, 3]) wipePrint(h, h.day, i)
  wipePrint(h, h.day - 1, 0)
  assert.deepEqual(c.floor!.prints, [0, 2])
  for (const i of [2, 0, 0]) wipePrint(h, h.day, i)
  assert.deepEqual(c.floor!.prints, [])
  assert.equal(c.log.length, before.log.length + 1)
  assert.match(c.log[0].text, /dấu chân/)
  assert.equal(c.missed, before.missed)
  assert.deepEqual(c.tasks, before.tasks)
  assert.equal(c.stamps, before.stamps)
  assert.equal(h.coins, g.coins)
})

test("Dấu chân cũ, sai định dạng hoặc qua ngày không làm bẩn sàn trở lại", () => {
  const g = home(1)
  const f = { day: 1, kind: "pee", spot: "drawer", step: "done" } as const
  for (const prints of [undefined, 4, null, [2, 2, -1, 4, "1"]]) {
    const cat = { ...g.cat, floor: { ...f, prints } }
    const h = restore(JSON.stringify({ ...g, cat }), g.date).g
    assert.deepEqual(h.cat!.floor?.prints, Array.isArray(prints) ? [2] : undefined)
    advance(h, 1)
    assert.equal(h.cat!.floor, undefined)
  }
})

test("Xúc một cục là có chỗ. Không đi ngoài khay khi ngủ, vắng, có người trông hay đổi ngày", () => {
  const g = home(1)
  care(g, "food")
  care(g, "water")
  for (const patch of [
    { scooped: [1] },
    { asleep: true },
    { greeted: 0 },
    { sitterFrom: 1, sitterUntil: 1 },
    { deadline: 2 },
    { signed: false },
    { refill: { round: 2, food: false, water: false } },
  ]) {
    const h = structuredClone(g)
    Object.assign(h.cat!, patch)
    assert.equal(spillDelay(h), 0)
    spill(h, 1, 60000)
    assert.equal(h.cat!.floor, undefined)
  }
  spill(g, 2, 60000)
  assert.equal(pendingFloor(g.cat!), undefined)
  spill(g, 1, 60000)
  next(g)
  next(g)
  next(g)
  spill(g, 1, 60000)
  assert.equal(g.cat!.floor?.step, "done")
  assert.equal(hygieneAlert(g)?.label, "Đầy!")
})

test("Chỉ cảnh báo thỉnh thoảng, ngăn được bằng dọn khay, dỗ hoặc khám", () => {
  for (const [day, task] of [
    [3, "litter"],
    [3, "treat"],
    [6, "health"],
  ] as const) {
    const g = home(day)
    assert.ok(floorWarning(g))
    care(g, task)
    spill(g, day)
    assert.equal(g.cat!.floor, undefined)
  }
  assert.equal(floorWarning(home(4)), false)
  const g = home()
  advance(g, 3)
  spill(g, 6)
  assert.equal(g.cat!.floor, undefined)
  g.cat!.greeted = g.day
  spill(g, 3)
  assert.equal(g.cat!.floor, undefined)
})

test("Không phát sinh khi vắng, có người trông, ngủ, chưa nhận, nằm viện hoặc đổi nhà", () => {
  for (const patch of [
    { asleep: true },
    { signed: false },
    { deadline: 4 },
    { sitterFrom: 3, sitterUntil: 3 },
  ]) {
    const g = home()
    Object.assign(g.cat!, patch)
    spill(g, g.day)
    assert.equal(g.cat!.floor, undefined)
  }
  const g = home(1)
  advance(g, 10)
  assert.ok(g.cat!.deadline)
  assert.equal(g.cat!.floor, undefined)
  const h = home()
  spill(h, h.day)
  leave(h, "home")
  assert.equal(h.album[0].cat.floor, undefined)
  advance(h, 7)
  adopt(h, 0, "Mận")
  assert.equal(h.cat!.floor, undefined)
  assert.equal(h.cat!.firstCleanup, undefined)
})

test("Hốt, bỏ túi, lau miễn phí. Không tính thay cát hay tự làm bé hết dỗi", () => {
  const g = home(),
    c = g.cat!
  g.coins = 0
  const before = structuredClone(g)
  spill(g, g.day)
  assert.equal(c.floor?.kind, "poop")
  const old = { ...c.floor! }
  next(g)
  cleanFloor(g, old)
  assert.equal(c.floor?.step, "bag")
  next(g)
  assert.equal(c.floor?.step, "wipe")
  next(g)
  next(g)
  spill(g, g.day)
  assert.equal(pendingFloor(c), undefined)
  assert.equal(c.floor?.step, "done")
  assert.equal(c.log.length, before.cat!.log.length + 1)
  assert.match(c.log[0].text, /ngoài khay/)
  delete c.floor
  delete c.firstCleanup
  c.log.shift()
  assert.deepEqual(g, before)
})

test("Thấm và lau giữ nguyên bệnh. Có thể khám trước hoặc sau khi dọn, kể cả hết xu", () => {
  for (const early of [true, false]) {
    const g = home(6),
      c = g.cat!
    g.coins = 0
    const debt = c.vetDue
    spill(g, g.day)
    assert.equal(c.floor?.kind, "pee")
    next(g)
    assert.equal(c.floor?.step, "wipe")
    if (early) care(g, "health")
    next(g)
    assert.equal(c.floor?.step, "done")
    assert.equal(c.missed, early ? 0 : 5)
    if (!early) care(g, "health")
    assert.equal(c.vetDue, debt + 250)
    assert.equal(g.coins, 0)
    assert.equal(c.missed, 0)
  }
})

test("Lưu dở qua đêm, không chồng vết hay viết lại Nhật ký lần đầu", () => {
  const g = home()
  spill(g, g.day)
  next(g)
  const raw = JSON.stringify({ ...g, panels: ["floor"] })
  assert.deepEqual(restore(raw, g.date).history, ["floor"])
  const { history, g: h } = restore(raw, g.date + 3)
  assert.deepEqual(history, [])
  h.cat!.greeted = h.day
  spill(h, h.day)
  assert.deepEqual(h.cat!.floor, g.cat!.floor)
  next(h)
  next(h)
  spill(h, h.day)
  assert.equal(h.cat!.floor?.step, "done")
  assert.equal(h.cat!.floor?.day, h.day)
  care(h, "health")
  advance(h, 3)
  h.cat!.greeted = h.day
  spill(h, h.day)
  assert.equal(h.cat!.floor?.spot, "drawer")
  next(h)
  next(h)
  next(h)
  assert.equal(h.cat!.log.filter((e) => e.text.includes("ngoài khay")).length, 1)
})

test("Tạm giữ bước khi nhập viện và chỉ tiếp tục sau khi đón về", () => {
  const g = home()
  spill(g, g.day)
  advance(g, 5)
  assert.ok(g.cat!.deadline)
  next(g)
  assert.equal(g.cat!.floor?.step, "fresh")
  g.coins = 5000
  revive(g)
  next(g)
  assert.equal(g.cat!.floor?.step, "bag")
})

test("Bỏ bước lỗi mà giữ bản cũ và tách tiến độ chơi thử", () => {
  const g = home()
  spill(g, g.day)
  const raw = JSON.stringify({ ...g, panels: ["floor"] })
  const f = g.cat!.floor!
  for (const floor of [
    undefined,
    null,
    { ...f, day: 99 },
    { ...f, day: 0 },
    { ...f, step: "bag", kind: "pee" },
    { ...f, kind: "water" },
    { ...f, spot: "bed" },
    { ...f, step: "oops" },
  ]) {
    const state = restore(JSON.stringify({ ...JSON.parse(raw), cat: { ...g.cat, floor } }), g.date)
    assert.equal(state.g.cat!.floor, undefined)
    assert.equal(state.g.cat!.name, "Bắp")
    assert.deepEqual(state.history, [])
  }
  const data = new Map<string, string>()
  const store = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
    removeItem: (k: string) => data.delete(k),
  } as unknown as Storage
  next(g)
  saveGame(g, ["floor"], store)
  const trial = switchTrial(g, g.date, store)!
  next(trial)
  next(trial)
  assert.ok(saveGame(trial, ["floor"], store))
  assert.equal(trial.cat!.floor?.step, "done")
  assert.equal(switchTrial(trial, g.date, store)!.cat!.floor?.step, "bag")
})
