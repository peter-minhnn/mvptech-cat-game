import type { Page } from "@playwright/test"
import { advance, care } from "../../src/game"
import { button, expect, family, saved, test } from "./game"

function home(days = 3) {
  const g = family()
  advance(g, days)
  g.cat!.eventDone = g.cat!.greeted = g.day
  g.coins = 0
  g.motion = true
  return g
}

async function drag(page: Page, item: string, to: string, cancel = false) {
  const tool = page.locator(item)
  const a = (await tool.boundingBox())!,
    b = (await page.locator(to).first().boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await expect(tool).toHaveAttribute("data-carry", "")
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 7 })
  await expect(tool).not.toHaveCSS("transform", "none")
  if (cancel) await tool.dispatchEvent("pointercancel", { pointerId: 1, isPrimary: true })
  else if ((to === ".rest-bed") === (item === ".blanket"))
    await expect(tool).toHaveAttribute("data-near", "")
  await page.mouse.up()
}

test("Khám khi hết xu, kéo khăn hụt, hủy, đặt vào giỏ rồi tải lại giữa lúc mèo bước", async ({
  page,
  start,
}) => {
  const g = home()
  g.cat!.habits = ["timid", "timid"]
  g.cat!.floor = { kind: "pee", spot: "drawer", step: "wipe", day: g.day }
  await start(g)
  await button(page, "Khám sức khỏe").tap()
  await button(page, /Khám • 100 xu/).tap()
  await button(page, "Góc nghỉ").tap()
  await expect(button(page, "Khăn mềm")).toBeVisible()
  await drag(page, ".blanket", ".rest-rug")
  await expect(page.getByRole("status")).toContainText("bên phải")
  await expect(page.locator(".blanket")).toHaveCSS("transform", "none")
  // The hit area remains at home while the cloth springs back.
  await drag(page, ".blanket", ".rest-bed", true)
  await expect(page.locator(".blanket")).toHaveCSS("transform", "none")
  expect((await saved(page))!.cat!.rest).toBe("ready")
  await drag(page, ".blanket", ".rest-bed")
  await expect(page.locator(".rest-pet .walking")).toBeVisible()
  await page.reload()
  await expect(page.locator(".rest-pet .sleeping")).toBeVisible()
  await expect(page.locator(".rest-room")).toHaveAttribute("data-choice", "blanket")
  await button(page.locator("dialog"), "Dọn sàn").tap()
  await expect(button(page, "Lau khô")).toBeVisible()
  expect(await saved(page)).toMatchObject({
    coins: 0,
    cat: { rest: "blanket", floor: { step: "wipe" } },
  })
})

test("Dỗ bằng pate, bỏ qua rồi quay lại bằng bàn phím, không chuyển động", async ({ page, start }) => {
  const g = home(2)
  g.cat!.items.pate = 1
  g.motion = false
  await start(g)
  await button(page, "Chơi").tap()
  await button(page.locator("dialog"), /Dỗ bằng pate/).tap()
  await button(page, "Góc nghỉ").tap()
  await expect(button(page, "Gối bông")).toBeVisible()
  await button(page, "Đóng").tap()
  expect((await saved(page))!.cat!.rest).toBe("ready")
  await button(page, "Khám sức khỏe").tap()
  await button(page, "Góc nghỉ").tap()
  await button(page, "Đặt gối").press("Enter")
  await expect(page.locator(".rest-pet .sleeping")).toBeVisible()
  expect(await page.locator("dialog").evaluate((d) => d.getAnimations({ subtree: true }).length)).toBe(0)
  await button(page, "Về phòng").tap()
  expect((await saved(page))!.cat!.rest).toBe("pillow")
})

test("Chọn gối trong game chính, qua sáng mới một lần dù mở lại", async ({ page, start }) => {
  const g = home()
  care(g, "health")
  g.cat!.rest = "pillow"
  g.date--
  await start(g)
  await expect(page.locator(".rest-memory")).toContainText("đôi tai mèo")
  await page.reload()
  await expect(page.locator(".rest-memory canvas")).toBeVisible()
  await button(page, "Mở cửa vào nhà").tap()
  const h = await saved(page)
  expect(h!.cat!.rest).toBeUndefined()
  expect(h!.cat!.log.filter((e) => e.rest)).toHaveLength(1)
})

test("Hai cảnh nghỉ riêng, xoay máy, trượt gối tới thảm và dụi má", async ({ page, start }) => {
  await start(family())
  await expect(button(page, "Nhật ký")).toBeVisible()
  const before = await saved(page)
  for (const scene of [/Giỏ ấm/, /Gối mềm/]) {
    await page.goto("/?kiemtra=1")
    await button(page, scene).tap()
    await expect(button(page, "Khăn mềm")).toBeVisible()
    for (const [width, height] of [
      [320, 568],
      [568, 320],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height })
      await expect(button(page, "Gối bông")).toBeInViewport({ ratio: 1 })
      await expect(button(page, "Kết quả")).toBeInViewport({ ratio: 1 })
      expect(
        await page.locator("dialog").evaluate((d) => d.scrollHeight - d.clientHeight),
      ).toBeLessThanOrEqual(1)
    }
    if (scene.test("Gối mềm")) {
      await drag(page, ".pillow", ".rest-rug")
      await expect(page.locator(".rest-corner p")).toContainText("dụi má")
    } else {
      await button(page, "Khăn mềm").tap()
      await expect(page.locator(".rest-corner p")).toContainText("khịt mũi")
    }
    await expect(page.locator(".rest-pet .sleeping")).toBeVisible()
    await button(page, "Kết quả").tap()
    await expect(page.locator(".check-lines")).toBeVisible()
    expect(await saved(page)).toEqual(before)
  }
})
