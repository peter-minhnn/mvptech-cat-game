import type { Page } from "@playwright/test"
import { advance, care } from "../../src/game"
import { button, expect, family, saved, test } from "./game"

function home(day = 3) {
  const g = family()
  advance(g, day - 1)
  g.cat!.eventDone = g.cat!.greeted = g.day
  g.coins = 0
  g.motion = true
  return g
}

async function drag(page: Page, action: "cancel" | "miss" | "drop") {
  const tool = page.locator(".floor-tool")
  const start = (await tool.boundingBox())!,
    end = (await page.locator(".floor-target").boundingBox())!
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2)
  await page.mouse.down()
  await page.mouse.move(end.x + end.width / 2, action === "miss" ? end.y - 45 : end.y + end.height / 2, {
    steps: 5,
  })
  if (action === "cancel") await tool.dispatchEvent("pointercancel", { pointerId: 1, isPrimary: true })
  await page.mouse.up()
}

test("Bé khỏe chờ một phút trong phòng, chạm Sạch để lau, tải lại rồi dọn tiếp", async ({ page, start }) => {
  const g = family()
  g.day = g.cat!.greeted = g.cat!.eventDone = 2
  care(g, "food")
  care(g, "water")
  await page.setViewportSize({ width: 320, height: 568 })
  await page.clock.install()
  await start(g)
  const meter = page.locator(".stat").nth(1)
  const alert = meter.locator(".tray-alert")
  await expect(alert).toHaveText("Gấp!")
  await page.clock.fastForward(31000)
  await meter.press("Enter")
  await expect(button(page, "Xúc cát 1")).toBeVisible()
  await page.clock.fastForward(90000)
  await button(page, "Đóng").tap()
  await page.clock.fastForward(24000)
  await expect(alert).toHaveText("Gấp!")
  await page.clock.fastForward(6000)
  await expect(alert).toHaveText("Lau!")
  await expect(meter).toHaveAccessibleDescription(/Vũng tè cạnh thảm/)
  await meter.tap()
  await button(page, "Thấm bằng khăn").tap()
  await page.reload()
  await button(page, "Lau khô").tap()
  await button(page, "Về phòng").tap()
  await expect(alert).toHaveText("Đầy!")
  await meter.tap()
  await button(page, "Xúc cát 1").tap()
  await button(page, "Đóng").tap()
  await expect(alert).toHaveCount(0)
  await page.clock.fastForward(65000)
  expect((await saved(page))?.cat?.floor?.step).toBe("done")
})

test("Khay cát chỉ đếm khi ở phòng. Khám sớm ngăn sự cố khi hết xu", async ({ page, start }) => {
  await page.clock.install()
  const g = home(6)
  await start(g)
  await button(page, "Đưa bé đi khám").tap()
  await page.clock.fastForward(20000)
  const exam = button(page, /Khám • 250 xu/)
  await expect(exam).toBeInViewport()
  await exam.tap()
  await button(page, "Đóng").tap()
  await page.clock.fastForward(18000)
  await expect(page.locator(".floor-spot")).toHaveCount(0)
  const after = await saved(page)
  expect(after!.cat!.floor).toBeUndefined()
  expect(after).toMatchObject({ coins: 0, cat: { missed: 0, vetDue: g.cat!.vetDue + 250 } })
})

test("Bé dỗi • hủy kéo, kéo hụt, hốt, tải lại rồi bỏ túi, lau bằng phím và dỗ bé", async ({
  page,
  start,
}) => {
  const g = home()
  g.cat!.items.pate = 1
  await page.clock.install()
  await start(g)
  await expect(button(page, "Kiểm tra khay cát")).toBeVisible()
  await page.clock.fastForward(11000)
  await expect(button(page, "Kiểm tra khay cát")).toBeVisible()
  await page.clock.fastForward(5000)
  await button(page, "Dọn sàn cạnh thảm").tap()
  await expect(button(page, "Xẻng")).toBeVisible()
  await drag(page, "cancel")
  await expect(button(page, "Hốt phân")).toBeVisible()
  await drag(page, "miss")
  await expect(page.getByRole("status")).toContainText("Chưa tới")
  await drag(page, "drop")
  await expect(button(page, "Cho vào túi")).toBeVisible()
  await page.reload()
  await expect(button(page, "Xẻng đã hốt")).toBeVisible()
  await drag(page, "drop")
  await button(page, "Lau sàn").press("Enter")
  await expect(page.getByRole("status")).toContainText("Sàn sạch")
  expect(await saved(page)).toMatchObject({
    coins: 0,
    cat: { tasks: [], missed: 2, litter: 0, floor: { step: "done" } },
  })
  await button(page, "Dỗ bé").tap()
  await button(page.locator("dialog"), /Dỗ bằng pate/).tap()
  await button(page, "Đóng").tap()
  await expect(page.locator(".floor-spot")).toHaveCount(0)
  expect((await saved(page))!.cat!.missed).toBe(0)
})

test("Bé ốm • thấm khăn, khám giữa chừng, lau khô miễn phí sau khi đổi hướng máy", async ({
  page,
  start,
}) => {
  const g = home(6)
  g.motion = false
  await page.clock.install()
  await start(g)
  await expect(button(page, "Đưa bé đi khám")).toBeVisible()
  await page.clock.fastForward(16000)
  await expect(page.locator(".floor-spot")).toBeVisible()
  expect(
    await page.locator(".floor-spot").evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0)
  await button(page, /Bé lỡ đi ngoài khay/).tap()
  await button(page, "Thấm bằng khăn").tap()
  expect(await page.locator("dialog").evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(
    0,
  )
  await page.setViewportSize({ width: 568, height: 320 })
  await button(page, "Khám bệnh").tap()
  const exam = button(page, /Khám • 250 xu/)
  await expect(exam).toBeInViewport({ ratio: 1 })
  await exam.tap()
  await button(page, "Đóng").tap()
  await page.reload()
  await button(page, /Mình dọn sàn tiếp/).tap()
  await expect(button(page, "Khám bệnh")).toHaveCount(0)
  await button(page, "Khăn lau").tap()
  await button(page, "Về phòng").tap()
  expect(await saved(page)).toMatchObject({
    coins: 0,
    cat: { tasks: ["health"], missed: 0, litter: 0, floor: { step: "done" } },
  })
})

test("Hai cảnh dọn sàn trên điện thoại dùng bản riêng, không che dụng cụ hay Kết quả", async ({
  page,
  start,
}) => {
  await start(family())
  await expect(button(page, "Nhật ký")).toBeVisible()
  const before = await saved(page)
  for (const scene of [/Vũng tè/, /Dọn phân/]) {
    await page.goto("/?kiemtra=1")
    await button(page, scene).tap()
    await button(page, /Dọn sàn cạnh/).tap()
    await expect(button(page, "Kết quả")).toBeVisible()
    for (const [width, height] of [
      [320, 568],
      [568, 320],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height })
      await expect(page.locator(".floor-tool")).toBeInViewport({ ratio: 1 })
      expect(
        await page.locator("dialog").evaluate((d) => d.scrollHeight - d.clientHeight),
      ).toBeLessThanOrEqual(1)
    }
    await page.locator(".floor-tool").tap()
    await button(page, "Kết quả").tap()
    await expect(page.locator(".check-lines")).toBeVisible()
    expect(await saved(page)).toEqual(before)
  }
})
