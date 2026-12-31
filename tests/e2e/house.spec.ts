import { button, expect, family, saved, test } from "./game"
import type { Locator, Page } from "@playwright/test"

async function middle(el: Locator) {
  const a = (await el.boundingBox())!
  return { x: a.x + a.width / 2, y: a.y + a.height / 2 }
}
async function pull(p: Page, mode = "ok") {
  const tool = p.locator(".hold-this")
  await expect(tool).toBeVisible()
  const a = await middle(tool),
    b = await middle(p.locator(".place-here"))
  await p.mouse.move(a.x, a.y)
  await p.mouse.down()
  await p.mouse.move(b.x, b.y, { steps: 7 })
  await expect(p.locator(".place-here")).toHaveAttribute("data-over", "")
  await expect(tool.locator("canvas")).not.toHaveCSS("transform", "none")
  if (mode === "miss") await p.mouse.move(a.x, a.y, { steps: 6 })
  if (mode === "escape") await p.keyboard.press("Escape")
  if (mode === "rotate") {
    await p.setViewportSize({ width: 568, height: 320 })
    await expect(tool).not.toHaveAttribute("data-held", "")
  }
  await p.mouse.up()
}
test("Vuốt đổi phòng, nấu bữa, rót nước và về đúng nhà sau khi tải lại", async ({ page, start }) => {
  const g = family()
  await start(g)
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  await expect(d).toHaveAccessibleName("Phòng khách")
  const a = await middle(d.locator(".house-scene"))
  await page.mouse.move(a.x, a.y)
  await page.mouse.down()
  await page.mouse.move(a.x - 128, a.y, { steps: 6 })
  await page.mouse.up()
  await expect(d).toHaveAccessibleName("Nhà bếp")
  await button(d, "Thịt gà").tap()
  await pull(page)
  await expect(button(d, "Dọn bữa")).toBeVisible()
  await page.reload()
  await button(d, "Dọn bữa").press("Enter")
  await expect(d).toContainText("tô nước xanh")
  await button(d, "Giờ ăn").tap()
  await button(d, "Thay nước").tap()
  expect(await saved(page)).toMatchObject({ coins: g.coins - 20, cat: { tasks: ["food", "water"] } })
})
test("Cuộn giấy xoay, thả ngược, hủy, xoay ngang và lấy lại sau khi đóng trang", async ({
  page,
  start,
}) => {
  const g = family()
  g.motion = true
  g.mute = false
  g.cat!.house = { prank: 2, page: "prank" }
  await page.setViewportSize({ width: 320, height: 568 })
  await start(g)
  await button(page, "Nhà của bé").tap()
  await expect(button(page, "Cuộn giấy lại")).toBeVisible()
  await page.getByRole("dialog").evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  for (const mode of ["miss", "escape", "rotate"]) {
    await pull(page, mode)
    expect((await saved(page))?.cat?.house?.antics).toBeUndefined()
    await expect(button(page, "Cuộn giấy lại")).toBeVisible()
  }
  await pull(page)
  await expect(page.getByRole("dialog")).toContainText("mép giấy")
  await page.reload()
  await expect(button(page, "Trò khác")).toBeVisible()
  await expect(button(page, "Cuộn giấy lại")).toHaveCount(0)
  expect((await saved(page))?.cat?.house?.antics).toBe(4)
})
test("Đón hai bạn, đủ năm việc, đeo nơ riêng cho bạn và trở về phòng", async ({ page, start }) => {
  const g = family()
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhà của bé").tap()
  await button(d, "Bạn cùng nhà").tap()
  await button(d, "Nếp").tap()
  await button(d, "Đón Nếp").tap()
  for (let i = 0; i < 5; i++) await d.locator(".hold-this").tap()
  await expect(d).toContainText("Đã đủ năm việc")
  await button(d, "Tủ đồ").tap()
  await button(d, "Nơ anh đào").tap()
  await button(d, "Bạn cùng nhà").tap()
  await button(d, "Đón thêm").tap()
  await button(d, "Mơ").tap()
  await button(d, "Đón Mơ").tap()
  await button(d, "Đóng").tap()
  await page.reload()
  await expect(button(page, "Chăm Mơ")).toBeVisible()
  await expect(button(page, "Chăm Nếp")).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  await button(page, "Chăm Nếp").tap()
  await expect(d).toContainText("Đã đủ năm việc")
  expect((await saved(page))!.cat!.house!.friends).toEqual([
    { id: 0, days: 1, needs: 31, look: "bow" },
    { id: 2, days: 0, needs: 0 },
  ])
})
test("Căn cứ qua hai bước dựng lều, ảnh hai bé tải được sau ngày tân gia", async ({ page, start }) => {
  const g = family(2)
  g.cat!.house = { page: "tent", camp: { days: [1], step: 0, choices: [0] } }
  await start(g)
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  await button(d, "Dựng mái").tap()
  await page.reload()
  await button(d, "Đặt gối").tap()
  await expect(d).toContainText("Ngày 3")
  const next = family(5)
  next.cat!.house = { page: "tent", camp: { days: [1, 2, 3, 4], step: 0, choices: [0, 0, 0, 0] } }
  await page.evaluate((s) => localStorage.setItem("meo-oi-v1", JSON.stringify(s)), {
    ...next,
    panels: ["house"],
  })
  await page.reload()
  await button(d, "Buộc nơ").tap()
  const download = page.waitForEvent("download")
  await button(d, "Lưu ảnh").tap()
  const png = await download
  expect(png.suggestedFilename()).toContain("can-cu")
  const parts = []
  for await (const chunk of await png.createReadStream()) parts.push(chunk)
  const image = "data:image/png;base64," + Buffer.concat(parts).toString("base64")
  const info = await page.evaluate(async (src) => {
    const img = new Image()
    img.src = src
    await img.decode()
    const canvas = document.createElement("canvas")
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext("2d")!
    ctx.drawImage(img, 0, 0)
    const { data } = ctx.getImageData(0, 0, img.width, img.height)
    for (let i = 3; i < data.length; i += 4) if (!data[i]) return "Có lỗ trong nền ảnh"
    return [img.width, img.height]
  }, image)
  expect(info).toEqual([1440, 1008])
  await page.reload()
  await expect(button(d, "Lưu ảnh")).toBeVisible()
  expect((await saved(page))!.cat!.house!.camp!.choices[4]).toBe(1)
  await button(d, "Đóng").tap()
  await page.setViewportSize({ width: 360, height: 640 })
  await button(page, "Lều của hai đứa").tap()
  await expect(d).toHaveAccessibleName("Căn cứ bí mật")
})
test("Dã ngoại, hội mùa và hai phụ kiện mở bằng kỷ vật", async ({ page, start }) => {
  await start(family())
  const d = page.getByRole("dialog")
  await button(page, "Nhà của bé").tap()
  await button(d, "Phòng trước").tap()
  await button(d, "Dã ngoại").tap()
  await button(d, "Đồi cỏ").tap()
  await pull(page)
  await page.reload()
  await button(d, "Thả diều").press("Enter")
  await button(d, "Gửi chuông").tap()
  await button(d, "Về phòng").tap()
  await button(d, "Dự hội").tap()
  await button(d, "Ươm mai").tap()
  await button(d, "Cài hoa").tap()
  await button(d, "Về phòng").tap()
  await button(d, "Phòng sau").tap()
  await button(d, "Tủ đồ").tap()
  await expect(button(d, "Chồi non")).toBeEnabled()
  await button(d, "Sao băng").tap()
  await page.reload()
  await expect(button(d, "Sao băng")).toHaveAttribute("aria-pressed", "true")
  expect((await saved(page))!.cat!.house).toMatchObject({ look: "star", marks: 4, festivals: 1 })
})
test("Năm cảnh thử dùng bản riêng và Kết quả luôn bấm được", async ({ page, start }) => {
  await start(family(3))
  await button(page, "Nhà của bé").tap()
  await expect(page.locator(".dayhouse")).toBeVisible()
  const before = await saved(page)
  await page.goto("/?kiemtra=1")
  for (const name of [
    /Cuộn giấy trốn chạy/,
    /Căn cứ bí mật/,
    /Bạn cùng nhà/,
    /Dã ngoại trên đồi/,
    /Đêm tuyết đầu mùa/,
  ]) {
    await button(page, name).tap()
    await expect(page.locator(".dayhouse")).toBeVisible()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
  }
  expect(await saved(page)).toEqual(before)
})
