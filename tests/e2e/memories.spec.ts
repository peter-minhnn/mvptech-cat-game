import { adopt, advance, leave } from "../../src/game"
import { titles } from "../../src/trust"
import { button, expect, expectPng, family, saved, test } from "./game"

for (const [at, first, second] of [
  [3, "Đưa tay ra", "Đợi bé lại gần"],
  [10, "Má phải", "Gãi cằm"],
  [14, "Xem bé hôm nay", "Chải lông"],
  [30, "Gõ cửa", "Gọi tên bé"],
  [100, "Đắp chăn", "Tắt đèn"],
] as const) {
  test("Tải lại giữa cảnh " + titles[at], async ({ page, start }) => {
    const g = family(at)
    // This checks a same-day reload, even if the test runs across midnight.
    await page.clock.setFixedTime(new Date())
    if (at === 10) {
      g.motion = true
      g.mute = false
    }
    await start(g)
    const dialog = page.getByRole("dialog")
    await button(page, "Gắn bó").tap()
    await button(dialog, new RegExp("^" + titles[at])).tap()
    await button(dialog, first).tap()
    await expect(button(dialog, second)).toBeVisible()
    await page.reload()
    await expect(dialog).toHaveAccessibleName(titles[at])
    await button(dialog, "Chạm tranh · " + second).tap()
    await expect(button(dialog, "Về với bé")).toBeVisible()
    await expect(dialog.getByRole("status")).toContainText("Bắp")
    if (at === 10) {
      await expect(dialog.getByRole("status")).toContainText("bên phải")
      await button(dialog, "Chơi lại").tap()
      await button(dialog, "Má trái").press("Enter")
      await button(dialog, second).press("Enter")
      await expect(dialog.getByRole("status")).toContainText("bên trái")
      expect((await saved(page))?.cat?.favoriteCheek).toBe("right")
    }
    await button(dialog, "Về với bé").tap()
    await button(page, "Nhật ký").tap()
    await expect(dialog.getByText(new RegExp(titles[at]))).toHaveCount(1)
    expect(await saved(page)).toMatchObject({
      coins: g.coins,
      cat: { stamps: at, bond: at, firsts: { [at]: at } },
    })
  })
}

test("Xuất thẻ 30 ngày khi đang treo ảnh đôi", async ({ page, start }) => {
  const g = family(30)
  g.cat!.pairPhotos = { close: 14 }
  g.cat!.room = { photos: {}, frame: "close", explored: [] }
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(dialog, "Xem thẻ").tap()
  await expect(dialog).toHaveAccessibleName("30 ngày bên Bắp")
  await expect(dialog).toContainText("30 lần")
  await expectPng(page, "Lưu thẻ", "meo-oi-30-ngay.png", 1140, 1300)
})

function newHome() {
  const g = family(30)
  const cat = g.cat!
  cat.choices = { 1: 1, 6: 0, 9: 1, 13: 1 }
  cat.habits = ["playful", "playful"]
  cat.pairPhotos = { close: 14 }
  cat.room = { photos: { butterfly: 1 }, frame: "close", explored: [] }
  leave(g, "home", "Cô Lan")
  advance(g, 14)
  adopt(g, 0, "Cam")
  g.cat!.pairPhotos = { foodie: 1 }
  return g
}

test("Đóng Nhật ký trong lúc tải ảnh không làm album bật lại", async ({ page, start }) => {
  const album = /\/Album-.*\.js$/
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route(album, async (route) => {
    await gate
    await route.continue()
  })
  await start(newHome())
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  const latest = button(dialog, "Ảnh mới nhất")
  try {
    await latest.tap()
    await expect(latest).toBeDisabled()
    await expect(button(dialog, "Đang mở…")).toBeDisabled()
    await button(dialog, "Đóng").tap()
    await expect(dialog).toHaveCount(0)
  } finally {
    release()
  }
  await button(page, "Nhật ký").tap()
  await expect(latest).toBeEnabled()
  await latest.tap()
  await expect(button(dialog, "Lật ảnh xem kỷ vật")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(latest).toBeVisible()
  expect((await saved(page))?.panels).toEqual(["book"])
})

test("Đổi tuần, lật ảnh và tải lại sau khi đã đón bé khác", async ({ page, start }) => {
  const g = newHome()
  await start(g)
  const dialog = page.getByRole("dialog")
  const card = dialog.getByRole("region", { name: "Ảnh từ nhà mới của Bắp" })
  const front = button(card, "Lật ảnh xem kỷ vật")
  const picture = () => front.locator("canvas").evaluate((c: HTMLCanvasElement) => c.toDataURL())
  await button(page, "Nhật ký").tap()
  await button(dialog, "Ảnh mới nhất").tap()
  await expect(card).toContainText("Tuần 2 / 2")
  await expect(card).toContainText("Cô Lan")
  await expect(button(dialog, "Tuần sau")).toBeDisabled()
  const latest = await picture()
  await button(dialog, "Tuần trước").press("Enter")
  await expect(card).toContainText("Tuần 1 / 2")
  await expect(button(dialog, "Tuần trước")).toBeDisabled()
  const first = await picture()
  expect(first === latest).toBe(false)
  await page.reload()
  await expect(card).toContainText("Tuần 1 / 2")
  expect((await picture()) === first).toBe(true)
  await front.tap()
  await expect(button(card, "Xem mặt trước")).toContainText("Nút áo")
  await expect(card).toContainText("Cá giấy thắt nơ xanh")
  await expectPng(page, "Lưu ảnh", "meo-oi-Bắp-tuan-1.png", 1024, 880)
  await button(dialog, "Tuần sau").tap()
  await expect(front).toBeVisible()
  expect((await picture()) === latest).toBe(true)
  await button(dialog, "Những ngày bên Bắp").tap()
  await expect(dialog).toContainText("Đã hứa cùng Bắp")
  await expect(dialog).toContainText("Bắp và Mực")
  await expect(button(dialog, /^Treo ảnh/)).toHaveCount(0)
  await button(dialog, "Cam").tap()
  await button(dialog, /^Treo ảnh/).tap()
  await expect(dialog).toHaveCount(0)
  const state = await saved(page)
  expect(state?.cat?.room?.frame).toBe("foodie")
  expect(state?.album).toEqual(g.album)
})

test("Cả hai mặt ảnh và nút lưu vừa màn hình khi xoay máy", async ({ page, start }) => {
  await start(newHome())
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(dialog, "Ảnh mới nhất").tap()
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [390, 844],
    [414, 896],
    [568, 320],
    [667, 375],
    [844, 390],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    for (const action of ["Lật ảnh xem kỷ vật", "Xem mặt trước"]) {
      const print = button(dialog, action)
      await expect(print).toBeInViewport({ ratio: 0.99 })
      await expect(button(dialog, "Lưu ảnh")).toBeInViewport({ ratio: 0.99 })
      const fits = () =>
        dialog.evaluate((d) => {
          const footer = d.querySelector("footer")!.getBoundingClientRect()
          const card = d.querySelector(".new-mail")!.getBoundingClientRect()
          return (
            d.scrollWidth <= d.clientWidth + 1 &&
            card.bottom <= footer.top + 1 &&
            Math.abs(footer.bottom - d.getBoundingClientRect().bottom) <= 5
          )
        })
      await expect.poll(fits, { message: width + "×" + height + " · " + action }).toBe(true)
      await print.tap()
    }
  }
})
