import { test } from "node:test"
import assert from "node:assert/strict"
import { newGame, adopt } from "../src/game.ts"
import { aim, checkpoint, duration, newMatch, replaySteps, tick, type Match } from "../src/play.ts"
import {
  beat,
  jump,
  lead,
  landing,
  padAt,
  padIndex,
  padX,
  padY,
  showing,
  stepCount,
  stepHint,
} from "../src/stepGame.ts"
import { playLayout } from "../src/playLayout.ts"
import { restore } from "../src/save.ts"
import { cushionHops } from "../src/toyMotion.ts"

test("Bước nhảy bám thời gian, tiếp đất trước khi đệm lún và trở về giữa khi đến lượt người chơi", () => {
  const m = newMatch("steps", 2)
  const hop = cushionHops([40, 120, 200], 170)
  tick(m, lead + jump / 2)
  assert.equal(hop(m, false).y, 142)
  assert.equal(hop(m, false).x, 160)
  assert.equal(hop(m, true).x, 120)
  assert.equal(hop(m, true).air, 0)
  tick(m, jump / 2)
  assert.equal(hop(m, false).x, 200)
  assert.equal(hop(m, false).press, 0)
  tick(m, 55)
  assert.equal(hop(m, false).press, 1)
  tick(m, beat * 2 - 55)
  assert.deepEqual(hop(m, false), { x: 120, y: 170, air: 0, press: 0, dir: 1 })
})

function watch(m: Match) {
  tick(m, lead + stepCount(m) * beat + jump)
  assert.equal(showing(m), false)
}
function touch(m: Match, i: number, right = true) {
  aim(m, [padX((padAt(m, i) + Number(!right)) % 3), padY], false)
}

test("Mỗi đệm nằm đúng vùng chạm sau xoay máy, bỏ qua khe và ngoài vùng", () => {
  for (const width of [100, 125, 150, 210, 270, 480, 700]) {
    const layout = playLayout(width)
    for (const i of [0, 1, 2]) {
      const at = layout.input("steps", [layout.xAt(padX(i)), layout.toyY(padY)])!
      assert.equal(padIndex(...at), i)
      assert.equal(padIndex(at[0], at[1] + 22), -1)
    }
  }
  assert.equal(padIndex(82, padY), -1)
  assert.equal(padIndex(-32, padY), -1)
})

test("Xem bé nhảy từ 2 đến 5 bước, không lặp liền đệm và không tính chạm sớm", () => {
  for (let seed = 0; seed < 80; seed++) {
    const m: Match = { ...newMatch("steps", seed), practice: true }
    for (let n = 0; n < 7; n++) {
      const count = Math.min(n + 2, 5)
      assert.equal(stepCount(m), count)
      assert.equal(replaySteps(m), false)
      for (let i = 0; i < count; i++) {
        tick(m, i ? beat : lead + jump)
        assert.equal(landing(m), i)
        assert.ok(stepHint(m).endsWith("Đệm " + (padAt(m, i) + 1)))
        if (i) assert.notEqual(padAt(m, i), padAt(m, i - 1))
        touch(m, i)
        assert.equal(m.steps, undefined)
      }
      tick(m, beat)
      assert.equal(showing(m), false)
      for (let i = 0; i < count; i++) touch(m, i)
      assert.equal(m.score, n + 1)
      assert.equal(stepCount(m), count)
      assert.equal(replaySteps(m), false)
      touch(m, 0)
      assert.equal(m.score, n + 1)
      tick(m, 520)
      assert.equal(m.steps, undefined)
    }
  }
})

test("Sai đệm thì bé làm lại cùng đường, xem lại giữa lượt giữ bước và thời gian khi tải lại", () => {
  const g = newGame()
  adopt(g, 0, "Mít")
  const m: Match = newMatch("steps", 17)
  g.cat!.match = { ...m }
  const first = padAt(m, 0)
  watch(m)
  touch(m, 0, false)
  assert.equal(m.score, 0)
  assert.match(stepHint(m), new RegExp("Đệm " + (first + 1)))
  tick(m, 520)
  assert.equal(padAt(m, 0), first)
  watch(m)
  touch(m, 0)
  const time = m.elapsed
  assert.ok(replaySteps(m))
  assert.equal(m.elapsed, time)
  tick(m, 500)
  checkpoint(g, m)
  const loaded = restore(JSON.stringify({ ...g, panels: ["games"] }), g.date).g
  const resume = loaded.cat!.match!
  assert.equal(resume.steps, 1)
  assert.ok(showing(resume))
  touch(resume, 1)
  assert.equal(resume.score, 0)
  watch(resume)
  touch(resume, 1)
  tick(resume, duration)
  assert.equal(resume.score, 1)
  assert.equal(replaySteps(resume), false)
})

test("Thi đủ 3 chuỗi lưu kỷ lục, chăm bé, có chuyện trong nhật ký và khóa điểm khi hết giờ", () => {
  const g = newGame()
  adopt(g, 0, "Mít")
  const m: Match = newMatch("steps", 11)
  g.cat!.match = { ...m }
  for (let n = 0; n < 3; n++) {
    watch(m)
    for (let i = 0; i < n + 2; i++) touch(m, i)
    tick(m, 520)
  }
  assert.equal(m.score, 3)
  tick(m, duration)
  checkpoint(g, m)
  checkpoint(g, m)
  assert.equal(g.cat!.records?.steps, 3)
  assert.ok(g.cat!.tasks.includes("play"))
  assert.equal(JSON.stringify(g).match(/chọn chỗ ngủ trưa/g)?.length, 1)
  touch(m, 0)
  assert.equal(m.steps, undefined)
})
