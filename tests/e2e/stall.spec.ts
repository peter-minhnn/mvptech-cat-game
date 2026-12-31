import type { Page, Locator } from "@playwright/test"
import { stringFlags, hangGift, takeGroupPhoto } from "../../src/fairGame"
import { boxes, boxX, newMatch } from "../../src/play"
import { playLayout, pawsY } from "../../src/playLayout"
import { cakes, order } from "../../src/stall"
import { patrons } from "../../src/regulars"
import { button, expect, family, friends, saved, test } from "./game"

async function drag(page: Page, from: Locator, to: Locator) {
  const a = (await from.boundingBox())!,
    b = (await to.boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 })
  await expect(from).not.toHaveCSS("transform", "none")
  await page.mouse.up()
}

test("Quầy bánh trong game chính • kéo rót, tạm nghỉ, giao đúng ba đơn và nhận lương", async ({
  page,
  start,
}) => {
  const g = friends()
  stringFlags(g, [1, 3])
  hangGift(g, 1, false)
  hangGift(g, 3, true)
  takeGroupPhoto(g)
  g.motion = true
  const loaded: string[] = []
  page.on("request", (r) => {
    if (/NightStall-.*\.js/.test(r.url())) loaded.push(r.url())
  })
  await start(g)
  await button(page, /Đi làm thêm/).tap()
  const d = page.getByRole("dialog")
  const job = button(d, /Quầy bánh chợ đêm/)
  await expect(job).toBeVisible()
  expect(loaded).toHaveLength(0)
  await job.tap()
  const pan = d.locator(".stall-pan")
  await expect(pan).toBeVisible()
  expect(loaded).toHaveLength(1)
  for (let n = 0; n < 3; n++) {
    const s = (await saved(page))!.stall!
    const { side, shape } = order(s)
    const name = patrons[s.guests[side]].name,
      other = patrons[s.guests[1 - side]].name
    if (!n) {
      await button(d, "Khuôn " + cakes[(shape + 1) % 3]).tap()
      await expect(d.getByRole("status")).toContainText("muốn bánh")
    }
    await button(d, "Khuôn " + cakes[shape]).tap()
    if (!n) {
      const jug = d.locator(".stall-jug")
      await drag(page, jug, d.locator(".stall-guest.west"))
      await expect(jug).toBeEnabled()
      await drag(page, jug, pan)
      await expect(d.locator(".stall-pan.raw")).toBeVisible()
      await page.evaluate(() => window.dispatchEvent(new Event("pagehide")))
      await expect(button(d, "Tiếp tục")).toBeVisible()
      const heat = (await saved(page))!.stall!.heat
      expect(heat).toBeGreaterThan(0)
      await page.reload()
      await expect(button(d, "Tiếp tục")).toBeVisible()
      expect((await saved(page))!.stall!.heat).toBe(heat)
      await button(d, "Tiếp tục").tap()
    } else await button(d, "Rót bột").tap()
    await expect(d.getByRole("status")).toContainText("Vàng rồi")
    await button(d, "Lật bánh").tap()
    const target = button(d, "Đưa bánh cho " + name)
    await expect(target).toBeEnabled()
    if (!n) {
      await button(d, "Giao cho " + other).tap()
      await expect(d.getByRole("status")).toContainText("Bánh này của " + name)
      await drag(page, pan, target)
    } else if (n === 1) await target.tap()
    else await button(d, "Giao cho " + name).press("Enter")
    await expect.poll(async () => (await saved(page))!.stall!.served).toBe(n + 1)
    await expect(button(d, /Đã giao/)).toHaveCount(0)
  }
  const pay = button(d, "Nhận 50 xu")
  await expect(pay).toBeVisible()
  await page.reload()
  await pay.tap()
  await expect(d).toHaveCount(0)
  const after = (await saved(page))!
  expect(after.stall).toBeUndefined()
  expect(after.coins).toBe(g.coins + 50)
  expect(after.shifts).toBe(g.shifts + 1)
})

test("Đoán chiếc hộp • ba mặt hộp giống nhau, phím mũi tên chọn đúng hộp khi trộn nhanh", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  const m = { ...newMatch("boxes", 8), score: 4, round: 4 }
  g.cat!.match = m
  const playing = { ...g, panels: ["games"] }
  await start(playing)
  await button(page, "Bắt đầu").tap()
  const board = page.locator(".play-board")
  const status = page.locator(".round-caption")
  await expect(status).toContainText("Đang trộn · 5 lần")
  await board.press("Enter")
  await expect(status).toContainText("Bé ở hộp nào?")
  const c = board.locator("canvas")
  const w = await c.evaluate((el) => (el as HTMLCanvasElement).width)
  const { boxScale: k, xAt } = playLayout(w)
  const centres = [0, 1, 2].map((i) => Math.round(xAt(boxX(i))))
  const same = await c.evaluate(
    (el, { centres, k, y }) => {
      const ctx = (el as HTMLCanvasElement).getContext("2d")!
      const r = Math.floor(k * 25)
      const faces = centres.map((x) => ctx.getImageData(x - r, y, 2 * r, Math.floor(k * 31)).data)
      return faces.slice(1).every((face) => face.every((n, i) => n === faces[0][i]))
    },
    { centres, k, y: Math.round(pawsY - 35 * k) },
  )
  expect(same).toBe(true)
  const row = boxes({ ...m, elapsed: 2500 }, false)
  const x = row.positions[row.initial]
  await board.press(x === 120 ? "ArrowUp" : x < 120 ? "ArrowLeft" : "ArrowRight")
  await board.press("Enter")
  await expect(page.locator(".points")).toContainText("5 điểm")
})

test("Hai cảnh đo không thay đổi tiến độ đang chơi", async ({ page, start }) => {
  await start(family(2))
  await expect(button(page, /Đi làm thêm/)).toBeVisible()
  const before = await saved(page)
  for (const title of [/Quầy bánh chợ đêm/, /Đoán chiếc hộp/]) {
    await page.goto("/?kiemtra=1")
    await button(page, title).tap()
    await expect(page.locator(".stall, .mode-boxes")).toBeVisible()
    await button(page, "Kết quả").tap()
    await expect(page.locator(".check-lines")).toBeVisible()
    expect(await saved(page)).toEqual(before)
  }
})
