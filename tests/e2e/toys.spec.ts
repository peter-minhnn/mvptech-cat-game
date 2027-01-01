import { receiver } from "../../src/play"
import { catchY, playLayout, roomHeight, serveY } from "../../src/playLayout"
import { button, expect, family, saved, test } from "./game"
import { storageKey } from "../../src/save"

test("Vồ lông vũ hai phía trong phòng 3D, đổi hướng và lưu chuỗi trúng", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  g.mute = false
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Chơi").tap()
  await button(page, "Trò chơi").tap()
  await button(page.getByRole("dialog"), "Cần câu mèo").tap()
  const board = page.locator(".play-board")
  const cat = page.locator(".in-round .pet .cat-art").first()
  await button(page, "Bắt đầu").tap()
  const position = () =>
    cat.evaluate((el) => {
      const matrix = new DOMMatrix(getComputedStyle(el).transform)
      return { x: matrix.e, y: matrix.f, scale: matrix.a }
    })
  const startAt = await position()
  await board.tap({ position: { x: 325, y: 335 } })
  await expect.poll(async () => (await position()).y).toBeLessThan(startAt.y - 40)
  await expect(page.locator(".points")).toHaveText("1 điểm")
  expect((await position()).x).toBeGreaterThan(startAt.x + 60)
  await expect(page.locator(".round-caption")).toContainText("sang trái")
  await board.tap({ position: { x: 55, y: 340 } })
  await expect.poll(async () => (await position()).y).toBeLessThan(startAt.y - 40)
  expect((await position()).scale).toBeGreaterThan(0)
  await expect(page.locator(".points")).toHaveText("2 điểm")
  await button(page, "Tạm dừng").tap()
  await page.reload()
  await expect(button(page, "Tiếp tục")).toBeVisible()
  expect(
    await page.evaluate((key) => JSON.parse(sessionStorage.getItem(key)!).cat.match, "3d:" + storageKey),
  ).toMatchObject({ score: 2, streak: 2, bestStreak: 2 })
})

test("Kéo len thấy bóng dịch theo tay, thả về phía bé rồi giữ điểm khi tạm dừng", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  await start(g)
  await button(page, "Chơi").tap()
  const dialog = page.getByRole("dialog")
  await button(dialog, "Trò chơi").tap()
  await button(dialog, "Chuyền bóng").tap()
  const round = page.getByRole("region", { name: "Chuyền bóng" })
  const board = button(round, /^Chuyền bóng\./)
  const canvas = board.locator("canvas")
  await expect(canvas).toBeVisible()
  const w = await canvas.evaluate((el: HTMLCanvasElement) => el.width)
  const l = playLayout(w)
  const match = (await saved(page))?.cat?.match
  const goal = l.xAt(receiver(match!))
  await button(round, "Bắt đầu").tap()
  await expect(board).toBeEnabled()
  const area = (await board.boundingBox())!
  const x = (n: number) => area.x + (n / w) * area.width
  const y = (n: number) => area.y + (n / roomHeight) * area.height
  await page.mouse.move(x(l.centre), y(serveY))
  await page.mouse.down()
  await page.mouse.move(x(goal), y(catchY - 7), { steps: 5 })
  // Measure only purple pixels on the transparent toy layer. A stationary ball
  // with a moving dotted line must not pass this check.
  await expect
    .poll(() =>
      canvas.evaluate((el: HTMLCanvasElement) => {
        const pixels = el.getContext("2d")!.getImageData(0, 0, el.width, el.height).data
        let sum = 0,
          count = 0
        for (let i = 0; i < pixels.length; i += 4) {
          if (pixels[i + 2] - pixels[i] > 20 && pixels[i + 3] === 255) {
            sum += (i / 4) % el.width
            count++
          }
        }
        return count ? sum / count : el.width
      }),
    )
    .toBeLessThan(l.centre - 5)
  await expect(round.getByText("0 điểm", { exact: true })).toBeVisible()
  await page.mouse.up()
  await expect(round.getByText("1 điểm", { exact: true })).toBeVisible()
  await button(round, "Tạm dừng").tap()
  await expect(button(round, "Tiếp tục")).toBeVisible()
  await page.reload()
  await expect(round.getByText("1 điểm", { exact: true })).toBeVisible()
  await button(round, "Đóng").tap()
  await expect(page.locator(".pet .cat-art")).toHaveCSS("transform", "none")
})
