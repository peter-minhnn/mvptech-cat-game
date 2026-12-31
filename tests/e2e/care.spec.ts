import type { Locator, Page } from "@playwright/test"
import { button, expect, family, saved, test } from "./game"

async function center(control: Locator) {
  await expect(control).toBeInViewport({ ratio: 1 })
  const box = (await control.boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function drag(page: Page, tool: Locator, target: Locator) {
  const start = await center(tool)
  const end = await center(target)
  await page.mouse.move(start.x, start.y)
  await page.mouse.down()
  await page.mouse.move(end.x, end.y, { steps: 6 })
  await expect(tool).toHaveAttribute("data-grab", "")
  await page.mouse.up()
  await expect(tool).not.toHaveAttribute("data-grab", "")
}

test("Kéo đúng tô mới tính bữa ăn, nhấc bình nước và đổi hướng không trừ tiền hai lần", async ({
  page,
  start,
}) => {
  const g = family()
  g.motion = true
  const resources: string[] = []
  page.on("request", (req) => {
    if (req.url().includes("CareTools-")) resources.push(req.url())
  })
  await start(g)
  const d = page.getByRole("dialog")
  await expect(button(page, "Cho ăn")).toBeVisible()
  expect(resources).toEqual([])
  await button(page, "Cho ăn").tap()
  const bag = button(d, "Cho ăn"),
    jug = button(d, "Bình nước")
  await expect(bag).toBeEnabled()
  expect(resources.length).toBeGreaterThan(0)
  await drag(page, bag, button(d, "Tô nước"))
  await expect(bag).toBeEnabled()
  expect((await saved(page))?.coins).toBe(g.coins)
  await drag(page, bag, button(d, "Tô trống"))
  await expect(button(d, "Đã ăn no")).toBeDisabled()
  await page.setViewportSize({ width: 568, height: 320 })
  await drag(page, jug, button(d, "Tô nước"))
  await expect(button(d, "Đã thay nước")).toBeDisabled()
  await page.reload()
  await expect(button(d, "Đã ăn no")).toBeDisabled()
  expect((await saved(page))?.coins).toBe(g.coins - 20)
  expect((await saved(page))?.cat?.tasks).toEqual(["food", "water"])
})

test("Kéo xẻng, dùng bàn phím, chạm và vuốt lược trên màn hình nhỏ", async ({ page, start }) => {
  const g = family()
  await page.setViewportSize({ width: 320, height: 568 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await start(g)
  await button(page, "Dọn cát").tap()
  const d = page.getByRole("dialog")
  await drag(page, button(d, "Xẻng xúc cát"), button(d, "Xúc cát 3"))
  await expect(button(d, "Xúc cát 3")).toBeHidden()
  expect((await saved(page))?.cat?.scooped).toEqual([2])
  await button(d, "Xẻng xúc cát").press("Enter")
  await expect(button(d, "Xúc cát 1")).toBeHidden()
  await button(d, "Xúc cát 2").tap()
  await expect(d).toContainText("Sạch bong!")
  await button(d, "Chải lông").tap()
  await drag(page, button(d, "Lược của bé"), button(d, "Vuốt lưng"))
  await expect(button(d, "Đã chải lông")).toBeDisabled()
  expect((await saved(page))?.cat?.tasks).toEqual(["litter", "brush"])
  expect((await saved(page))?.coins).toBe(g.coins - 10)
})

test("Chải trực tiếp trên người bé và chạm dụng cụ vẫn dùng được", async ({ page, start }) => {
  await start(family())
  await button(page, "Chải lông").tap()
  const d = page.getByRole("dialog")
  const cat = button(d, "Vuốt lưng")
  const { x, y } = await center(cat)
  await page.mouse.move(x, y - 25)
  await page.mouse.down()
  await page.mouse.move(x, y + 25, { steps: 4 })
  await expect(button(d, "Lược của bé")).toHaveAttribute("data-grab", "")
  await page.mouse.up()
  await expect(button(d, "Đã chải lông")).toBeDisabled()
  await button(d, "Đóng").tap()
  await button(page, "Cho ăn").tap()
  await button(d, "Cho ăn").tap()
  await button(d, "Bình nước").tap()
  await expect(button(d, "Đã thay nước")).toBeDisabled()
  expect((await saved(page))?.cat?.tasks).toEqual(["brush", "food", "water"])
})
