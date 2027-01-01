import { storageKey } from "../../src/save"
import { newMatch } from "../../src/play"
import { padAt, padX, padY } from "../../src/stepGame"
import { playLayout, roomHeight } from "../../src/playLayout"
import { button, expect, family, saved, test } from "./game"

test("Nhảy đệm bằng bàn phím, xem lại và giữ bước qua lần tải trang", async ({ page, start }) => {
  const g = family(2)
  const m = { ...newMatch("steps", 21), practice: true as const }
  g.cat!.match = m
  const state = { ...g, panels: ["games"] }
  await start(state)
  const board = page.locator(".play-board")
  const replay = button(page, "Xem lại")
  await expect(replay).toBeEnabled()
  await board.press(String(padAt(m, 0) + 1))
  await expect(page.locator(".round-caption")).toContainText("1/2 bước")
  await replay.tap()
  await expect(replay).toBeDisabled()
  await button(page, "Tạm dừng").tap()
  await page.reload()
  await button(page, "Tiếp tục").tap()
  await expect(replay).toBeEnabled()
  await expect(page.locator(".round-caption")).toContainText("1/2 bước")
  await board.press(String(padAt(m, 1) + 1))
  await expect(page.locator(".points")).toHaveText("1 điểm")
})

test("Nhảy đệm 3D, hủy và xoay màn hình không mất bước hay ghi vào bản chính", async ({
  page,
  start,
}) => {
  const g = family(2)
  g.motion = true
  g.cat!.eventDone = g.day
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Chơi").tap()
  await button(page, "Trò chơi").tap()
  await button(page.getByRole("dialog"), "Nhảy đệm").tap()
  await button(page, "Tập thử").tap()
  await expect(button(page, "Xem lại")).toBeEnabled()
  const board = page.locator(".play-board")
  const match = await page.evaluate(
    (key) => JSON.parse(sessionStorage.getItem("3d:" + key)!).cat.match,
    storageKey,
  )
  const target = async (i: number) => {
    const r = (await board.boundingBox())!
    const w = Math.round((r.width * roomHeight) / r.height)
    const l = playLayout(w)
    return {
      x: (r.width * l.xAt(padX(padAt(match, i)))) / w,
      y: (r.height * l.toyY(padY)) / roomHeight,
    }
  }
  await board.tap({ position: await target(0) })
  await expect(page.locator(".round-caption")).toContainText("1/2 bước")
  const p = await target(1),
    rect = (await board.boundingBox())!
  await page.mouse.move(rect.x + p.x, rect.y + p.y)
  await page.mouse.down()
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(page.locator(".points")).toHaveText("0 điểm")
  await page.setViewportSize({ width: 740, height: 360 })
  await expect.poll(async () => (await board.boundingBox())!.width).toBeGreaterThan(rect.width)
  await board.tap({ position: await target(1) })
  await expect(page.locator(".points")).toHaveText("1 điểm")
  expect((await saved(page))?.cat?.match).toBeUndefined()
})
