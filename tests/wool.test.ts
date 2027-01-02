import assert from "node:assert/strict"
import { test } from "node:test"
import { Color, Group, InstancedMesh, Mesh } from "three"
import { adopt, advance, care, newGame, type Game } from "../src/game.ts"
import { restore } from "../src/save.ts"
import { swapYarn, wind } from "../src/wind.ts"
import { woolColors } from "../src/wool.ts"
import { Art } from "../src/model/art.ts"
import { yarn } from "../src/model/yarn.ts"

function home() {
  const g = newGame()
  adopt(g, 0, "Bắp")
  return g
}
const reload = (g: Game) => restore(JSON.stringify(g), g.date).g

test("Chải lông mới lấy được len, qua ngày vẫn cuộn tiếp và chỉ ghi một kỷ niệm", () => {
  const g = home()
  wind(g, 0)
  swapYarn(g)
  assert.equal(g.cat!.wool, undefined)
  care(g, "brush")
  wind(g, 0)
  wind(g, 0)
  wind(g, 2)
  const h = reload(g)
  const c = h.cat!
  assert.equal(c.wool, 1)
  advance(h, 1)
  assert.ok(!c.tasks.includes("brush"))
  const before = [c.stamps, h.coins, ...c.tasks]
  const entries = c.log.length
  wind(h, 1)
  assert.equal(reload(h).cat!.wool, 2)
  wind(h, 2)
  wind(h, 2)
  assert.equal(c.log.length, entries + 1)
  assert.match(c.log[0].text, /Bắp/)
  assert.equal(reload(h).cat!.wool, "coat")
  swapYarn(h)
  assert.equal(reload(h).cat!.wool, "purple")
  swapYarn(h)
  assert.equal(c.wool, "coat")
  assert.deepEqual([c.stamps, h.coins, ...c.tasks], before)
})

test("Bỏ màu len lạ trong bản lưu, không cuộn hộ khi bé ngủ hoặc cần khám", () => {
  const g = home()
  const c = g.cat!
  care(g, "brush")
  for (const wool of [0, -1, 3, "1", "blue", [], true]) {
    const raw = JSON.stringify({ ...g, cat: { ...c, wool } })
    assert.equal(restore(raw, g.date).g.cat!.wool, undefined)
  }
  for (const asleep of [true, false]) {
    c.asleep = asleep
    c.missed = asleep ? 0 : 3
    c.wool = 2
    wind(g, 2)
    assert.equal(c.wool, 2)
    c.wool = "coat"
    swapYarn(g)
    assert.equal(c.wool, "coat")
  }
})

test("Đổi màu 15 vòng len 3D theo từng bộ lông, giữ nguyên hình học và vị trí", () => {
  const art = new Art()
  const ball = yarn(art, new Group())
  const [core, loops] = ball.children
  assert.ok(core instanceof Mesh && loops instanceof InstancedMesh)
  const original = core.material
  const geometry = loops.geometry
  const matrices = loops.instanceMatrix.array.slice()
  const purple = loops.instanceColor!.array.slice()
  const color = new Color()
  for (const coat of Object.keys(woolColors) as (keyof typeof woolColors)[]) {
    ball.dye(coat)
    for (let i = 0; i < 15; i++) {
      loops.getColorAt(i, color)
      assert.equal("#" + color.getHexString(), woolColors[coat][Math.floor(i / 5)])
    }
  }
  ball.dye()
  assert.equal(core.material, original)
  assert.equal(loops.geometry, geometry)
  assert.deepEqual(loops.instanceMatrix.array, matrices)
  assert.deepEqual(loops.instanceColor!.array, purple)
  art.dispose()
})
