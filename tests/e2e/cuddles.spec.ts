import { button, expect, family, saved, test } from "./game"
import { storageKey } from "../../src/save"

test("Chơi giữ các vùng đã nựng khi tải lại, thả hụt không cộng lần", async ({ page, start }) => {
  const g = family(3)
  g.cat!.eventDone = g.day
  await start(g)
  await button(page.locator(".dock"), "Chơi").tap()
  const dialog = page.getByRole("dialog")
  const cat = button(dialog, "Vuốt ve")
  await expect(cat).toBeVisible()
  const r = (await cat.boundingBox())!
  await page.mouse.move(r.x + r.width * 0.27, r.y + r.height * 0.16)
  await page.mouse.down()
  await page.mouse.move(r.x - 15, r.y)
  await page.mouse.up()
  await expect(dialog.locator(".pet-zones .accent")).toHaveCount(0)
  await button(dialog, "Gãi tai").tap()
  await expect.poll(async () => (await saved(page))?.cat?.house?.cuddles?.zones).toEqual(["ear"])
  await page.reload()
  await expect(button(dialog, "Gãi tai")).toHaveAccessibleDescription("Đã vuốt hôm nay")
  await button(dialog, "Xoa má").press("Enter")
  await button(dialog, "Gãi cằm").tap()
  await expect(dialog.locator(".stroke .knead")).toBeVisible()
  await expect(dialog.locator(".pet-hint")).toContainText("đạp sữa")
  await expect(dialog.locator(".pet-zones .accent")).toHaveCount(3)
  await button(dialog, "Gãi cằm").tap()
  await expect.poll(async () => (await saved(page))?.cat?.house?.cuddles?.days).toBe(1)
})

test("Phòng 3D nhận vùng thả cuối, hủy khi xoay máy và tách tiến độ với bản chính", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.cat!.eventDone = g.day
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  const cat = page.locator(".pet")
  const visit = () =>
    page.evaluate(
      (key) => JSON.parse(sessionStorage.getItem("3d:" + key) ?? "null")?.cat?.house?.cuddles,
      storageKey,
    )
  const rub = async () => {
    const r = (await cat.boundingBox())!
    await page.mouse.move(r.x + r.width * 0.24, r.y + r.height * 0.15)
    await page.mouse.down()
    await page.mouse.move(r.x + r.width * 0.36, r.y + r.height * 0.17)
    await expect(cat).toHaveAttribute("data-rub", "ear")
    await page.mouse.move(r.x + r.width * 0.31, r.y + r.height * 0.36)
    await expect(cat).toHaveAttribute("data-rub", "cheek")
    await page.mouse.move(r.x + r.width * 0.46, r.y + r.height * 0.5)
    await expect(cat).toHaveAttribute("data-rub", "chin")
  }
  await rub()
  await page.setViewportSize({ width: 740, height: 360 })
  await expect(cat).not.toHaveAttribute("data-rub", /.+/)
  await page.mouse.up()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  expect(await visit()).toBeUndefined()
  await page.setViewportSize({ width: 390, height: 844 })
  await rub()
  await page.mouse.up()
  await expect.poll(visit).toEqual({ day: 3, zones: ["chin"], days: 0 })
  await button(page, "Vuốt lông").press("Enter")
  await button(page, "Vuốt lông").press("Enter")
  await expect(cat).toHaveAttribute("data-rub", "knead")
  await expect.poll(async () => (await visit())?.days).toBe(1)
  await page.reload()
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  expect((await visit()).days).toBe(1)
  expect((await saved(page))?.cat?.house?.cuddles).toBeUndefined()
})
