import { button, expect, family, saved, test } from "./game"

test("Có thể đóng cửa hàng trong lúc chờ tải mẫu trang trí", async ({ page, start }) => {
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route(/\/DecorShop-.*\.js$/, async (route) => {
    await gate
    await route.continue()
  })
  const g = family(1)
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Cửa hàng").tap()
  try {
    await button(dialog, "Trang trí phòng").tap()
    await expect(button(dialog, "Đang mở…")).toBeDisabled()
    await button(dialog, "Đóng").tap()
    await expect(dialog).toHaveCount(0)
  } finally {
    release()
  }
  await button(page, "Cửa hàng").tap()
  await button(dialog, "Trang trí phòng").tap()
  await expect(dialog).toHaveAccessibleName("Trang trí phòng")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveAccessibleName("Cửa hàng")
  expect(await saved(page)).toMatchObject({ panels: ["shop"], coins: g.coins })
})

test("Thử đồ, xoay máy và tải lại không trừ xu. Đổi giỏ đã mua miễn phí", async ({ page, start }) => {
  const assets: string[] = []
  page.on("request", (request) => {
    if (/\/Decor(Shop|Art)-.*\.js$/.test(request.url())) assets.push(request.url())
  })
  const g = family(1)
  await start(g)
  const dialog = page.getByRole("dialog")
  const shop = async () => {
    await button(page, "Cửa hàng").tap()
    await button(dialog, "Trang trí phòng").tap()
  }
  await button(page, "Cửa hàng").tap()
  await expect(button(dialog, "Trang trí phòng")).toBeVisible()
  expect(assets).toHaveLength(0)
  await button(dialog, "Trang trí phòng").tap()
  await button(dialog, /^Giỏ dâu,/).press("Enter")
  await expect(dialog.locator(".cat-art.lying")).toBeVisible()
  expect(assets).toHaveLength(2)
  await button(dialog, "Chơi với Bắp trên giỏ dâu").tap()
  await button(dialog, "Thảm").tap()
  await button(dialog, /^Thảm sao băng,/).tap()
  await expect(dialog.locator(".cat-art.pounce")).toBeVisible()
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [667, 375],
    [844, 390],
    [1280, 720],
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await expect
      .poll(() =>
        dialog.evaluate((el) => {
          const foot = el.querySelector("footer")!.getBoundingClientRect()
          const options = el.querySelector(".decor-options")!.getBoundingClientRect()
          return (
            el.scrollWidth === el.clientWidth &&
            options.bottom <= foot.top &&
            Math.abs(foot.bottom - el.getBoundingClientRect().bottom) < 2
          )
        }),
      )
      .toBe(true)
  }
  await page.reload()
  await expect(button(dialog, "Giỏ mây, Đang dùng")).toHaveAttribute("aria-pressed", "true")
  expect((await saved(page))?.decor).toBeUndefined()
  expect((await saved(page))?.coins).toBe(g.coins)
  await button(dialog, "Trở lại").tap()
  await button(dialog, "Trang trí phòng").tap()
  await button(dialog, /^Giỏ dâu,/).tap()
  await button(dialog, "Mua & đặt · 60 xu").tap()
  await expect(page.locator(".room-bed")).toBeVisible()
  await expect(page.locator(".pet.roam")).toHaveCount(0)
  await page.reload()
  await expect(page.locator(".room-bed")).toBeVisible()
  await button(page, "Giỏ ngủ").tap()
  await expect(dialog).toHaveAccessibleName("Giỏ ngủ")
  await button(dialog, "Đóng").tap()
  for (const name of ["Giỏ mây", "Giỏ dâu"]) {
    await shop()
    await button(dialog, name + ", Đã có").tap()
    await button(dialog, "Đặt miễn phí").tap()
    await expect(dialog).toHaveCount(0)
  }
  expect(await saved(page)).toMatchObject({
    coins: g.coins - 60,
    decor: { basket: "berry", rug: "blue", owned: ["berry"] },
  })
})

