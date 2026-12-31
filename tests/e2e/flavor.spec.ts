import { afterExercise, care } from "../../src/game"
import { feedSnack } from "../../src/flavor"
import { button, expect, family, saved, test } from "./game"

test("Muỗng hạt giữ vị qua tải lại, thả hụt và xoay máy, chỉ tính khi vào tô đỏ", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  afterExercise(g.cat!)
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Cho ăn").tap()
  const chicken = button(d, "Thịt gà"),
    spoon = button(d, "Muỗng hạt")
  await chicken.tap()
  await button(d, "Cá ngừ").tap()
  await chicken.tap()
  await page.reload()
  await expect(chicken).toHaveAttribute("aria-pressed", "true")
  const grab = async (target: string) => {
    await spoon.hover()
    await page.mouse.down()
    const box = (await button(d, target).boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await expect(spoon).toHaveAttribute("data-grab", "")
  }
  await grab("Tô nước")
  await page.mouse.up()
  await expect(spoon).toBeEnabled()
  await grab("Tô trống")
  await expect(button(d, "Tô trống")).toHaveAttribute("data-over", "")
  await page.setViewportSize({ width: 568, height: 320 })
  await expect(spoon).not.toHaveAttribute("data-grab", "")
  await page.mouse.up()
  expect((await saved(page))?.cat?.taste).toBeUndefined()
  await grab("Tô trống")
  await page.mouse.up()
  await expect(spoon).toBeDisabled()
  await expect(chicken).toBeDisabled()
  await button(d, "Bình nước").tap()
  await expect(button(d, "Lăn bóng")).toBeInViewport({ ratio: 1 })
  expect(await saved(page)).toMatchObject({
    coins: g.coins,
    cat: {
      taste: { first: "chicken" },
      refill: { round: 2, food: true, water: true, flavor: "chicken" },
    },
  })
  await button(d, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await expect(d).toContainText("Bé đã thử • Thịt gà")
})

test("Bé khều vị thích bên trái, nhận vị thứ hai bằng bàn phím và nhớ món tủ", async ({
  page,
  start,
}) => {
  const g = family(3),
    c = g.cat!
  g.motion = true
  g.mute = false
  afterExercise(c)
  feedSnack(g, 2)
  c.taste!.favorite = "tuna"
  care(g, "water")
  afterExercise(c)
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Cho ăn").tap()
  await expect(button(d, "Thịt gà")).toHaveAttribute("aria-pressed", "true")
  await button(d, "Cá ngừ").tap()
  await expect(d.locator(".snack-cat")).toHaveAttribute("data-reaction", "love")
  await expect(d.locator(".snack-cat .cat-art")).toBeInViewport({ ratio: 1 })
  await button(d, "Thịt gà").press("Enter")
  await button(d, "Đổ hạt").press("Enter")
  await expect(button(d, "Cá ngừ")).toHaveAttribute("data-favorite", "true")
  await page.reload()
  await expect(button(d, "Muỗng hạt")).toBeDisabled()
  await button(d, "Thay nước").tap()
  await expect(d).toContainText("đủ ba bữa")
  await button(d, "Xem Nhật ký").tap()
  await expect(d).toContainText("Món tủ của bé • Cá ngừ")
  const cat = (await saved(page))!.cat!
  expect(cat.taste?.found).toBe(3)
  expect(cat.log.filter((e) => e.text.includes("đã thử cả hai vị"))).toHaveLength(1)
})

test("Thử món tủ bằng chạm ở chế độ giảm chuyển động, giữ nguyên bản chính", async ({ page, start }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 320, height: 568 })
  await start(family(1))
  await expect(button(page, "Cho ăn")).toBeVisible()
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Món tủ của bé/).tap()
  const d = page.getByRole("dialog")
  await button(d, "Thịt gà").tap()
  await expect(button(d, "Đổ hạt")).toBeInViewport({ ratio: 1 })
  // Include the falling grains and water drops drawn on bowl pseudo-elements.
  const animations = () =>
    d.locator(".supper").evaluate((el) => el.getAnimations({ subtree: true }).length)
  expect(await animations()).toBe(0)
  await button(d, "Muỗng hạt").tap()
  expect(await animations()).toBe(0)
  await button(d, "Thay nước").tap()
  expect(await animations()).toBe(0)
  await expect(d).toContainText("Món tủ là")
  expect(await saved(page)).toEqual(main)
})
