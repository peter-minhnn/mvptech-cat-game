import type { Page } from "@playwright/test"
import { button, expect, family, saved, test } from "./game"

// Browsers can deliver both events on a single trip to the background.
async function roundTrip(page: Page) {
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true })
    document.dispatchEvent(new Event("visibilitychange"))
    window.dispatchEvent(new Event("pagehide"))
    window.dispatchEvent(new Event("pageshow"))
    Reflect.deleteProperty(document, "hidden")
    document.dispatchEvent(new Event("visibilitychange"))
    window.dispatchEvent(new Event("pageshow"))
  })
}

test("Trở về cảnh mưa chỉ bật lại một lượt âm thanh, tắt loa vẫn im lặng", async ({ page, start }) => {
  // Keep native playback. Observe starts instead of treating a downloaded MP3 as audible.
  await page.addInitScript(() => {
    const buffers = AudioBufferSourceNode.prototype
    const startSource = buffers.start
    buffers.start = function (...args: Parameters<typeof startSource>) {
      startSource.apply(this, args)
      performance.mark(this.loop ? "rain" : "meow")
    }
    const tones = OscillatorNode.prototype
    const startTone = tones.start
    tones.start = function (...args: Parameters<typeof startTone>) {
      startTone.apply(this, args)
      performance.mark("bell")
    }
  })
  const count = (name: string) =>
    page.evaluate((k) => performance.getEntriesByName(k, "mark").length, name)
  await start()
  await page.goto("/?kiemtra=1")
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex")
  await button(page, /Mưa và tiếng mèo/).tap()
  await button(page, "Nghe bé mèo kêu").tap()
  await expect.poll(() => count("rain")).toBe(1)
  const before = await count("meow")
  await roundTrip(page)
  await expect.poll(() => count("rain")).toBe(2)
  await expect.poll(() => count("meow")).toBe(before + 1)
  await button(page, "Tắt âm thanh").tap()
  await roundTrip(page)
  await expect(button(page, "Bật âm thanh")).toBeVisible()
  expect(await count("meow")).toBe(before + 1)
  expect(await count("rain")).toBe(2)
  await button(page, "Kết quả").tap()
  await expect(page.locator(".check-lines dd").last()).toHaveText("2")
  await button(page, "Nghe rõ").tap()
  await expect(button(page, "Nghe rõ")).toHaveAttribute("aria-pressed", "true")
  // Clipboard access can be unavailable when testing over HTTP on the local network.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true })
  })
  await button(page, "Sao chép").tap()
  await expect(page.getByRole("textbox")).toHaveValue(/Lần quay lại • 2\nLoa • Nghe rõ/)
  await button(page, "Đổi cảnh").tap()
  await button(page, /Tiếng chuông/).tap()
  const bell = button(page, "Rung chuông")
  await bell.tap()
  await expect.poll(() => count("bell")).toBe(2)
  await roundTrip(page)
  await bell.tap()
  await expect.poll(() => count("bell")).toBe(4)
  await button(page.getByRole("dialog"), "Đóng").tap()
  await button(page, "Kết quả").tap()
  await expect(page.locator(".check-lines dd").last()).toHaveText("1")
})

test("Đo ảnh và cần câu trên bản mẫu, bảo toàn cả hai bản lưu", async ({ page, start }) => {
  await start(family(1))
  await button(page, "Cài đặt").tap()
  const trial = page.getByRole("switch", { name: "Chơi thử nhiều ngày" })
  await trial.tap()
  await expect(trial).toBeChecked()
  const main = await saved(page)
  const copy = await saved(page, true)
  expect(copy?.quick).toBe(true)
  await page.goto("/?kiemtra=1")
  await page.setViewportSize({ width: 320, height: 568 })
  const paper = page.locator(".phone-check")
  await expect(paper).toBeVisible()
  expect(await paper.evaluate((e) => e.scrollWidth)).toBe(320)
  await button(page, /Dạy bé đập tay/).tap()
  await button(page, "Đưa tay").tap()
  await expect(button(page, /Bí mật ngày mưa/)).toBeVisible()
  await button(page.getByRole("dialog"), "Đóng").tap()
  await button(page, "Kết quả").tap()
  await button(page, "Đổi cảnh").tap()
  await button(page, /Ảnh từ nhà mới/).tap()
  const dialog = page.getByRole("dialog")
  await button(dialog, "Ảnh mới nhất").tap()
  await expect(button(dialog, "Lật ảnh xem kỷ vật")).toBeVisible()
  await button(dialog, "Đóng").tap()
  await button(page, "Kết quả").tap()
  const first = page.locator(".check-lines dd").first()
  await expect(first).toHaveText(/\d+ ms/)
  expect(await paper.evaluate((e) => e.scrollWidth)).toBe(320)
  await button(page, "Đổi cảnh").tap()
  await page.setViewportSize({ width: 390, height: 844 })
  await button(page, /Cần câu mèo/).tap()
  await button(page, "Bắt đầu").tap()
  await button(page, /^Cần câu mèo\./).tap({ position: { x: 293, y: 391 } })
  await expect(page.getByText("1 điểm", { exact: true })).toBeVisible()
  await roundTrip(page)
  await expect(button(page, "Tiếp tục")).toBeVisible()
  await button(page, "Kết quả").tap()
  await expect(first).toHaveText(/\d+ ms/)
  await expect(page.locator(".check-lines dd").last()).toHaveText("1")
  await button(page, "Đổi cảnh").tap()
  expect(await saved(page)).toEqual(main)
  expect(await saved(page, true)).toEqual(copy)
  await page.getByRole("link", { name: "Về game" }).tap()
  await expect(trial).toBeChecked()
})

test("Máy chặn bộ nhớ phiên thì dừng mở cảnh, không ghi đè bản chính", async ({ page, start }) => {
  await start(family(1))
  await expect(button(page, "Cài đặt")).toBeVisible()
  const main = await saved(page)
  await page.addInitScript(() => {
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError")
      },
    })
  })
  await page.goto("/?kiemtra=1")
  await button(page, /Tiếng chuông/).tap()
  await expect(page.getByRole("alert")).toContainText("chặn bộ nhớ")
  expect(await saved(page)).toEqual(main)
})
