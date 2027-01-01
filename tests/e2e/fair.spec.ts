import type { Locator, Page } from "@playwright/test"
import { test, button, expect, expectPng, friends, saved } from "./game"

test("Hội 3D giữ dây cờ, quà, ảnh nhóm và quầy bánh ở đúng kích thước", async ({ page, start }) => {
  await start(friends())
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(d, "Vào hội").tap()
  await expect(d.locator(".fair-stage > canvas")).toHaveAttribute("width", "576")
  await button(d, "Kéo dây cờ").tap()
  await button(d, "Móc bên trái").tap()
  await button(d, "Móc bên phải").tap()
  await button(d, "Chụp ảnh").tap()
  await expect(d.locator(".fair-photo canvas")).toHaveAttribute("width", "1152")
  await expectPng(page, "Lưu ảnh nhóm", "meo-oi-ngay-hoi-3-1-3.png", 1216, 896)
  await button(d, "Về phòng").tap()
  await button(page, /làm thêm/i).tap()
  await button(d, /Quầy bánh chợ đêm/).tap()
  await expect(d.locator(".stall-stove")).toHaveAttribute("width", "248")
  await expect(d.locator(".stall-jug canvas")).toHaveAttribute("width", "96")
  await expect(
    button(d, /Khuôn /)
      .first()
      .locator("canvas"),
  ).toHaveAttribute("width", "144")
})

async function point(el: Locator, f = 0.5) {
  const r = (await el.boundingBox())!
  return { x: r.x + r.width * f, y: r.y + r.height / 2 }
}
async function drag(page: Page, start: Locator, target: Locator) {
  const a = await point(start),
    b = await point(target)
  await page.mouse.move(a.x, a.y)
  await page.mouse.down()
  await page.mouse.move(b.x, b.y, { steps: 8 })
  await expect(start.locator("canvas")).not.toHaveCSS("transform", "none")
  await page.mouse.up()
}

test("Kéo cờ và quà, khôi phục cách bày, gọi bé giơ chân, tải ảnh nhóm và xem lại", async ({
  page,
  start,
}) => {
  const g = friends()
  const chunks: string[] = []
  page.on("request", (r) => {
    if (/\/Fair(Photo)?-.*\.js/.test(r.url())) chunks.push(r.url())
  })
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  expect(chunks).toHaveLength(0)
  await button(d, "Vào hội").tap()
  await expect(d).toHaveAccessibleName("Ngày hội khu phố")
  const cord = button(d, "Kéo dây cờ")
  const a = await point(cord, 0.08),
    mid = await point(cord),
    b = await point(cord, 0.91)
  for (const complete of [false, true]) {
    await page.mouse.move(a.x, a.y)
    await page.mouse.down()
    await page.mouse.move(mid.x, mid.y, { steps: 6 })
    // WebKit rounds the pointer and the rendered handle to device pixels separately.
    expect(Math.abs((await point(cord.locator("span"))).x - mid.x)).toBeLessThan(2)
    expect((await saved(page))!.cat!.regulars!.fair).toBeUndefined()
    if (complete) await page.mouse.move(b.x, b.y, { steps: 6 })
    await page.mouse.up()
    if (!complete) await expect(cord).toBeEnabled()
  }
  await expect(d.getByRole("status")).toContainText("sao gỗ")
  const right = button(d, "Móc bên phải"),
    left = button(d, "Móc bên trái")
  await drag(page, button(d, "Treo quà của Đậu"), right)
  await expect(right).toBeDisabled()
  await expect(d.getByRole("status")).toContainText("hoa vải")
  await page.reload()
  await expect(right).toBeDisabled()
  const flower = button(d, "Treo quà của Mít")
  await drag(page, flower, right)
  await expect(d.getByRole("status")).toContainText("Chỗ này có quà rồi")
  await button(d, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Bày tiếp").tap()
  await left.press("Space")
  await button(d, "Đổi bên").tap()
  await page.reload()
  await button(d, "Gọi Bắp").tap()
  await expect(d.getByRole("status")).toContainText("Bắp sẽ giơ chân chào")
  await button(d, "Chụp ảnh").tap()
  await expect(d.locator(".fair-photo")).toContainText("Đậu, Bắp và Mít")
  await expectPng(page, "Lưu ảnh nhóm", "meo-oi-ngay-hoi-3-1-3.png", 1216, 896)
  await button(d, "Về phòng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Album").tap()
  await expect(d.locator(".fair-photo")).toContainText("Đậu, Bắp và Mít")
  const record = await saved(page)
  expect(record!.cat!.regulars!.groups).toEqual([{ day: 3, coat: "calico", guests: [1, 3], wave: -1 }])
  expect(record!.cat!.regulars!.visits).toEqual(g.cat!.regulars!.visits)
  expect(record!.coins).toBe(g.coins)
})

test("Đổi nhóm, dùng phím, chụp thêm ảnh và lật Album khi giảm chuyển động", async ({ page, start }) => {
  const g = friends(3)
  g.motion = true
  await page.emulateMedia({ reducedMotion: "reduce" })
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(d, "Vào hội").tap()
  await button(d, "Đổi bạn").tap()
  await expect(d).toContainText("Đậu và Tép")
  for (const i of [0, 1]) {
    if (i) await button(d, "Mời nhóm khác").tap()
    await button(d, "Giăng cờ").press("Enter")
    await button(d, /Treo quà của/).press("Enter")
    await button(d, /Treo quà của/).press("Space")
    expect(await d.locator(".fair").evaluate((e) => e.getAnimations({ subtree: true }).length)).toBe(0)
    await button(d, "Chụp ảnh").press("Enter")
  }
  await button(d, "Về phòng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Album").tap()
  const photo = d.locator(".fair-photo")
  await expect(photo).toContainText("Đậu, Bắp và Mít")
  await button(photo, "Ảnh nhóm sau").tap()
  await expect(photo).toContainText("Đậu, Bắp và Tép")
  await button(photo, "Ảnh nhóm trước").tap()
  await expect(photo).toContainText("Đậu, Bắp và Mít")
})

test("Cảnh đo ngày hội xoay ngang được, không ghi vào bản chính", async ({ page, start }) => {
  await start(friends(1))
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await expect(d).toContainText("Ghé thêm một nhà")
  await expect(button(d, "Vào hội")).toHaveCount(0)
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Ngày hội khu phố/).tap()
  await page.setViewportSize({ width: 320, height: 568 })
  await button(d, "Kéo dây cờ").tap()
  await button(d, "Móc bên trái").tap()
  await page.setViewportSize({ width: 568, height: 320 })
  await button(d, "Móc bên phải").tap()
  await expect(button(d, "Chụp ảnh")).toBeInViewport({ ratio: 0.99 })
  const first = button(d, "Gọi Đậu")
  const other = button(d, "Gọi Mít")
  const positions = await Promise.all([point(first), point(other)])
  await button(d, "Đổi bên").tap()
  const walking = d.locator(".fair-cat .walking")
  await expect(walking).toHaveCount(2)
  await expect(walking).toHaveCount(0)
  expect((await point(first)).x).toBeCloseTo(positions[1].x, 0)
  expect((await point(other)).x).toBeCloseTo(positions[0].x, 0)
  await button(d, "Chụp ảnh").tap()
  await expect(button(d, "Lưu ảnh nhóm")).toBeInViewport({ ratio: 0.99 })
  await button(d, "Kết quả").tap()
  await expect(page.locator(".check-lines")).toContainText("3 bước")
  await expect(page.locator(".check-lines")).not.toContainText("Chưa đo")
  expect(await saved(page)).toEqual(main)
})
