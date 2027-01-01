import { storageKey } from "../../src/save"
import { bubbleLayout, bubbleSlot } from "../../src/bubbles"
import { newMatch } from "../../src/play"
import { playLayout, roomHeight } from "../../src/playLayout"
import { button, expect, family, saved, test } from "./game"

test("Nối bóng trong phòng, hủy giữa đường, tải lại và hoàn thành bằng bàn phím", async ({
  page,
  start,
}) => {
  const g = family(3)
  const m = { ...newMatch("bubbles", 11), round: 2, score: 2 }
  g.cat!.match = m
  const state = { ...g, panels: ["games"] }
  await start(state)
  const board = page.locator(".play-board")
  await button(page, "Bắt đầu").tap()
  await expect(board).toBeEnabled()
  const r = (await board.boundingBox())!
  const w = await board.locator("canvas").evaluate((el) => (el as HTMLCanvasElement).width)
  const l = bubbleLayout(playLayout(w))
  const point = (i: number) => {
    const [x, y] = l.at(m, i)
    return { x: (x * r.width) / w, y: (y * r.height) / roomHeight }
  }
  const move = (i: number) => page.mouse.move(r.x + point(i).x, r.y + point(i).y)
  await board.tap({ position: point(0) })
  await expect.poll(async () => (await saved(page))?.cat?.match?.connected).toBe(1)
  await move(1)
  await page.mouse.down()
  await move(2)
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(board).toBeEnabled()
  await move(1)
  await page.mouse.down()
  await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2)
  await page.mouse.up()
  await move(1)
  await page.mouse.down()
  await page.setViewportSize({ width: 740, height: 360 })
  await expect.poll(async () => (await board.boundingBox())?.width).toBeGreaterThan(r.width)
  await page.mouse.up()
  await button(page, "Tạm dừng").tap()
  await page.reload()
  await button(page, "Tiếp tục").tap()
  await expect(page.locator(".round-caption")).toContainText("Nối từ số 2")
  await board.press("2")
  await board.press("3")
  await expect(page.locator(".points")).toHaveText("3 điểm")
})

test("Nối bóng bằng một nét ở bản 3D, giữ nguyên điểm ở bản chính", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  g.cat!.eventDone = g.day
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Chơi").tap()
  await button(page, "Trò chơi").tap()
  await button(page.getByRole("dialog"), "Nối bong bóng").tap()
  const board = page.locator(".play-board")
  await button(page, "Bắt đầu").tap()
  await expect(board).toBeEnabled()
  const r = (await board.boundingBox())!
  const l = bubbleLayout(playLayout(Math.round((r.width * roomHeight) / r.height)))
  const move = (i: number) => {
    const [x, y] = l.corners[i]
    return page.mouse.move(r.x + (x * r.height) / roomHeight, r.y + (y * r.height) / roomHeight)
  }
  // Read the shuffled order from the isolated trial save.
  const match = await page.evaluate(
    (key) => JSON.parse(sessionStorage.getItem("3d:" + key)!).cat.match,
    storageKey,
  )
  await move(bubbleSlot(match, 0))
  await page.mouse.down()
  await move(bubbleSlot(match, 1))
  await page.mouse.up()
  await expect(page.locator(".points")).toHaveText("1 điểm")
  await expect(page.locator(".round-caption")).toContainText("Nối từ số 1")
  expect((await saved(page))?.cat?.match).toBeUndefined()
})