test("Tiền chăm bé được giữ lại, đồ của bản thử không lẫn vào bản chính", async ({ page, start }) => {
  const g = family()
  g.coins = 110
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Cài đặt").tap()
  const trial = dialog.getByRole("switch", { name: "Chơi thử nhiều ngày" })
  const main = await saved(page)
  await trial.tap()
  await expect(trial).toBeChecked()
  await button(dialog, "Đóng").tap()
  await button(page, "Cửa hàng").tap()
  await button(dialog, "Trang trí phòng").tap()
  await button(dialog, "Thảm").tap()
  await button(dialog, /^Thảm cá koi,/).tap()
  await expect(dialog.getByRole("status")).toContainText("Thiếu 10 xu")
  await expect(button(dialog, /Mua & đặt/)).toBeDisabled()
  await button(dialog, /^Thảm cúc,/).tap()
  await button(dialog, "Mua & đặt · 60 xu").tap()
  await page.reload()
  await expect(page.locator(".rug.woven")).toBeVisible()
  expect(await saved(page, true)).toMatchObject({ coins: 50, decor: { rug: "daisy" } })
  expect(await saved(page)).toEqual(main)
  await button(page, "Cài đặt").tap()
  await trial.tap()
  await button(dialog, "Về bản chính").tap()
  await expect(trial).not.toBeChecked()
  await expect(page.locator(".rug.woven")).toHaveCount(0)
  expect(await saved(page)).toEqual(main)
})

test("Bé nằm vào giỏ mới, chạm để khám phá rồi chơi trên thảm trong cùng căn phòng", async ({
  page,
  start,
}) => {
  const g = family(1)
  g.motion = true
  g.mute = false
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Cửa hàng").tap()
  await button(dialog, "Trang trí phòng").tap()
  await button(dialog, /^Giỏ trăng non,/).tap()
  await button(dialog, /Mua & đặt/).tap()
  await expect(page.locator(".pet.to-basket.stay .cat-art.sleeping")).toBeVisible()
  const bed = page.locator(".room-bed.lip")
  await expect(bed).toBeVisible()
  expect(
    await bed.evaluate((el) => {
      const rect = el.getBoundingClientRect()
      const spot = document.querySelector(".spot-basket")!.getBoundingClientRect()
      return Math.abs(rect.left + rect.width / 2 - spot.left - spot.width / 2) < 1
    }),
  ).toBe(true)
  await page.locator(".pet.to-basket").tap()
  await expect(dialog).toHaveAccessibleName("Giỏ ngủ")
  await button(dialog, "Đóng").tap()
  await button(page, "Cửa hàng").tap()
  await button(dialog, "Trang trí phòng").tap()
  await button(dialog, "Thảm").tap()
  await button(dialog, /^Thảm cá koi,/).tap()
  await button(dialog, /Mua & đặt/).tap()
  await expect(page.locator(".pet.to-rug.stay .cat-art.bat")).toBeVisible()
  await page.reload()
  await expect(page.locator(".rug.woven")).toBeVisible()
  await expect(page.locator(".room-bed")).toBeVisible()
  expect(await saved(page)).toMatchObject({
    coins: g.coins - 210,
    decor: { basket: "moon", rug: "koi", owned: ["moon", "koi"] },
  })
  const carpet = await page.locator(".rug.woven").elementHandle()
  await button(page, "Chơi").tap()
  await button(dialog, "Trò chơi").tap()
  await button(dialog, "Cần câu mèo").tap()
  const round = page.getByRole("region", { name: "Cần câu mèo" })
  await button(round, "Bắt đầu").tap()
  await expect(page.locator(".in-round .rug.woven")).toBeVisible()
  expect(await carpet!.evaluate((el) => el.isConnected)).toBe(true)
  await button(round, /^Cần câu mèo\./).tap({ position: { x: 293, y: 391 } })
  await expect(round.getByText("1 điểm", { exact: true })).toBeVisible()
})

test("Cảnh đo trang trí dùng riêng dữ liệu mẫu", async ({ page, start }) => {
  await start(family(1))
  const before = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Góc riêng của bé/).tap()
  await button(page, /^Giỏ cá voi,/).tap()
  await button(page, /Mua & đặt/).tap()
  await expect(page.locator(".pet.to-basket.stay .cat-art.lying")).toBeVisible()
  await button(page, "Kết quả").tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page)).toEqual(before)
})
