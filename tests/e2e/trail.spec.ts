import { button, expect, family, saved, test } from "./game"

function stamped(ink: "red" | "blue" = "blue") {
  const g = family(17)
  g.cat!.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: 7 + i, answer }))
  g.cat!.postcard = { read: 16, reply: { day: 17, ink } }
  return g
}

test("Đóng Nhật ký giữa lúc tải chậm không mở trò tìm quà ngoài ý muốn", async ({ page, start }) => {
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  const pattern = /\/TrailRoom-.*\.js$/
  await page.route(pattern, async (route) => {
    await gate
    await route.continue()
  })
  await start(stamped())
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  try {
    await Promise.all([page.waitForRequest(pattern), button(dialog, "Tìm quà").tap()])
    await expect(button(dialog, "Đang mở…")).toBeDisabled()
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  } finally {
    release()
  }
  await button(page, "Nhật ký").tap()
  await button(dialog, "Tìm quà").tap()
  await expect(page.locator(".trail-stage")).toHaveAttribute("data-step", "0")
  expect((await saved(page))?.panels).toEqual(["book", "trail"])
})

test("Bé đánh hơi, chọn nhầm hai lần, tải lại sau từng chặng và chơi ngược không nhận quà lần hai", async ({
  page,
  start,
}) => {
  const requests: string[] = []
  page.on("request", (r) => {
    if (/TrailRoom|TrailGift|\.mp3/.test(r.url())) requests.push(r.url())
  })
  await start(stamped())
  const cat = page.locator(".pet .cat-art")
  const original = await cat.elementHandle()
  const trail = page.getByRole("region", { name: "Theo dấu chân Mực" })
  const dialog = page.getByRole("dialog")
  const invite = button(page, "Theo dấu chân Mực")
  await expect(invite).toBeVisible()
  expect(requests).toEqual([])
  await invite.tap()
  await expect(trail).toHaveAttribute("data-step", "0")
  expect(await cat.evaluate((current, before) => current === before, original)).toBe(true)
  expect(requests.some((r) => r.includes("TrailRoom"))).toBe(true)
  await button(trail, "Tủ gỗ · Đỏ son").tap()
  await expect(trail.getByRole("status")).toContainText("Khác màu")
  await button(trail, "Cửa sổ · Xanh biển").tap()
  await expect(trail.getByRole("status")).toContainText("giỏ ngủ")
  expect((await saved(page))?.cat?.postcard?.trail).toBeUndefined()
  await button(trail, "Xem câu đố").tap()
  await button(trail, "Đánh hơi").press("Enter")
  const basket = button(trail, "Giỏ ngủ · Xanh biển")
  await expect(basket).toHaveClass(/pointed/)
  await basket.press("Space")
  await page.reload()
  await expect(trail).toHaveAttribute("data-step", "1")
  await button(trail, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await button(dialog, "Tìm tiếp").tap()
  await button(trail, "Cửa sổ · Xanh biển").tap()
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveAccessibleName("Nhật ký của Bắp")
  await button(dialog, "Tìm tiếp").tap()
  await button(trail, "Kệ sách · Xanh biển").tap()
  await expect(button(trail, "Mở quà")).toBeVisible()
  await page.reload()
  await button(trail, "Gỡ nơ vàng").tap()
  await expect(trail.getByRole("status")).toContainText("Cá bông")
  const done = await saved(page)
  expect(done?.cat?.postcard?.trail).toEqual({ step: 3, opened: 17 })
  await button(trail, "Tìm lại").tap()
  for (const place of ["Kệ sách", "Cửa sổ", "Giỏ ngủ"]) await button(trail, place + " · Xanh biển").tap()
  await button(trail, "Mở quà").tap()
  await button(trail, "Về với bé").tap()
  await expect(invite).toHaveCount(0)
  await button(page, "Nhật ký").tap()
  await expect(button(dialog, "Xem quà")).toBeVisible()
  await button(dialog, "Album").tap()
  await expect(dialog.getByRole("region", { name: "Quà của Mực" })).toContainText("Cá bông")
  expect((await saved(page))?.cat).toEqual(done?.cat)
  expect(requests.filter((a) => a.endsWith(".mp3"))).toEqual([])
})

test("Dấu son trên màn hình nhỏ, xoay máy, thoát giữa cú nhảy và giảm chuyển động", async ({
  page,
  start,
}) => {
  const g = stamped("red")
  g.motion = true
  await start(g)
  const trail = page.getByRole("region", { name: "Theo dấu chân Mực" })
  const invite = button(page, "Theo dấu chân Mực")
  await invite.tap()
  await expect(trail.locator(".print-spot")).toHaveCount(4)
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [740, 360],
    [390, 844],
    [1280, 720],
  ]) {
    await page.setViewportSize({ width, height })
    await expect
      .poll(() =>
        trail.evaluate((el) => {
          const buttons = Array.from(el.querySelectorAll("button"))
          return buttons.every((b) => {
            const box = (b.querySelector("span") ?? b).getBoundingClientRect()
            return (
              box.top >= 0 &&
              box.bottom <= innerHeight &&
              box.left >= 0 &&
              box.right <= innerWidth &&
              b.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))
            )
          })
        }),
      )
      .toBe(true)
  }
  await button(trail, "Tủ gỗ · Đỏ son").tap()
  await expect(trail).toHaveAttribute("aria-busy", "true")
  await button(trail, "Đóng").tap()
  await expect(invite).toBeVisible()
  await invite.tap()
  await expect(trail).toHaveAttribute("data-step", "1")
  await button(trail, "Kệ sách · Đỏ son").tap()
  await page.setViewportSize({ width: 320, height: 568 })
  await expect(trail).toHaveAttribute("aria-busy", "false")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await button(trail, "Cửa sổ · Đỏ son").tap()
  await expect(button(trail, "Gỡ nơ vàng")).toHaveCSS("animation-name", "none")
  await button(trail, "Mở quà").tap()
  await expect(trail.getByRole("status")).toContainText("Gối trái tim")
  await button(trail, "Về với bé").tap()
  await expect(page.locator(".pet")).toBeVisible()
  expect(await page.locator(".pet").evaluate((pet: HTMLElement) => pet.style.transform)).toBe("")
})

