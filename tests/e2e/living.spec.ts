import { labels, order } from "../../src/living"
import { button, expect, family, saved, test } from "./game"

test("Bé ngửi món vừa đặt, Nếp ăn ké và nước không bị tính hai lần", async ({ page, start }) => {
  const g = family()
  g.motion = true
  g.cat!.house = {
    page: "layout",
    friends: [{ id: 0, days: 0, needs: 0 }],
    temperament: ["clumsy", "clumsy"],
  }
  await start(g)
  for (const name of ["Nhà của bé", "Chọn Bóng len", "Đặt bóng len", "Đóng"])
    await button(page, name).tap()
  await expect(page.locator(".pet.to-sniff")).toBeVisible()
  await expect(page.locator(".home-piece")).toHaveCount(1)
  await button(page, "Cho ăn").tap()
  const d = page.getByRole("dialog")
  await button(d, "Tô trống").tap()
  await expect(d.locator(".sneak-bite")).toBeVisible()
  await expect(d.locator(".scattered")).toHaveCount(1)
  await button(d, "Bình nước").tap()
  await expect(d.locator(".supper")).toHaveAttribute("data-meal", "sip")
  const next = await saved(page)
  expect(next?.cat?.tasks.filter((t) => t === "water")).toHaveLength(1)
  expect(next?.coins).toBe(g.coins - 20)
})

test("Kéo len, trả về khi hụt hoặc hủy, đổi tường và giữ bố cục sau khi xoay máy", async ({
  page,
  start,
}) => {
  await start(family(1))
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  await button(d, "Sắp xếp").tap()
  await button(d, "Bạc hà").tap()
  const drag = async (from: string, x: number, y: number, cancel = false) => {
    const a = (await button(d, from).boundingBox())!
    const r = (await button(d, "Đặt lên sàn").boundingBox())!
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
    await page.mouse.down()
    await page.mouse.move(r.x + r.width * x, r.y + r.height * y, { steps: 6 })
    await expect(button(d, from)).toHaveAttribute("style", /rotate\(/)
    if (cancel) await page.keyboard.press("Escape")
    await page.mouse.up()
  }
  const layout = async () => (await saved(page))?.cat?.house?.furnishing
  await drag("Chọn Bóng len", 0.8, 0.76)
  const pos = (await layout())!.pieces.ball!
  expect(pos[0]).toBeCloseTo(80, -1)
  expect(pos[1]).toBeCloseTo(76, -1)
  await drag("Di chuyển Bóng len", 0.2, 0.3)
  await drag("Di chuyển Bóng len", 0.2, 0.76, true)
  expect((await layout())?.pieces.ball).toEqual(pos)
  await button(d, "Di chuyển Bóng len").press("ArrowLeft")
  await page.setViewportSize({ width: 568, height: 320 })
  await page.reload()
  await expect(button(d, "Bạc hà")).toHaveAttribute("aria-pressed", "true")
  await expect(button(d, "Về phòng")).toBeInViewport()
  expect((await layout())?.pieces.ball).toEqual([pos[0] - 5, pos[1]])
  await button(d, "Về phòng").tap()
  await expect(button(d, "Sắp xếp")).toBeVisible()
})

test("Trú sấm, làm hòa với Mực, chơi lại không cộng tình bạn hai lần", async ({ page, start }) => {
  await start(family(6))
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  for (const action of ["Bé hôm nay", "Dựng chỗ trú", "Ngồi bên bé", "Chơi đôi"])
    await button(d, action).tap()
  for (let i = 0; i < 5; i++) {
    if (i === 2) await page.reload()
    await d.locator(".hold-this").tap()
  }
  await expect(d).toContainText("ngủ chung")
  await button(d, /Chơi lại/).tap()
  for (let i = 0; i < 5; i++) await d.locator(".hold-this").tap()
  const h = (await saved(page))?.cat?.house
  expect(h?.comfort).toEqual({ kind: 3, step: 2 })
  expect(h?.closeness).toEqual([1, 0, 0, 0])
})

test("Tiệm nhỏ giữ đơn dở, gói sai được sửa, giao đúng chỉ trừ một ca", async ({ page, start }) => {
  const g = family(1)
  g.career = { shifts: 3, served: 0 }
  const o = order(g)
  await start(g)
  await button(page, /Đi làm thêm/).tap()
  const d = page.getByRole("dialog")
  await button(d, /Tiệm nhỏ/).tap()
  await button(d, "Mở tiệm").tap()
  for (const [i, index] of [1 - o.picks[0], ...o.picks].entries()) {
    if (i === 2) await page.reload()
    await button(d, labels[index]).tap()
    await d.locator(".hold-this").tap()
    if (i === 0) await expect(d).toContainText("Đổi món")
  }
  await expect(d).toContainText("nhận " + o.pay + " xu")
  await page.reload()
  await expect(d).toContainText("Đã giao quà")
  const result = await saved(page)
  expect(result?.career?.served).toBe(1)
  expect(result?.shifts).toBe(1)
  expect(result?.coins).toBe(g.coins + o.pay)
  await button(d, "Về phòng").tap()
  await expect(button(d, "Bé hôm nay")).toBeVisible()
})

test("Từ Rạp bóng sang Chìa khóa thứ ba và lưu lựa chọn giữa chương", async ({ page, start }) => {
  const g = family(22)
  g.cat!.house = {
    camp: { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 },
  }
  await start(g)
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  await button(d, "Rạp bóng tí hon").tap()
  await button(d, "Vào rạp").tap()
  await expect(d).toContainText("Thỏ sứt tai")
  await button(d, "Quay lại").tap()
  await button(d, "Về phòng").tap()
  await button(d, "Chìa khóa thứ ba").tap()
  await expect(d).toContainText("Chiếc bóng thứ ba")
  await button(d, "Thử chìa").tap()
  await page.reload()
  await button(d, "Đi cùng Mực").tap()
  expect((await saved(page))?.cat?.house?.key).toEqual({ days: [22], choices: [0] })
  await button(d, "Về phòng").tap()
  await button(d, "Kỷ vật").tap()
  await expect(d).toContainText("Ngày 22 • Đi cùng Mực")
})

test("Sáu cảnh mới trong kiểm tra không đụng tới bản đang nuôi", async ({ page, start }) => {
  await start(family(1))
  await button(page, "Nhà của bé").tap()
  await expect(page.locator(".dayhouse")).toBeVisible()
  const before = await saved(page)
  await page.goto("/?kiemtra=1")
  for (const title of [
    /Hai bé trú mưa/,
    /Tiếng sấm đầu mùa/,
    /Sắp xếp phòng khách/,
    /Tiệm gói quà/,
    /Chiếc chìa khóa thứ ba/,
    /Ăn ké một hạt/,
  ]) {
    await button(page, title).tap()
    await expect(page.getByRole("dialog")).toBeVisible()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
  }
  expect(await saved(page)).toEqual(before)
})
