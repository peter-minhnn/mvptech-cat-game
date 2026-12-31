import { button, expect, family, saved, test } from "./game"

test("Kéo rèm ngày mưa, đổi hướng, hủy, thả hụt, xoay máy, lưu giữa chừng và đón nắng", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  g.cat!.rest = "blanket"
  await start(g)
  await button(page, "Cửa sổ").tap()
  const d = page.getByRole("dialog")
  await button(d, "Kéo rèm").tap()
  const slider = d.getByRole("slider")
  await expect(slider).toHaveAttribute("aria-valuenow", "0")
  await d.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  const rect = (await slider.boundingBox())!
  const y = rect.y + rect.height * 0.36
  const move = (v: number) => page.mouse.move(rect.x + (rect.width * (20 + v)) / 192, y, { steps: 4 })
  await move(0)
  await page.mouse.down()
  await move(93)
  await move(39)
  await expect(slider).toHaveAttribute("aria-valuenow", /^(38|39|40)$/)
  await page.mouse.up()
  const first = (await saved(page))!.cat!.room!.shade!
  expect(first.rain).toBe(true)
  await move(first.open)
  await page.mouse.down()
  await move(100)
  await page.mouse.move(rect.x + rect.width * 0.75, rect.y - 20)
  await page.mouse.up()
  await expect(slider).toHaveAttribute("aria-valuenow", String(first.open))
  await move(first.open)
  await page.mouse.down()
  await move(100)
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(slider).toHaveAttribute("aria-valuenow", String(first.open))
  await page.reload()
  await expect(slider).toHaveAttribute("aria-valuenow", String(first.open))
  await page.setViewportSize({ width: 568, height: 320 })
  await expect(button(d, "Mở rèm")).toBeInViewport({ ratio: 1 })
  await slider.press("ArrowRight")
  await expect(slider).toHaveAttribute("aria-valuenow", String(first.open + 10))
  await slider.press("End")
  await expect(d.locator(".carried-bed")).toBeVisible()
  await expect(d.locator(".walking")).toBeVisible()
  await expect(d.locator(".batLeft")).toBeVisible()
  await button(d, "Đón nắng").tap()
  await expect(d.locator(".sleeping")).toBeVisible()
  await page.reload()
  await expect(d.locator(".sleeping")).toBeVisible()
  expect((await saved(page))!.cat!.log.length).toBe(g.cat!.log.length + 1)
  await button(d, "Trở lại").tap()
  await expect(button(d, "Kéo rèm")).toBeVisible()
})

test("Không cần góc nghỉ, chạm mở khép rèm, tắt hiệu ứng, không nhận thêm thưởng", async ({
  page,
  start,
}) => {
  const g = family(1)
  await start(g)
  await button(page, "Cửa sổ").tap()
  const d = page.getByRole("dialog")
  await button(d, "Kéo rèm").tap()
  await button(d, "Mở rèm").tap()
  await expect(d.locator(".sleeping")).toBeVisible()
  await button(d, "Khép rèm").tap()
  await button(d, "Ngắm mưa").tap()
  await button(d, "Mở rèm").tap()
  await expect(d.locator(".morning")).toHaveAttribute("data-phase", "rest")
  expect(await d.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  const h = (await saved(page))!
  expect(h.coins).toBe(g.coins)
  expect(h.cat!.log.length).toBe(g.cat!.log.length + 1)
  expect(h.cat!.room!.visit!.step).toBe(0)
})
