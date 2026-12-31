import { button, expect, family, saved, test } from "./game"

test("Ba bữa trong phòng, chơi bóng, uống trước và tải lại giữa bữa", async ({ page, start }) => {
  const g = family()
  await page.setViewportSize({ width: 320, height: 568 })
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Cho ăn").tap()
  for (let n = 1; n <= 3; n++) {
    await expect(d).toContainText("Bữa " + n + "/3")
    await button(d, "Bình nước").tap()
    if (n === 2) {
      await page.reload()
      await expect(button(d, "Bình nước")).toBeDisabled()
      await expect(button(d, "Tô trống")).toBeEnabled()
    }
    await button(d, "Tô trống").tap()
    if (n === 3) break
    await expect(button(d, "Lăn bóng")).toBeInViewport({ ratio: 1 })
    await button(d, "Lăn bóng").tap()
    for (let i = 0; i < 3; i++) await d.locator(".yarn-roll button").tap()
    await button(d, "Bữa thứ " + (n + 1)).tap()
  }
  await expect(d).toContainText("đủ ba bữa")
  await expect(button(d, "Lăn bóng")).toHaveCount(0)
  await button(d, "Đóng").tap()
  await expect(button(page, "Bụng 100")).toBeVisible()
  expect(await saved(page)).toMatchObject({
    coins: g.coins - 20,
    cat: { tasks: ["water", "food"], refill: { round: 3, food: true, water: true } },
  })
})

test("Đến giờ ăn khi quay lại, bé được uống thêm và vẫn đi ngủ được", async ({ page, start }) => {
  const g = family(1)
  g.cat!.nextMealAt = Date.now() + 60000
  await start(g)
  await expect(button(page, "Bụng 100")).toBeVisible()
  await page.evaluate(() => {
    const now = Date.now
    Date.now = () => now() + 120000
    window.dispatchEvent(new Event("pagehide"))
    window.dispatchEvent(new Event("pageshow"))
    Date.now = now
  })
  await button(page, "Bụng 60").tap()
  const d = page.getByRole("dialog")
  await expect(d).toContainText("Bữa 2/3")
  await button(d, "Thay nước").tap()
  await button(d, "Đóng").tap()
  await expect(button(page, "Bụng 80")).toBeVisible()
  await button(page, "Đi ngủ").tap()
  await button(d, "Tắt đèn đi ngủ").tap()
  expect(await saved(page)).toMatchObject({
    coins: g.coins,
    cat: { asleep: true, stamps: 1, refill: { round: 2, food: false, water: true } },
  })
})
