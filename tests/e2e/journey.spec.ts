import type { Page } from "@playwright/test"
import { advance, care } from "../../src/game"
import { plantSeed, water } from "../../src/gardenGame"
import { button, expect, family, saved, test, withGift } from "./game"

const title = "Hành trình của bé"
async function openMap(page: Page) {
  await button(page, "Nhật ký").tap()
  await button(page, title).tap()
  await expect(page.getByRole("dialog")).toHaveAccessibleName(title)
}

test("Gặp Sỏi, tải lại giữa truyện và xem lại kết thúc đã chọn", async ({ page, start }) => {
  await start(family(1))
  await button(page, "Nhật ký").tap()
  const d = page.getByRole("dialog")
  await button(d, "Hé cửa").tap()
  await expect(d).toHaveAccessibleName("Chiếc chuông cuối hẻm")
  await button(d, "Ngó lên mái hiên").press("Enter")
  await expect.poll(async () => (await saved(page))?.cat?.house?.bellTrail?.path).toBe("0")
  await page.reload()
  await button(d, "Hứng bằng khăn").tap()
  await button(d, "Buộc nơ tiễn bạn").tap()
  await expect(d).toContainText("chuông buộc nơ")
  await button(d, "Xem lại").tap()
  for (let i = 0; i < 3; i++) await button(d, "Tiếp theo").tap()
  await button(d, "Nhật ký").tap()
  await expect(button(d, "Gặp Sỏi")).toBeVisible()
  const cat = (await saved(page))?.cat
  expect(cat?.house?.bellTrail?.path).toBe("001")
  expect(cat?.log.filter((entry) => entry.text.includes("chuông buộc nơ"))).toHaveLength(1)
})

test("Nhật ký dài, xem mốc khóa và mở lại đúng dấu chân trong game chính", async ({ page, start }) => {
  const g = withGift()
  g.cat!.postcard!.trail = { step: 1 }
  g.cat!.log = Array.from({ length: 1000 }, (_, i) => ({ day: 17, text: "Kỷ niệm " + i }))
  const files: string[] = []
  page.on("request", (r) => {
    if (/Journey-|\.mp3/.test(r.url())) files.push(r.url())
  })
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await expect(d.locator(".notes p")).toHaveCount(30)
  await button(d, "Đọc thêm").tap()
  await expect(d.locator(".notes p")).toHaveCount(60)
  await button(d, "Xem tất cả").tap()
  await expect(d.locator(".notes p").last()).toContainText("Kỷ niệm 999")
  expect(files).toEqual([])
  await button(d, title).press("Enter")
  await expect(d).toContainText("2/6 mốc")
  await expect(d).toContainText("1/3 dấu chân")
  await button(d, /6\. Chụp ảnh/).tap()
  await expect(d).toContainText("Tưới cây hai ngày")
  await button(d, "Hôm nay").tap()
  await expect(d).toContainText("xanh biển")
  await page.reload()
  await expect(d).toHaveAccessibleName(title)
  await expect(d.locator('[aria-current="step"]')).toHaveText("Tìm quà")
  await button(d, /3\. Tìm quà/).tap()
  await expect(page.locator(".trail-stage")).toHaveAttribute("data-step", "1")
  await expect(button(page, "Kết quả")).toHaveCount(0)
  expect((await saved(page))?.cat?.log).toHaveLength(1000)
  expect(files.some((f) => f.endsWith(".mp3"))).toBe(false)
})

test("Lối tắt đến đúng hoạt động trước và sau khi tắt đèn", async ({ page, start }) => {
  await start(withGift())
  const d = page.getByRole("dialog")
  await openMap(page)
  await button(d, /1\. Gặp bạn/).tap()
  await expect(d).toHaveAccessibleName("Bạn bên cửa sổ")
  await button(d, "Trở lại").tap()
  await button(d, /2\. Bưu thiếp/).tap()
  await expect(d).toHaveAccessibleName("Bưu thiếp từ khu phố")
  await page.keyboard.press("Escape")
  await button(d, "Đi ngủ").tap()
  await button(d, "Tắt đèn đi ngủ").tap()
  await openMap(page)
  await button(d, "Mơ cùng bé").tap()
  await button(d, "Trên trời · Mây hồng").tap()
  await button(d, "Đóng").tap()
  await openMap(page)
  await button(d, "Mơ tiếp").press("Enter")
  await expect(d).toHaveAttribute("data-step", "1")
})

