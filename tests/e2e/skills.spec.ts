import { button, expect, family, saved, test } from "./game"

test("Đập tay ngày mưa, tải lại giữa truyện và xem kỷ niệm trong nhật ký", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  g.mute = false
  const assets: string[] = []
  page.on("request", (r) => {
    if (/\/Training-.*\.js$/.test(r.url())) assets.push(r.url())
  })
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Chơi").tap()
  await expect(button(dialog, "Dạy bé")).toBeVisible()
  expect(assets).toHaveLength(0)
  await button(dialog, "Dạy bé").tap()
  await button(dialog, /^Chạm vào tranh/).tap()
  expect(assets).toHaveLength(1)
  await expect(button(dialog, "Đập tay, 1/3")).toBeVisible()
  await button(dialog, /Bí mật ngày mưa/).tap()
  await button(dialog, "Ghé nhìn").tap()
  await expect(button(dialog, "Chạm vào chân bé")).toBeVisible()
  await page.reload()
  await expect(dialog).toContainText("2/3")
  await button(dialog, "Chạm vào chân bé").tap()
  await expect(dialog).toContainText("Bốp!")
  const before = await saved(page)
  expect(before?.cat?.lessons).toMatchObject({ rain: 3, keepsake: 3, marks: { five: 3 } })
  expect(before?.cat?.stamps).toBe(3)
  await button(dialog, "Khép lại").tap()
  await expect(button(dialog, "Đập tay, 3/3")).toBeVisible()
  await button(dialog, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await button(dialog.locator(".line").filter({ hasText: "Bí mật ngày mưa" }), "Xem lại").tap()
  await button(dialog, "Ghé nhìn").tap()
  await button(dialog, "Đập tay").tap()
  await expect(dialog).toContainText("3/3")
  expect((await saved(page))?.cat).toEqual(before?.cat)
})

test("Tập bằng cử chỉ và bàn phím, không tràn màn hình khi xoay ngang", async ({ page, start }) => {
  await start(family(1))
  const dialog = page.getByRole("dialog")
  await button(page, "Chơi").tap()
  await button(dialog, "Dạy bé").tap()
  await button(dialog, "Xoay vòng, 0/3").tap()
  const field = dialog.locator(".lesson-field")
  await field.tap()
  await expect(dialog.getByRole("status")).toContainText("Thử lại")
  const { x, y, width, height } = (await field.boundingBox())!
  const move = (a: number, b: number) => page.mouse.move(x + width * a, y + height * b, { steps: 4 })
  await move(0.8, 0.5)
  await page.mouse.down()
  await move(0.5, 0.85)
  await move(0.2, 0.5)
  await move(0.5, 0.15)
  await move(0.8, 0.5)
  await page.mouse.up()
  await expect(button(dialog, "Xoay vòng, 1/3")).toBeVisible()
  await button(dialog, "Nằm xuống, 0/3").tap()
  await move(0.5, 0.1)
  await page.mouse.down()
  await move(0.5, 0.85)
  await page.mouse.up()
  await expect(button(dialog, "Nằm xuống, 1/3")).toBeVisible()
  await button(dialog, "Giả vờ ngủ, 0/3").tap()
  await button(dialog, "Nói khẽ").press("Enter")
  await expect(button(dialog, "Giả vờ ngủ, 1/3")).toBeVisible()
  await page.reload()
  await expect(button(dialog, "Giả vờ ngủ, 1/3")).toHaveAttribute("aria-pressed", "true")
  for (const [width, height] of [
    [320, 568],
    [667, 375],
    [390, 844],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    await expect(button(dialog, "Nói khẽ")).toBeInViewport()
    await expect(field).toBeInViewport()
    expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth + 1)).toBe(true)
  }
  expect((await saved(page))?.cat?.lessons?.marks).toEqual({ turn: 1, down: 1, pretend: 1 })
})

test("Bé no tự khoe kỹ năng và chạm vào bé mở đúng bài tập", async ({ page, start }) => {
  const g = family(1)
  g.motion = true
  g.cat!.lessons = { marks: { turn: 3 }, choice: "down" }
  await start(g)
  const show = button(page, "Xem bé xoay vòng nè!")
  await expect(show).toBeVisible({ timeout: 13500 })
  await show.tap()
  const dialog = page.getByRole("dialog")
  await expect(button(dialog, "Xoay vòng, 3/3")).toHaveAttribute("aria-pressed", "true")
  await button(dialog, "Diễn lại").tap()
  await expect(dialog.locator(".trick-cat")).toBeVisible()
  expect((await saved(page))?.cat?.stamps).toBe(1)
})
