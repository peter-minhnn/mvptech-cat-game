import type { Locator, Page } from "@playwright/test"
import { jobs } from "../../src/game"
import { storageKey } from "../../src/save"
import { button, expect, family, saved, test } from "./game"

async function drag(page: Page, from: Locator, to: Locator, y = 0.5) {
  const a = (await from.boundingBox())!,
    b = (await to.boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height * y, { steps: 9 })
  await page.mouse.up()
}
function ready(job: number) {
  const g = family()
  g.shift = { job, seed: 0, score: 0, round: 0, started: false, remaining: 30000 }
  return { ...g, panels: ["work"] }
}

test("Ca 3D giữ đúng vùng đặt món và nét vẽ sau khi xoay màn hình", async ({ page, start }) => {
  const g = ready(0)
  g.motion = true
  await start(g)
  await page.evaluate(({ key, g }) => sessionStorage.setItem("3d:" + key, JSON.stringify(g)), {
    key: storageKey,
    g,
  })
  await page.goto("/?3d=1")
  const d = page.getByRole("dialog")
  await expect(d.locator(".work-scenery").first()).toHaveAttribute("width", "576")
  await button(d, "Bắt đầu").tap()
  const cup = button(d, "Cà phê")
  await expect(cup.locator("canvas")).toHaveAttribute("width", "112")
  await drag(page, cup, d.locator(".work-scene"), 0.2)
  await expect(d).toContainText("0/5 điểm")
  await page.setViewportSize({ width: 844, height: 390 })
  await drag(page, cup, d.locator(".work-scene"), 0.85)
  await expect(d).toContainText("1/5 điểm")
})

test("Kéo món, đặt hụt, dừng ca rồi quay lại đúng chuỗi", async ({ page, start }) => {
  const d = page.getByRole("dialog")
  await start(ready(0))
  await button(d, "Bắt đầu").tap()
  const field = d.locator(".work-scene")
  await drag(page, button(d, "Cà phê"), button(d, "Trà sữa"))
  await expect(d).toContainText("0/5 điểm")
  await drag(page, button(d, "Cà phê"), field, 0.2)
  await expect(d).toContainText("0/5 điểm")
  await drag(page, button(d, "Cà phê"), field, 0.85)
  await expect(d).toContainText("1/5 điểm")
  await button(d, "Tạm nghỉ").tap()
  const before = (await saved(page))!.shift!
  expect(before.streak).toBe(1)
  await page.reload()
  await expect(d).toContainText("Tạm nghỉ • 1/5 điểm")
  expect((await saved(page))?.shift).toEqual(before)
  await button(d, "Tiếp tục").tap()
  await button(d, "Cà phê").press("Enter")
  await expect(d).toContainText("0/5 điểm")
  expect((await saved(page))?.shift).toMatchObject({ best: 1, streak: 0 })
})

for (const job of [1, 2, 3, 4, 5]) {
  const [title, pay] = jobs[job]
  test(title + " · tương tác đủ năm lần và nhận lương", async ({ page, start }) => {
    const g = ready(job)
    await start(g)
    const d = page.getByRole("dialog")
    await expect(d).toHaveAccessibleName(title)
    await button(d, "Bắt đầu").tap()
    for (let i = 0; i < 5; i++) {
      await expect(d).toContainText(i + "/5 điểm")
      const target = (await saved(page))!.shift!.seed % 3
      if (job === 1) {
        const pick = button(d, ["Chơi cùng bé", "Để bé ngủ", "Cho ăn"][target])
        if (!i) await drag(page, pick, d.locator(".work-scene"))
        else await pick.tap()
      } else if (job === 2) {
        if (!i) await drag(page, button(d, "Chà cho bé"), button(d, "Chà bọt"))
        else await button(d, "Chà bọt").tap()
      } else if (job === 3) {
        await expect(d.locator(".ready-shot")).toBeVisible()
        await button(d, i % 2 ? "Chạm ống kính" : "Chụp ảnh").tap()
      } else if (job === 4) {
        const dry = button(d, /Đồng cá/)
        if (!i) await drag(page, d.locator(".scooter"), dry, 0.35)
        else await dry.tap()
      } else {
        const pen = button(d, [/Khay cát bẩn/, /Bát thức ăn trống/, /Chén nước cạn/][target])
        if (!i) await drag(page, button(d, /Chọn chuồng/), pen)
        else await pen.tap()
      }
      if (i === 1) await page.setViewportSize({ width: 568, height: 320 })
    }
    await expect(d).toContainText("Hoàn thành ca làm!")
    await button(d, "Nhận " + pay + " xu").tap()
    await expect(button(page, /Đi làm thêm · còn 2 ca/)).toBeVisible()
    const end = await saved(page)
    expect(end?.coins).toBe(g.coins + pay)
    expect(end?.cat?.items.ball).toBe(job === 5 ? 1 : 0)
    expect(end?.shift).toBeUndefined()
  })
}

test("Bảng việc và mẫu làm thêm trên điện thoại không dùng bản lưu chính", async ({ page, start }) => {
  await start(family())
  await expect(button(page, "Nhật ký")).toBeVisible()
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Làm thêm · Sáu công việc/).tap()
  const cards = page.locator(".job-poster button")
  await expect(cards).toHaveCount(6)
  const entry = await page.locator('script[type="module"][src]').first().getAttribute("src")
  expect(entry).toBeTruthy()
  const preloads = await page
    .locator('link[rel="modulepreload"]')
    .evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href))
  expect(preloads).not.toContain(new URL(entry!, page.url()).href)
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [390, 844],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    await expect(cards.last()).toBeInViewport({ ratio: 0.99 })
  }
  await cards.first().tap({ position: { x: 20, y: 20 } })
  await button(page, "Bắt đầu").tap()
  await button(page, "Tạm nghỉ").tap()
  await button(page, "Đóng").tap()
  await button(page, "Kết quả").tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page)).toEqual(main)
})