test("Từ bản đồ ghé vườn, chụp ảnh, mở Album rồi gieo hạt còn lại", async ({ page, start }) => {
  const g = withGift()
  for (const first of [0, 1] as const) {
    const c = g.cat!
    c.asleep = true
    c.dream = { night: g.day, step: 3, first }
    advance(g, 1)
    c.greeted = c.eventDone = g.day
    for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
    if (!first) plantSeed(g, "sun", "peach")
    for (const drop of [1, 2, 4] as const) water(g, "sun", first ? "bud" : "soil", drop)
  }
  await start(g)
  const d = page.getByRole("dialog")
  await openMap(page)
  await expect(d).toContainText("5/6 mốc")
  await button(d, "Làm quen").tap()
  await button(d, "Bướm Mơ").tap()
  await button(d, "Mời đậu trên đầu bé").tap()
  await button(d, "Chụp ảnh").tap()
  await button(d, "Về với bé").tap()
  await openMap(page)
  await expect(d).toContainText("6/6 mốc")
  await button(d, /6\. Chụp ảnh/).tap()
  await expect(d.getByRole("img", { name: "Bướm Mơ đậu trên đầu Bắp" })).toBeVisible()
  await page.keyboard.press("Escape")
  await button(d, "Gieo hạt").tap()
  await expect(d).toHaveAccessibleName("Vườn sao bên cửa sổ")
  await page.reload()
  await expect(button(d, "Mây hồng")).toHaveAttribute("aria-pressed", "true")
  expect((await saved(page))?.cat?.garden?.shown).toBe("sun")
  await button(d, "Gieo hạt").tap()
  expect((await saved(page))?.cat?.garden?.shown).toBe("cloud")
})

test("Chờ tải bản đồ vẫn có thể đóng Nhật ký", async ({ page, start }) => {
  let resume!: () => void
  const gate = new Promise<void>((resolve) => {
    resume = resolve
  })
  await page.route(/\/Journey-.*\.js$/, async (route) => {
    await gate
    await route.continue()
  })
  await start(family())
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  try {
    await button(d, title).tap()
    await expect(button(d, "Đang mở…")).toBeDisabled()
    await button(d, "Đóng").tap()
  } finally {
    resume()
  }
  await openMap(page)
  await expect(d).toContainText("Ngày 7")
  await button(d, "Trở lại").tap()
  await expect(d).toHaveAccessibleName("Nhật ký của Bắp")
  expect((await saved(page))?.panels).toEqual(["book"])
})

test("Cảnh thử riêng, chạm được cả sáu mốc và nút cuối khi xoay máy", async ({ page, start }) => {
  await start(family())
  await expect(button(page, "Nhật ký")).toBeVisible()
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Hành trình của bé/).tap()
  const d = page.getByRole("dialog")
  await expect(d).toHaveAccessibleName(title)
  await page.evaluate(() => document.fonts.ready)
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [844, 390],
    [1464, 702],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await expect
      .poll(() =>
        d.evaluate((el) => {
          const buttons = Array.from(el.querySelectorAll(".journey-stop,footer button"))
          return buttons.filter((b) => {
            const r = b.getBoundingClientRect()
            return (
              r.height >= 44 &&
              r.width >= 44 &&
              b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
            )
          }).length
        }),
      )
      .toBe(8)
  }
  await button(d, "Tìm tiếp").tap()
  await expect(page.locator(".trail-stage")).toHaveAttribute("data-step", "1")
  await button(page, "Đóng").tap()
  await button(page, "Kết quả").tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page)).toEqual(main)
})
