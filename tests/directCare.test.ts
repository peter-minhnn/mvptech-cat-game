import { test } from "node:test"
import assert from "node:assert/strict"
import { newGame, adopt, wakeCat } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { chooseFlavor } from "../src/flavor.ts"
import { blocked, cost, useInRoom } from "../src/model/directCare.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Đậu")
  g.coins = 100
  return g
}

test("Chăm trực tiếp chỉ tính tiền bữa đầu và không đổ trùng", () => {
  const g = home()
  assert.ok(useInRoom(g, "food", 0)?.success)
  assert.equal(useInRoom(g, "food", 0), undefined)
  assert.ok(useInRoom(g, "water", 0)?.success)
  g.cat!.refill = { round: 2, water: false, food: false }
  for (const tool of ["water", "food"] as const) {
    assert.ok(useInRoom(g, tool, 0)?.success)
    assert.equal(useInRoom(g, tool, 0), undefined)
  }
  assert.equal(g.coins, 80)
})

test("Tiếp tục xúc cát sau lần xúc ở góc chung, thiếu xu vẫn giữ hai lượt", () => {
  const g = home()
  g.cat!.scooped = [1]
  g.coins = 0
  assert.ok(useInRoom(g, "litter", 0)?.success)
  assert.deepEqual(g.cat!.scooped, [1, 0])
  assert.equal(useInRoom(g, "litter", 0)?.success, false)
  assert.equal(g.cat!.tasks.includes("litter"), false)
  g.coins = 10
  assert.ok(useInRoom(g, "litter", 0)?.success)
  assert.equal(g.coins, 0)
  assert.equal(useInRoom(g, "litter", 0), undefined)
})

test("Bé không chơi khi ngủ, ba lượt chuyền mới tính nhiệm vụ và chơi lại không nhận thêm", () => {
  const g = home()
  g.cat!.asleep = true
  assert.equal(useInRoom(g, "brush", 0), undefined)
  assert.equal(useInRoom(g, "play", 2), undefined)
  g.cat!.asleep = false
  for (const n of [0, 1, 2]) {
    assert.ok(useInRoom(g, "play", n)?.success)
    assert.equal(g.cat!.tasks.includes("play"), n === 2)
  }
  const after = structuredClone(g)
  useInRoom(g, "play", 2)
  assert.deepEqual(g, after)
})

test("Xúc đúng cục đã chọn và giữ thứ tự khi đổi góc nhìn", () => {
  const g = home()
  useInRoom(g, "litter", 0, 2)
  assert.deepEqual(g.cat!.scooped, [2])
  useInRoom(g, "litter", 0, 1)
  assert.deepEqual(g.cat!.scooped, [2, 1])
  assert.equal(g.coins, 100)
})

test("Khám bé bệnh khi hết tiền, ghi nợ một lần và tự chọn chỗ nghỉ", () => {
  const g = home()
  const c = g.cat!
  c.missed = 5
  g.coins = 0
  assert.equal(useInRoom(g, "treat", 0), undefined)
  assert.equal(useInRoom(g, "food", 0), undefined)
  assert.equal(cost(g, "health"), 250)
  const debt = c.vetDue
  assert.ok(useInRoom(g, "health", 0)?.success)
  assert.equal(useInRoom(g, "health", 0), undefined)
  assert.equal(c.vetDue, debt + 250)
  assert.equal(c.missed, 0)
  assert.equal(c.recovering, true)
  assert.ok(useInRoom(g, "blanket", 0)?.success)
  assert.equal(useInRoom(g, "pillow", 0), undefined)
  assert.equal(c.rest, "blanket")
})

test("Bé dỗi vẫn dỗ được bằng pate, ưu tiên đồ có sẵn và không tính tiền hai lần", () => {
  for (const stocked of [true, false]) {
    const g = home()
    const c = g.cat!
    c.missed = 2
    c.items.pate = Number(stocked)
    assert.ok(blocked(g, "play"))
    assert.equal(cost(g, "treat"), stocked ? 0 : 25)
    assert.ok(useInRoom(g, "treat", 0)?.success)
    assert.equal(c.missed, 0)
    assert.equal(useInRoom(g, "treat", 0), undefined)
    assert.equal(c.items.pate, 0)
    assert.equal(g.coins, stocked ? 100 : 75)
    assert.ok(useInRoom(g, "pillow", 0)?.success)
  }
})

