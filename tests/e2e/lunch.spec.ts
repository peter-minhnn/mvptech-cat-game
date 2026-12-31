import { afterExercise, care } from "../../src/game"
import { feedSnack } from "../../src/flavor"
import { button, expect, family, saved, test } from "./game"

function snack() {
  const g = family(10),
    c = g.cat!
  c.taste = { first: "chicken", favorite: "tuna" }
  c.coat = "black"
  afterExercise(c)
  feedSnack(g, 2)
  return g
}

test("Bữa phụ mở lời mời, đổi tô, kéo hụt và tải lại rồi xem kỷ niệm của hai bé", async ({
  page,
  start,
}) => {
  const g = snack()
  g.motion = true
  g.mute = false
  const requests: string[] = []
  page.on("request", (req) => {
    if (req.url().includes("/Lunch-")) requests.push(req.url())
  })
  await start(g)
  await button(page, "Cho ăn").tap()
  const d = page.getByRole("dialog")
  await expect(button(d, "Mời Mực")).toHaveCount(0)
  await button(d, "Thay nước").tap()
  await expect(button(d, "Mời Mực")).toBeVisible()
  expect(requests).toEqual([])
  await button(d, "Mời Mực").tap()
  const slider = d.getByRole("slider")
  await expect(slider).toHaveAttribute("aria-valuenow", "0")
  expect(requests.length).toBeGreaterThan(0)
  await button(d, "Thịt gà").tap()
  const grab = async (n: number) => {
    const box = (await slider.boundingBox())!
    const bowl = (await d.locator(".lunch-blue").boundingBox())!
    await page.mouse.move(bowl.x + bowl.width / 2, bowl.y + bowl.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * (0.4 + 0.0036 * n), box.y + box.height / 2, { steps: 8 })
    await expect(d.locator(".lunch-view")).toHaveAttribute("data-held", "")
    return box
  }
  await grab(45)
  await page.mouse.up()
  const slide = (await saved(page))!.cat!.lunch!.slide
  expect(slide).toBeGreaterThan(42)
  expect(slide).toBeLessThan(48)
  await page.reload()
  await expect(slider).toHaveAttribute("aria-valuenow", String(slide))
  await expect(button(d, "Thịt gà")).toHaveAttribute("aria-pressed", "true")
  const box = await grab(78)
  await expect(d.locator(".lunch-muc .batLeft")).toBeVisible()
  await page.mouse.move(box.x + box.width * 0.75, box.y - 40)
  await page.mouse.up()
  await expect(slider).toHaveAttribute("aria-valuenow", String(slide))
  await button(d, "Trở lại").tap()
  await button(d, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await d.locator(".line").filter({ hasText: "Bữa trưa bên cửa sổ" }).getByRole("button").tap()
  await expect(slider).toHaveAttribute("aria-valuenow", String(slide))
  await grab(100)
  await page.mouse.up()
  await expect(d).toContainText("Đổi món nhé")
  await expect(d.locator(".lunch-view")).toHaveAttribute("data-end", "swap")
  await page.reload()
  await expect(d).toContainText("Ngày 10")
  await button(d, "Trở lại").tap()
  await d.locator(".line").filter({ hasText: "Bữa trưa bên cửa sổ" }).getByRole("button").tap()
  await expect(d.getByRole("slider")).toHaveCount(0)
  await button(d, "Về phòng").tap()
  const h = await saved(page)
  expect(h!.coins).toBe(g.coins)
  expect(h!.cat!.lunch).toEqual({ slide: 100, day: 10, flavor: "chicken" })
  expect(h!.cat!.log.filter((m) => m.text.startsWith("Bữa trưa bên cửa sổ"))).toHaveLength(1)
  expect(h!.cat!.refill).toMatchObject({ food: true, water: true, round: 2 })
})

test("Hai bé cùng thích cá • hủy, xoay máy, dùng phím và tắt chuyển động", async ({ page, start }) => {
  const g = snack()
  care(g, "water")
  await page.setViewportSize({ width: 320, height: 568 })
  await start(g)
  await button(page, "Cho ăn").tap()
  const d = page.getByRole("dialog")
  await button(d, "Mời Mực").tap()
  const slider = d.getByRole("slider")
  await slider.press("ArrowRight")
  await slider.press("ArrowRight")
  for (const cancel of ["escape", "rotate"]) {
    const b = (await slider.boundingBox())!
    await page.mouse.move(b.x + b.width * 0.47, b.y + b.height * 0.5)
    await page.mouse.down()
    await page.mouse.move(b.x + b.width * 0.75, b.y + b.height * 0.5)
    await expect(d.locator(".lunch-muc .batLeft")).toBeVisible()
    if (cancel === "escape") await page.keyboard.press("Escape")
    else await page.setViewportSize({ width: 568, height: 320 })
    await expect(slider).toHaveAttribute("aria-valuenow", "20")
    await page.mouse.up()
  }
  await expect(button(d, "Đẩy tô")).toBeInViewport({ ratio: 1 })
  await slider.press("End")
  await expect(d).toContainText("hai cái trán")
  expect(
    await d.locator(".lunch-view").evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0)
  expect((await saved(page))?.cat?.lunch?.day).toBe(10)
})

test("Cảnh mẫu mở được Kết quả, chạm đẩy tô khi giảm chuyển động và không đổi bản chính", async ({
  page,
  start,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await start(family(1))
  await expect(button(page, "Cho ăn")).toBeVisible()
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Bữa trưa bên cửa sổ/).tap()
  const d = page.getByRole("dialog")
  await button(d, "Thịt gà").tap()
  await button(d, "Đẩy tô").tap()
  await expect(d).toContainText("Đổi món nhé")
  expect(
    await d.locator(".lunch-view").evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0)
  await button(d, "Kết quả").tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page)).toEqual(main)
})
