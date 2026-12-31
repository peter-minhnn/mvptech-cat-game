import { orderNames } from "../../src/regulars"
import { button, expect, family, saved, test } from "./game"

test("Từ ca cứu hộ đến quán cà phê, Tép giữ lời hẹn và viết thêm vào thư", async ({ page, start }) => {
  const g = family()
  const d = page.getByRole("dialog")
  const assets: string[] = []
  page.on("request", (r) => {
    if (/RegularsPanel-|JobCharm-|\.mp3/.test(r.url())) assets.push(r.url())
  })
  await start(g)
  await button(page, /Đi làm thêm/).tap()
  await button(d, "25 xu").tap()
  await button(d, "Bắt đầu").tap()
  for (let i = 0; i < 5; i++) {
    await expect(d).toContainText(i + "/5 điểm")
    const need = (await saved(page))!.shift!.seed % 3
    await button(d, [/Khay cát bẩn/, /Bát thức ăn trống/, /Chén nước cạn/][need]).tap()
  }
  await expect(d).toContainText("Dấu 1/6 · Tép gửi thư")
  expect((await saved(page))!.cat!.regulars).toBeUndefined()
  await button(d, "Nhận 25 xu").tap()
  await expect(page.locator(".new-letter")).toBeVisible()
  await button(page, "Nhật ký").tap()
  await expect(d).toContainText("1 thư mới")
  expect(assets).toEqual([])
  await button(d, "Mở sổ").tap()
  await expect(d).toHaveAccessibleName("Khách quen của bé")
  await button(d, "Thư của Tép").tap()
  await expect(d.locator(".regular-letter")).toContainText("Tớ có nhà rồi!")
  await expect(d.locator(".regular-letter")).toContainText("Bánh kem")
  await button(d, "Trưng trong phòng").tap()
  await button(d, "Về phòng").tap()
  await expect(page.locator('.job-display[data-job="5"] canvas')).toBeVisible()
  await expect(page.locator(".new-letter")).toHaveCount(0)
  await page.reload()
  await expect(page.locator('.job-display[data-job="5"] canvas')).toBeVisible()
  await button(page, /Đi làm thêm/).tap()
  await button(d.locator(".job-poster").filter({ hasText: "Quán cà phê mèo" }), "40 xu").tap()
  await button(d, "Bắt đầu").tap()
  await expect(d).toContainText("Tép gọi bánh kem")
  await button(d, "Trà sữa").tap()
  await expect(d).toContainText("Tép vẫn chờ món cũ")
  await button(d, "Tạm nghỉ").tap()
  await page.reload()
  await button(d, "Tiếp tục").tap()
  await expect(d).toContainText("Tép gọi bánh kem")
  await button(d, "Bánh kem").tap()
  for (let i = 1; i < 5; i++) {
    await expect(d).toContainText(i + "/5 điểm")
    const item = (await saved(page))!.shift!.seed % 3
    await button(d, orderNames[item]).tap()
  }
  await button(d, "Nhận 40 xu").tap()
  await button(page, "Nhật ký").tap()
  await expect(d).toContainText("2 thư mới")
  await button(d, "Mở sổ").tap()
  await button(d, "Thư của Tép").tap()
  await expect(d.locator(".regular-letter")).toContainText("Chiếc vòng mới")
  await expect(button(d, "Cất kỷ vật")).toBeVisible()
  await button(d, "Trở lại").tap()
  await expect(d).toHaveAccessibleName("Nhật ký của Bắp")
  expect(await saved(page)).toMatchObject({
    shifts: 2,
    coins: g.coins + 65,
    cat: {
      items: { ball: 1 },
      regulars: {
        display: 5,
        visits: [
          { job: 5, day: 1, read: true, reunion: 1 },
          { job: 0, day: 1 },
        ],
      },
    },
  })
  expect(assets.some((x) => x.endsWith(".mp3"))).toBe(false)
})

test("Sổ trống, bản cũ, trưng dấu số 0 và cất đồ khi hết ca", async ({ page, start }) => {
  const g = family()
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(d, "Mở sổ").tap()
  await expect(d).toContainText("0/6 dấu")
  await button(d, "Giao pate").tap()
  await expect(d).toContainText("Cốm")
  await expect(button(d, "Trưng trong phòng")).toHaveCount(0)
  g.shifts = g.limit
  g.cat!.log.unshift({ text: "Quán cà phê mèo • +40 xu.", day: 1 })
  const legacy = { ...g, panels: ["book", "regulars"] }
  await start(legacy)
  await expect(d).toContainText("1/6 dấu")
  await expect(button(d, "Đi làm thêm")).toHaveCount(0)
  await button(d, "Thư của Sữa").press("Enter")
  await button(d, "Trưng trong phòng").tap()
  await page.reload()
  await button(d, "Cất kỷ vật").tap()
  await button(d, "Về phòng").tap()
  await expect(page.locator(".job-display")).toHaveCount(0)
  expect((await saved(page))!.cat!.regulars).toEqual({ visits: [{ job: 0, day: 1, read: true }] })
  expect((await saved(page))!.coins).toBe(g.coins)
})

test("Cả hai cảnh khách quen trên điện thoại dùng bản lưu riêng", async ({ page, start }) => {
  await start(family())
  await expect(button(page, "Nhật ký")).toBeVisible()
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Khách quen của bé/).tap()
  await page.setViewportSize({ width: 320, height: 568 })
  await button(page, "Thư của Tép").tap()
  await expect(button(page, "Trưng trong phòng")).toBeInViewport({ ratio: 0.99 })
  await page.setViewportSize({ width: 568, height: 320 })
  await button(page, "Thư của Mít").tap()
  await button(page, "Trưng trong phòng").tap()
  await button(page, "Về phòng").tap()
  await expect(page.locator('.job-display[data-job="3"]')).toBeVisible()
  await button(page, "Kết quả").tap()
  await button(page, "Đổi cảnh").tap()
  await button(page, /Tép ghé quán/).tap()
  await button(page, "Bắt đầu").tap()
  await expect(page.getByRole("dialog")).toContainText("Tép gọi bánh kem")
  expect(await saved(page)).toEqual(main)
})