test("Kết quả không che loa, cài đặt hay đồ vật khi rời trò tìm quà", async ({ page, start }) => {
  await start(family(4))
  await expect(button(page, "Nhật ký")).toBeVisible()
  const main = await saved(page)
  await page.setViewportSize({ width: 1464, height: 702 })
  await page.goto("/?kiemtra=1")
  await button(page, /Theo dấu chân Mực/).tap()
  await button(page, "Đóng").tap()
  const result = button(page, "Kết quả")
  await expect(button(page, "Cài đặt")).toBeVisible()
  for (const [width, height] of [
    [1464, 702],
    [320, 568],
    [390, 844],
    [568, 320],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height })
    await expect
      .poll(() =>
        result.evaluate((el) => {
          const a = el.getBoundingClientRect()
          const others = Array.from(document.querySelectorAll(".home button,.tools .round,.hud"))
          return others
            .filter((other) => {
              const b = other.getBoundingClientRect()
              return (
                b.width &&
                b.height &&
                b.right + 6 > a.left &&
                a.right + 6 > b.left &&
                b.bottom + 6 > a.top &&
                a.bottom + 6 > b.top
              )
            })
            .map((other) => other.ariaLabel ?? other.className)
        }),
      )
      .toEqual([])
  }
  await page.setViewportSize({ width: 1464, height: 702 })
  await button(page, "Tắt âm thanh").tap()
  await expect(button(page, "Bật âm thanh")).toBeVisible()
  await button(page, "Cài đặt").tap()
  await button(page.getByRole("dialog"), "Đóng").tap()
  await button(page, "Theo dấu chân Mực").tap()
  for (const place of ["Giỏ ngủ", "Cửa sổ", "Kệ sách"]) await button(page, place + " · Xanh biển").tap()
  await button(page, "Mở quà").tap()
  await button(page, "Về với bé").tap()
  await button(page, "Bật âm thanh").tap()
  await result.tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page)).toEqual(main)
})

test("Thử tìm quà trên điện thoại dùng bản riêng, giữ nguyên phòng đang chơi", async ({
  page,
  start,
}) => {
  await start(family(5))
  await expect(button(page, "Cửa sổ")).toBeVisible()
  await expect(button(page, "Theo dấu chân Mực")).toHaveCount(0)
  const main = await saved(page)
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto("/?kiemtra=1")
  await button(page, /Theo dấu chân Mực/).tap()
  await button(page, "Đánh hơi").tap()
  const header = await page.locator(".trail-top").boundingBox()
  const result = await button(page, "Kết quả").boundingBox()
  expect(header!.x + header!.width).toBeLessThan(result!.x)
  await button(page, "Giỏ ngủ · Xanh biển").tap()
  await expect(page.locator(".trail-stage")).toHaveAttribute("data-step", "1")
  await button(page, "Kết quả").tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page)).toEqual(main)
})