test("Lau sàn đúng lượt khi bé ốm, không xóa nhầm dấu hoặc tính sạch khay", () => {
  const g = home()
  const c = g.cat!
  c.missed = 3
  c.floor = { day: g.day, step: "fresh", kind: "poop", spot: "drawer" }
  for (const step of ["bag", "wipe", "done"]) {
    assert.ok(useInRoom(g, "floor", 0)?.success)
    assert.equal(c.floor.step, step)
  }
  assert.ok(useInRoom(g, "floor", 0, 1)?.success)
  assert.equal(useInRoom(g, "floor", 0, 1), undefined)
  assert.deepEqual(c.floor.prints, [0, 2])
  assert.ok(useInRoom(g, "floor", 0, 2)?.success)
  assert.ok(useInRoom(g, "floor", 0, 0)?.success)
  assert.equal(useInRoom(g, "floor", 0), undefined)
  assert.ok(!c.tasks.includes("litter"))
  assert.equal(c.missed, 3)
})

test("Bữa phụ ghi nhớ hai vị và không mất thêm phí", () => {
  const g = home()
  const c = g.cat!
  for (const round of [2, 3] as const) {
    c.refill = { round, food: false, water: false }
    assert.ok(chooseFlavor(c, round === 2 ? "tuna" : "chicken"))
    assert.ok(useInRoom(g, "food", 0)?.success)
    assert.equal(useInRoom(g, "food", 0), undefined)
    assert.ok(useInRoom(g, "water", 0)?.success)
  }
  assert.equal(c.taste?.first, "tuna")
  assert.equal(c.taste?.found, 1)
  assert.equal(g.coins, 100)
})

test("Tắt đèn chỉ khi đủ việc, gọi lại vẫn giữ ngày và dấu thưởng", () => {
  const g = home()
  const c = g.cat!
  assert.equal(useInRoom(g, "sleep", 0), undefined)
  for (const action of ["food", "water", "litter", "litter", "litter", "play", "health"] as const)
    assert.ok(useInRoom(g, action, 2)?.success)
  assert.ok(useInRoom(g, "sleep", 0)?.success)
  assert.equal(useInRoom(g, "sleep", 0), undefined)
  assert.equal(useInRoom(g, "treat", 0), undefined)
  assert.ok(wakeCat(g))
  assert.equal(c.stamps, 1)
  assert.equal(g.day, 1)
})

test("Đập tay và Vồ bướm giữ lượt riêng, chỉ tính chăm bé một lần", () => {
  const initial = home()
  useInRoom(initial, "five", 0)
  useInRoom(initial, "flutter", 0)
  useInRoom(initial, "five", 0)
  const g = restore(JSON.stringify(initial), initial.date).g
  const c = g.cat!
  assert.deepEqual(c.pawPlay, { five: 2, flutter: 1 })
  assert.ok(!c.tasks.includes("play"))
  assert.ok(useInRoom(g, "five", 0)?.success)
  assert.ok(c.tasks.includes("play"))
  const after = structuredClone(c)
  useInRoom(g, "flutter", 0)
  assert.equal(useInRoom(g, "flutter", 0)?.finished, false)
  after.pawPlay = {}
  assert.deepEqual(c, after)
})

test("Không chơi khi bé ngủ hoặc cần khám, bỏ lượt lỗi trong bản lưu", () => {
  const g = home()
  const c = g.cat!
  c.asleep = true
  assert.equal(useInRoom(g, "five", 0), undefined)
  c.asleep = false
  c.missed = 3
  assert.equal(useInRoom(g, "flutter", 0), undefined)
  assert.equal(c.pawPlay, undefined)
  c.pawPlay = { five: 3, flutter: 1 }
  assert.deepEqual(restore(JSON.stringify(g), g.date).g.cat?.pawPlay, { flutter: 1 })
})
