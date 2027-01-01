import { storageKey } from "../../src/save"
import { button, expect, saved, test, withGift } from "./game"

test("Gọi dậy trong phòng 3D rồi ngủ tiếp vẫn giữ sao đã nhặt", async ({ page, start }) => {
  const g = withGift()
  g.cat!.asleep = true
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  const dialog = page.getByRole("dialog")
  await button(page, "Mơ cùng bé").tap()
  await expect(button(dialog, "Trên trời · Mây hồng").locator("canvas")).toHaveAttribute("width", "112")
  await button(dialog, "Trên trời · Mây hồng").tap()
  await button(dialog, "Đóng").tap()
  await page.setViewportSize({ width: 844, height: 390 })
  await button(page, "Gọi bé dậy").tap()
  await expect(button(page, "Cho ăn")).toBeEnabled()
  await page.reload()
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(button(page, "Cho ăn")).toBeEnabled()
  const copy = await page.evaluate((k) => JSON.parse(sessionStorage.getItem("3d:" + k)!), storageKey)
  expect(copy.day).toBe(g.day)
  expect(copy.coins).toBe(g.coins)
  expect(copy.cat.asleep).toBe(false)
  expect(copy.cat.tasks).toEqual(g.cat!.tasks)
  await button(page, "Đi ngủ").tap()
  await button(dialog, "Tắt đèn đi ngủ").tap()
  await button(page, "Mơ tiếp").tap()
  await expect(dialog).toHaveAttribute("data-step", "1")
  expect((await saved(page))?.cat?.dream).toBeUndefined()
})

test("Bé không có quà vẫn có thể thức dậy bằng bàn phím", async ({ page, start }) => {
  const g = withGift()
  delete g.cat!.postcard!.trail
  g.cat!.asleep = true
  await start(g)
  await page.locator(".pet").press("Enter")
  await expect(button(page, "Cho ăn")).toBeEnabled()
  expect((await saved(page))?.cat?.asleep).toBe(false)
})

test("Từ tắt đèn đến sáng hôm sau, chỉ tải giấc mơ khi mở, lưu và đọc lại đúng chuyện", async ({
  page,
  start,
}) => {
  const g = withGift()
  const files: string[] = []
  page.on("request", (r) => {
    if (/DreamRoom|\.mp3/.test(r.url())) files.push(r.url())
  })
  await start(g)
  const dialog = page.getByRole("dialog")
  await expect(button(page, "Mơ cùng bé")).toHaveCount(0)
  await button(page, "Đi ngủ").tap()
  await button(dialog, "Tắt đèn đi ngủ").tap()
  await expect(page.locator(".pet .sleep-toy canvas")).toBeVisible()
  const night = await saved(page)
  expect(night?.cat?.asleep).toBe(true)
  expect(files).toEqual([])
  await button(page, "Mơ cùng bé").tap()
  await expect(dialog).toHaveAccessibleName("Mơ cùng bé")
  expect(files.some((f) => f.includes("DreamRoom"))).toBe(true)
  await button(dialog, "Trên trời · Mây hồng").tap()
  await page.reload()
  await expect(dialog).toHaveAttribute("data-step", "1")
  await button(dialog, "Thả cá").press("Enter")
  await button(dialog, "Đóng").tap()
  await button(page, "Mơ tiếp").tap()
  await expect(dialog).toHaveAttribute("data-step", "2")
  await button(dialog, "Trên trời · Trăng khuyết").tap()
  await expect(dialog.locator(".dream-school")).toHaveCount(3)
  await button(dialog, "Ngủ ngon").tap()
  await button(page, "Xem giấc mơ").tap()
  await expect(dialog).toHaveAttribute("data-step", "3")
  expect((await saved(page))?.cat).toEqual({ ...night!.cat, dream: { night: 17, step: 3, first: 1 } })
  // Move the date of this isolated save back one day to exercise the real reload/sync path.
  await page.evaluate((key) => {
    const data = JSON.parse(localStorage.getItem(key)!)
    data.date--
    localStorage.setItem(key, JSON.stringify(data))
  }, storageKey)
  await page.reload()
  await expect(dialog).toHaveAccessibleName("Ngày 18 bên Bắp")
  await expect(dialog).toContainText("Vẫn còn mùi mưa")
  await button(dialog, "Mở cửa vào nhà").tap()
  await expect(dialog).toHaveAccessibleName("Ai trực bưu điện?")
  await button(dialog, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await expect(dialog.locator(".notes p").filter({ hasText: "Vẫn còn mùi mưa" })).toHaveCount(1)
  expect((await saved(page))?.cat?.dream).toBeUndefined()
  expect(files.filter((f) => f.includes(".mp3"))).toEqual([])
})

test("Gối trái tim, xoay máy, dùng bàn phím và giảm chuyển động", async ({ page, start }) => {
  const g = withGift("red")
  g.cat!.asleep = true
  g.motion = true
  await page.emulateMedia({ reducedMotion: "reduce" })
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Vào giấc mơ của Bắp").tap()
  await expect(dialog).toContainText("Chòm sao dấu chân")
  await button(dialog, "Chân Mực").press("Space")
  await page.keyboard.press("Escape")
  await button(page, "Đi ngủ").tap()
  await button(dialog, "Mơ tiếp").tap()
  await expect(dialog).toHaveAttribute("data-first", "1")
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [844, 390],
    [1024, 576],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await expect
      .poll(() =>
        dialog.evaluate((el) => {
          const r = el.getBoundingClientRect()
          return (
            el.scrollWidth === el.clientWidth &&
            el.scrollHeight === el.clientHeight &&
            Array.from(el.querySelectorAll("button:enabled")).every((b) => {
              const rect = b.getBoundingClientRect()
              return (
                rect.top >= r.top &&
                rect.bottom <= r.bottom &&
                rect.left >= 0 &&
                rect.right <= innerWidth &&
                b.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))
              )
            })
          )
        }),
      )
      .toBe(true)
  }
  await expect(dialog.locator(".mark-pink canvas")).toHaveCSS("animation-name", "none")
  await button(dialog, "Trên trời · Dấu chân hồng của bé").tap()
  await button(dialog, "Nối hai dấu").press("Enter")
  await expect(dialog).toContainText("Mực giữ một đầu sợi chỉ")
  await button(dialog, "Ngủ ngon").tap()
  expect((await saved(page))?.cat?.dream).toEqual({ first: 1, step: 3, night: 17 })
})

test("Hai cảnh thử điện thoại độc lập với phòng và bé chưa nhận quà", async ({ page, start }) => {
  const g = withGift()
  delete g.cat!.postcard!.trail
  g.cat!.asleep = true
  await start(g)
  await expect(button(page, "Bé đang ngủ")).toBeVisible()
  await expect(button(page, "Mơ cùng bé")).toHaveCount(0)
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  const dialog = page.getByRole("dialog")
  for (const [scene, ...actions] of [
    ["Cá bông", "Sao vàng", "Thả cá", "Chạm trăng"],
    ["Gối trái tim", "Chân bé", "Chân Mực", "Nối hai dấu"],
  ]) {
    await button(page, new RegExp("Mơ cùng bé · " + scene)).tap()
    for (const action of actions) await button(dialog, action).tap()
    await button(dialog, "Ngủ ngon").tap()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
    expect(await saved(page)).toEqual(main)
  }
})
