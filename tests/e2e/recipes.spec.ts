import type { Page, Locator } from "@playwright/test"
import { hangGift, stringFlags, takeGroupPhoto } from "../../src/fairGame"
import { collectStall, deliver, flip, golden, mould, openStall, order, pour } from "../../src/stall"
import { button, expect, friends, saved, test } from "./game"

function kitchen() {
  const g = friends(3)
  stringFlags(g, [1, 3])
  hangGift(g, 1, false)
  hangGift(g, 3, true)
  takeGroupPhoto(g)
  openStall(g)
  const s = g.stall!
  for (let i = 0; i < 3; i++) {
    const { side, shape } = order(s)
    mould(s, shape)
    pour(s)
    flip(s, golden)
    deliver(s, side)
  }
  collectStall(g)
  return g
}
async function drop(page: Page, source: Locator, ontoPlate = true) {
  const a = (await source.boundingBox())!,
    b = (await page.locator(".recipe-scene").boundingBox())!
  const art = source.locator("canvas")
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width * (ontoPlate ? 0.5 : 0.1), b.y + b.height * 0.7, { steps: 8 })
  await expect(art).not.toHaveCSS("transform", "none")
  await page.mouse.up()
}

test("Sổ bánh • kéo hụt, chọn sai, tiếp tục sau khi tải lại và lật thẻ bằng phím", async ({
  page,
  start,
}) => {
  const g = kitchen()
  g.motion = true
  const chunks: string[] = []
  page.on("request", (r) => {
    if (/RecipeBook-.*\.js/.test(r.url())) chunks.push(r.url())
  })
  await start(g)
  await button(page, "Nhật ký").tap()
  const d = page.getByRole("dialog")
  await expect(button(d, "Sổ bánh")).toBeVisible()
  expect(chunks).toHaveLength(0)
  await button(d, "Sổ bánh").tap()
  await expect(d).toHaveAccessibleName("Sổ bánh của bé")
  expect(chunks).toHaveLength(1)
  await button(d, "Thẻ của Sữa").tap()
  await expect(d.getByRole("status")).toContainText("Chưa nhận thẻ")
  await expect(d.locator(".recipe-pick")).toHaveCount(0)
  await button(d, "Thẻ của Đậu").tap()
  await button(d, "Khuôn cá").tap()
  await expect(d.getByRole("status")).toContainText("Chưa khớp")
  const heart = button(d, "Khuôn tim")
  await drop(page, heart, false)
  await expect(d.getByRole("status")).toContainText("giữa hai bé")
  await drop(page, heart)
  const berry = button(d, "Thêm Dâu")
  await expect(berry).toBeEnabled()
  await page.reload()
  await expect(berry).toBeEnabled()
  await button(d, "Thêm Kem").tap()
  await expect(d.getByRole("status")).toContainText("theo màu")
  await drop(page, berry)
  await expect(d.getByRole("heading", { name: "Tim chỉ đỏ" })).toBeVisible()
  await button(d, "Lật thẻ").press("Enter")
  await expect(d.locator(".recipe-note")).toContainText("Ông vá")
  await button(d, "Thẻ tiếp").tap()
  await button(d, "Khuôn sao").press("Enter")
  await button(d, "Thêm Dâu").press("Enter")
  await page.reload()
  await expect(d.locator(".recipe-note")).toContainText("Sao chớp hồng")
  await expect(d.locator(".recipe-index")).toContainText("Đã làm 2/6")
  const after = (await saved(page))!
  expect(after.coins).toBe(g.coins)
  expect(after.shifts).toBe(g.shifts)
  expect(after.cat!.tasks).toEqual(g.cat!.tasks)
  await button(d, "Trở lại").tap()
  await expect(d).toHaveAccessibleName("Nhật ký của Bắp")
})
test("Chọn ảnh cũ ở quầy và giữ nguyên cặp khách đã chọn sau khi tải lại", async ({ page, start }) => {
  const g = kitchen()
  stringFlags(g, [1, 5])
  hangGift(g, 1, false)
  hangGift(g, 5, true)
  takeGroupPhoto(g)
  await start(g)
  await button(page, /Đi làm thêm/).tap()
  const guests = page.locator(".market-guests")
  await expect(guests).toContainText("Đậu và Tép · Có thẻ mới")
  await button(page, "Cặp sau").tap()
  await expect(guests).toHaveText("Đậu và Mít")
  await button(page, /Quầy bánh chợ đêm/).tap()
  await expect(page.locator(".stall")).toBeVisible()
  await page.reload()
  await expect(page.locator(".stall")).toBeVisible()
  expect((await saved(page))!.stall!.guests).toEqual([1, 3])
})
test("Thử Sổ bánh trên máy ngang và dọc, không ghi vào bản chính", async ({ page, start }) => {
  await start(kitchen())
  await expect(button(page, "Nhật ký")).toBeVisible()
  const before = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Sổ bánh của bé/).tap()
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await expect(button(page, "Kết quả")).toBeVisible()
    await expect(page.locator(".recipe-prompt")).toBeInViewport({ ratio: 1 })
    expect(
      await page.locator("dialog").evaluate((d) => d.scrollHeight - d.clientHeight),
    ).toBeLessThanOrEqual(1)
    const prompt = (await page.locator(".recipe-prompt").boundingBox())!
    expect(prompt.y + prompt.height).toBeLessThanOrEqual(
      (await page.locator("dialog footer").boundingBox())!.y + 1,
    )
  }
  await button(page, "Khuôn tim").tap()
  await button(page, "Thêm Dâu").tap()
  await button(page, "Kết quả").tap()
  await expect(page.locator(".check-lines")).toBeVisible()
  expect(await saved(page)).toEqual(before)
})
