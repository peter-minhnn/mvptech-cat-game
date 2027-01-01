import test from "node:test"
import assert from "node:assert/strict"
import { adopt, afterExercise, care, careSigns, catPose, isTired, newGame } from "../src/game.ts"
import { clumps, dirtyCoat, faceAt, floorWarning, traySigns } from "../src/careFace.ts"
import { cleanFloor, spill } from "../src/floor.ts"
import { catFrame, sameFrame } from "../src/pixels.ts"
import { restore } from "../src/save.ts"

function home(day = 2) {
  const g = newGame()
  adopt(g, 0, "Mít")
  g.day = g.cat!.greeted = g.cat!.eventDone = day
  return g
}

test("Bụi bám trên lông cả khi đi, nằm, ngủ và được vuốt", () => {
  const g = home()
  const c = g.cat!
  const signs = careSigns(g)
  assert.ok(dirtyCoat(c))
  for (const pose of ["walking", "lying", "belly", "sleeping", "happy"] as const) {
    for (let ms = 0; ms < 1800; ms += 90) {
      const frame = catFrame(pose, ms, -1, pose === "happy" ? "stroke" : undefined, signs)
      assert.ok(frame.dusty)
    }
  }
  c.scooped = [2]
  assert.ok(dirtyCoat(c))
  care(g, "brush")
  assert.equal(dirtyCoat(c), false)
  assert.equal(catFrame("walking", 0, -1, undefined, careSigns(g)).dusty, false)
})

test("Xin ăn, khát rồi tìm khay. Giảm chuyển động giữ nét mặt chính, vuốt và ngủ có dáng riêng", () => {
  const g = home()
  const face = (ms: number) => catFrame(catPose(g), ms, -1, undefined, careSigns(g))
  assert.equal(face(0).face, "hungry")
  assert.equal(face(6100).face, "full")
  assert.equal(face(8100).face, "hungry")
  care(g, "food")
  assert.equal(face(0).face, "thirsty")
  care(g, "water")
  assert.equal(face(0).face, "urge")
  assert.notEqual(face(0).look, face(1200).look)
  assert.equal(face(6000).face, "blocked")
  assert.equal(sameFrame(face(0), face(0)), true)
  assert.match(careSigns(g)!.description, /Khay cát đầy.*Mắc tè.*Chưa có chỗ sạch/)
  const signs = careSigns(g)
  for (const gesture of ["eat", "sip", "stroke"] as const)
    assert.equal(catFrame("happy", 0, -1, gesture, signs).face, undefined)
  assert.equal(catFrame("walking", 0, -1, undefined, signs).face, undefined)
  assert.equal(catFrame("sleeping", 0, -1, undefined, signs).face, undefined)
  assert.equal(floorWarning(g), false)
  spill(g, g.day)
  assert.equal(g.cat!.floor, undefined)
  afterExercise(g.cat!)
  assert.equal(face(0).face, "hungry")
})

test("Từng lần xúc đổi biểu cảm, tải lại giữ khay, chải chỉ lau bụi và dọn xong mới trừ xu", () => {
  const g = home()
  care(g, "food")
  care(g, "water")
  const coins = g.coins
  assert.equal(traySigns(careSigns(g))?.concern, "blocked")
  g.cat!.scooped = [1]
  const next = restore(JSON.stringify(g), g.date).g
  const c = next.cat!
  assert.equal(clumps(c), 2)
  assert.match(careSigns(next)!.description, /Khay còn 2 cục cát.*Mắc tè/)
  assert.equal(traySigns(careSigns(next))?.concern, "urge")
  assert.equal(catFrame("normal", 6700, -1, undefined, careSigns(next)).face, "dust")
  care(next, "brush")
  c.scooped!.push(0)
  assert.equal(clumps(c), 1)
  assert.equal(careSigns(next)?.dusty, false)
  assert.equal(catFrame("normal", 6700, -1, undefined, careSigns(next)).face, "urge")
  assert.equal(next.coins, coins)
  care(next, "litter")
  assert.equal(next.coins, coins - 10)
  assert.equal(clumps(c), 0)
  assert.equal(careSigns(next)?.concern, undefined)
  assert.doesNotMatch(careSigns(next)!.description, /Khay|Mắc tè|bụi/)
})

test("Bé cần đi gấp hoặc vừa lỡ đi ngoài khay vẫn biểu lộ khi bệnh và lúc nhìn sang khay", () => {
  for (const day of [3, 6]) {
    const g = home(day)
    const c = g.cat!
    c.missed = day === 3 ? 2 : 3
    assert.ok(floorWarning(g))
    assert.match(careSigns(g)!.description, day === 3 ? /Mắc đi ngoài/ : /Mắc tè/)
    assert.equal(catFrame(catPose(g), 2800, -1, "tray", careSigns(g)).face, "blocked")
    spill(g, day)
    assert.equal(c.floor?.kind, day === 3 ? "poop" : "pee")
    for (let i = 0; i < (day === 3 ? 3 : 2); i++) {
      assert.equal(catFrame(catPose(g), 6100, -1, undefined, careSigns(g)).face, "accident")
      cleanFloor(g, { ...c.floor! })
    }
    assert.equal(c.floor?.step, "done")
    assert.equal(catFrame(catPose(g), 6100, -1, undefined, careSigns(g)).face, undefined)
  }
})

test("Dữ liệu xúc bị trùng không làm khay sạch trước khi thay cát", () => {
  const g = home()
  g.cat!.scooped = [2, 2, 4, -1]
  const c = restore(JSON.stringify(g), g.date).g.cat!
  assert.deepEqual(c.scooped, [2])
  assert.equal(clumps(c), 2)
  g.cat!.scooped = [2, 0, 1]
  assert.equal(clumps(restore(JSON.stringify(g), g.date).g.cat!), 1)
})

test("Kiểm tra mệt không phụ thuộc việc vẽ mặt và dừng khi bé ngủ", () => {
  const g = home()
  for (const missed of [0, 1, 2, 3]) {
    g.cat!.missed = missed
    assert.equal(isTired(g), careSigns(g)?.tired)
  }
  g.cat!.asleep = true
  assert.equal(isTired(g), false)
  assert.equal(careSigns(g), undefined)
  assert.equal(faceAt(undefined, true, 7, true), undefined)
})
