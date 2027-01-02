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

test("Kéo nhanh xẻng 3D không để lại vệt, hủy khi rời trang và xúc lại đúng một lần", async ({
  page,
  start,
}) => {
  const g = family()
  g.motion = true
  g.cat!.scooped = [1, 2]
  await page.setViewportSize({ width: 790, height: 702 })
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  await button(page, "Dọn cát").tap()
  const tool = button(page, "Xẻng xúc cát")
  const tray = page.locator(".clean-tray")
  const target = button(page, "Xúc cát 1")
  await expect(tool.locator("image")).toHaveCount(1)
  await expect(tray).toBeVisible()
  await tray.evaluate(async (el) => {
    await Promise.all(
      el
        .closest("dialog")!
        .getAnimations()
        .map((a) => a.finished),
    )
  })
  const from = await center(tool)
  const to = await center(target)
  const box = (await tray.boundingBox())!
  // Compare the empty middle of the tray before release, while still holding
  // the scoop at the far end. A full repaint on drop could hide the bug.
  const clip = {
    x: box.x + box.width * 0.28,
    y: box.y + 16,
    width: box.width * 0.44,
    height: box.height - 32,
  }
  const before = await page.screenshot({ clip })
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  for (let i = 0; i < 7; i++) await page.mouse.move(i % 2 ? from.x : to.x, from.y - 9, { steps: 5 })
  await expect(tool).toHaveAttribute("data-grab", "")
  const art = await tool.locator(".tool-art").boundingBox()
  expect(Math.abs(art!.x + art!.width / 2 - to.x)).toBeLessThan(2)
  const after = await page.screenshot({ clip })
  if (!after.equals(before)) {
    // Metal can round a gradient channel differently after compositing.
    // Compare every pixel so even a thin strip left by the scoop fails.
    const delta = await page.evaluate(async (pngs) => {
      const [a, b] = await Promise.all(pngs.map(async (png) => {
        const image = new Image()
        image.src = "data:image/png;base64," + png
        await image.decode()
        const canvas = document.createElement("canvas")
        canvas.width = image.width
        canvas.height = image.height
        const ctx = canvas.getContext("2d")!
        ctx.drawImage(image, 0, 0)
        return ctx.getImageData(0, 0, image.width, image.height)
      }))
      if (a.width !== b.width || a.height !== b.height) throw Error("Kích thước khay đã đổi")
      let max = 0
      for (let i = 0; i < a.data.length; i++)
        max = Math.max(max, Math.abs(a.data[i] - b.data[i]))
      return max
    }, [before.toString("base64"), after.toString("base64")])
    expect(delta).toBeLessThanOrEqual(1)
  }
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")))
  await page.mouse.up()
  await page.evaluate(() => window.dispatchEvent(new Event("pageshow")))
  await expect(tool).not.toHaveAttribute("data-grab", "")
  await expect(target).toBeEnabled()
  await drag(page, tool, target)
  await expect(tray).toContainText("Sạch bong!")
  await expect(page.locator("dialog .money")).toContainText(String(g.coins - 10))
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
