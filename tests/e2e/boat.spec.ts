import { button, expect, expectPng, family, saved, test } from "./game"

function afterLunch() {
  const g = family(10)
  const c = g.cat!
  c.taste = { first: "tuna", favorite: "tuna", found: 7 }
  c.lunch = { flavor: "chicken", slide: 100, day: 9 }
  return g
}

test("Thuyền 3D giữ hình và vùng kéo khi xoay ngang", async ({ page, start }) => {
  await start(afterLunch())
  await page.goto("/?3d=1")
  await button(page, "Cửa sổ").tap()
  const d = page.getByRole("dialog")
  await button(d, "Thuyền giấy").tap()
  const boat = d.locator(".pond-piece canvas")
  await expect(boat).toHaveAttribute("width", "144")
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(boat).toBeInViewport()
  expect(
    await boat.evaluate((el: HTMLCanvasElement) => {
      const ctx = el.getContext("2d")!
      return [ctx.getImageData(0, 0, 1, 1).data[3], ctx.getImageData(72, 60, 1, 1).data[3]]
    }),
  ).toEqual([0, 255])
})

test("Thuyền giấy từ cửa sổ, thả hụt, hủy, xoay máy, vuốt sóng và mở lại thư từ Nhật ký", async ({
  page,
  start,
}) => {
  const g = afterLunch()
  g.motion = true
  g.mute = false
  await start(g)
  await button(page, "Cửa sổ").tap()
  const d = page.getByRole("dialog")
  await button(d, "Thuyền giấy").tap()
  const view = d.locator(".river-scene")
  await expect(view).toBeVisible()
  await d.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  const move = async (x: number, y: number) => {
    const b = (await view.boundingBox())!
    await page.mouse.move(b.x + b.width * x, b.y + b.height * y, { steps: 5 })
  }
  const hold = async () => {
    await move(0.17, 0.34)
    await page.mouse.down()
    await move(0.44, 0.7)
    await expect(d.locator(".pond-piece")).toHaveAttribute("data-lift", "")
  }
  for (const cancel of ["miss", "escape", "rotate"]) {
    await hold()
    if (cancel === "miss") await move(0.5, 0.2)
    if (cancel === "escape") await page.keyboard.press("Escape")
    if (cancel === "rotate") {
      await page.setViewportSize({ width: 568, height: 320 })
      await expect(d.locator(".pond-piece")).not.toHaveAttribute("data-lift", "")
    }
    await page.mouse.up()
    await expect(button(d, "Thả thuyền")).toBeVisible()
    expect((await saved(page))!.cat!.boat).toBeUndefined()
  }
  await hold()
  await page.mouse.up()
  await expect(button(d, "Tạo sóng")).toBeVisible()
  expect((await view.boundingBox())!.width).toBeGreaterThan(200)
  await move(0.25, 0.7)
  await page.mouse.down()
  await move(0.6, 0.7)
  await move(0.25, 0.7)
  await page.mouse.up()
  expect((await saved(page))!.cat!.boat!.distance).toBe(1)
  await move(0.25, 0.7)
  await page.mouse.down()
  await move(0.55, 0.7)
  await page.mouse.up()
  const distance = (await saved(page))!.cat!.boat!.distance
  expect(distance).toBeGreaterThan(30)
  expect(distance).toBeLessThan(40)
  await page.reload()
  await expect(button(d, "Tạo sóng")).toBeVisible()
  expect((await saved(page))!.cat!.boat!.distance).toBe(distance)
  await button(d, "Mặt nước").tap()
  await button(d, "Tạo sóng").tap()
  await button(d, "Mở thư").tap()
  await expect(d).toContainText("tô xanh")
  await button(d, "Ngôi sao").tap()
  await button(d, "Gửi hình").tap()
  await button(d, "Đóng").tap()
  await page.setViewportSize({ width: 320, height: 568 })
  await button(page, "Nhật ký").tap()
  await button(d, "Đọc thư").tap()
  await expect(d).toContainText("Đã gửi hình ngôi sao")
  expect((await saved(page))!.coins).toEqual(g.coins)
})

test("Dùng phím để đua, tiếp tục từng nhịp, lưu ảnh hoa đăng và xem cả thư trong Album", async ({
  page,
  start,
}) => {
  const g = afterLunch()
  g.cat!.lunch!.flavor = "tuna"
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(d, "Thả thuyền").tap()
  await button(d, "Thuyền trên ghế").press("Enter")
  for (let i = 0; i < 3; i++) await button(d, "Tạo sóng").press("Space")
  await button(d, "Mở thư").tap()
  await expect(d).toContainText("Trán")
  await button(d, "Gửi hình").tap()
  await button(d, "Đua thuyền").tap()
  await button(d, "Chèo").press("Enter")
  await button(d, "Chèo").press("Space")
  await page.reload()
  await expect(d).toContainText("Nhịp 2/5")
  await expect(d).toContainText("Bé 6")
  for (let i = 0; i < 3; i++) await button(d, "Chèo").tap()
  await expect(d).toContainText("Kỷ lục 15/15")
  await button(d, "Thả đèn").tap()
  await button(d, "Cùng đi thật xa").tap()
  await button(d, "Thả đèn").tap()
  await expect(d.getByRole("img", { name: /Bắp và Mực/ })).toBeVisible()
  await page.reload()
  await expectPng(page, "Lưu ảnh", "meo-oi-hoa-dang-10.png", 1536, 1152)
  await button(d, "Album").tap()
  await d.getByText("Thư trong thuyền giấy").tap()
  await expect(d).toContainText("Bé đã gửi hình cá vàng")
  expect((await saved(page))!.cat!.boat!.photo).toEqual({ day: 10, coat: "calico", wish: "travel" })
})

test("Ba cảnh đo dùng riêng một bản mẫu, kéo đèn khi giảm chuyển động", async ({ page, start }) => {
  await start(family(1))
  await button(page, "Nhật ký").tap()
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Nhật ký của Bắp")
  const main = await saved(page)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/?kiemtra=1")
  const d = page.getByRole("dialog")
  for (const name of [/Thuyền giấy của Mực/, /Đua thuyền cùng Mực/, /Đêm hoa đăng/]) {
    await button(page, name).tap()
    await expect(d).toHaveAccessibleName(name)
    if (name.test("Đêm hoa đăng")) {
      const box = (await button(d, "Đèn hoa sen").boundingBox())!
      await page.mouse.move(box.x + 0.17 * box.width, box.y + 0.34 * box.height)
      await page.mouse.down()
      await page.mouse.move(box.x + 0.5 * box.width, box.y + 0.7 * box.height, { steps: 6 })
      await page.mouse.up()
      await expect(button(d, "Lưu ảnh")).toBeVisible()
    } else if (name.test("Đua thuyền cùng Mực")) {
      await button(d, "Chèo").tap()
      await expect(d).toContainText("Bé 3")
    } else await button(d, "Thả thuyền").tap()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
  }
  expect(await saved(page)).toEqual(main)
  expect(await saved(page, true)).toBeNull()
})
