import { age } from "../../src/game"
import { knockOrder } from "../../src/knocks"
import { button, expect, family, saved, test } from "./game"

function unlocked() {
  const g = family(1)
  g.cat!.house = { bellTrail: { day: 1, path: "101" } }
  return g
}

test("Nhớ mật hiệu, kéo hụt, hủy, đổi hướng, tải lại sau mỗi vòng và xem ảnh", async ({
  page,
  start,
}) => {
  const g = unlocked()
  await start(g)
  await button(page, "Nhật ký").tap()
  await button(page, "Gặp Sỏi").tap()
  await button(page, "Mật hiệu cửa sổ").tap()
  const d = page.getByRole("dialog")
  const panes = d.locator(".knock-pane")
  const kitten = d.locator(".knock-kitten")
  for (let round = 0; round < 3; round++) {
    const order = knockOrder("101", age(g), round)
    await button(d, round ? "Vòng tiếp theo" : "Bắt đầu").tap()
    await expect(panes.nth(order[0])).toHaveAttribute("data-peek", "true")
    await expect(panes.first()).toBeEnabled({ timeout: 7000 })
    if (round === 0) {
      await panes.nth((order[0] + 1) % 3).tap()
      await expect(d.getByRole("status")).toContainText("thử ô")
      const from = (await kitten.boundingBox())!
      const x = from.x + from.width / 2,
        y = from.y + from.height / 2
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(x + 42, y)
      await page.mouse.up()
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.keyboard.press("Escape")
      await page.mouse.up()
      await expect(kitten).not.toHaveAttribute("data-held", "")
      await expect(d).toBeVisible()
      await page.setViewportSize({ width: 844, height: 390 })
      await page.setViewportSize({ width: 390, height: 844 })
      await expect(d.locator(".knock-score")).toHaveAttribute("aria-label", "Đã đáp 0/3")
      await kitten.dragTo(panes.nth(order[0]))
    } else await panes.nth(order[0]).press("Enter")
    for (const i of order.slice(1)) await panes.nth(i).tap()
    await expect.poll(async () => (await saved(page))?.cat?.house?.knocks?.round).toBe(round + 1)
    await page.reload()
  }
  await button(d, "Album").tap()
  await expect(d.getByRole("img", { name: /Bắp và Sỏi/ })).toBeVisible()
  expect((await saved(page))?.cat?.house?.knocks?.photos).toHaveLength(1)
})

test("Chuông trên cửa sổ 3D mở lại trò chơi và ghi thời gian vào Cài đặt", async ({
  page,
  start,
}) => {
  await start(unlocked())
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Cài đặt").tap()
  await button(page, "Đo độ mượt").tap()
  for (let i = 0; i < 2; i++) {
    await button(page, "Mật hiệu cửa sổ với Sỏi").tap()
    await expect(page.getByRole("dialog")).toHaveAccessibleName("Mật hiệu cửa sổ")
    await button(page, "Đóng").tap()
  }
  await button(page, "Cài đặt").tap()
  await expect(page.getByRole("status").filter({ hasText: "Vừa đo" })).toContainText(
    /Mật hiệu .*Mở lại mật hiệu/,
  )
})
