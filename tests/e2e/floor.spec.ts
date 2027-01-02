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
  await expect(alert).toHaveText(/^[1-6]s$/)
  await expect(page.locator(".pet.roam")).toHaveCount(0)
  await expect(page.locator(".thought")).toContainText("Bé sắp tè")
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

test("Bé quay về khay khi sắp hết giờ, mở khay từ bé và xúc một cục là hết gấp", async ({
  page,
  start,
}) => {
  const g = family()
  g.motion = true
  g.day = g.cat!.greeted = g.cat!.eventDone = 3
  for (const task of ["food", "water", "health"] as const) care(g, task)
  await page.clock.install()
  await start(g)
  const alert = page.locator(".tray-alert")
  await expect(alert).toHaveText("Gấp!")
  await page.clock.fastForward(45500)
  await expect(alert).toHaveText(/1[3-5]s/)
  await page.setViewportSize({ width: 568, height: 320 })
  await page.clock.runFor(2100)
  const cat = page.locator(".pet.to-tray.stay")
  await expect(cat).toHaveAccessibleName(/Bé cần đi gấp/)
  await expect(page.locator(".thought")).toContainText("Bé sắp đi ngoài")
  await cat.press("Enter")
  await expect(button(page, "Xúc cát 1")).toBeVisible()
  await page.clock.fastForward(30000)
  await button(page, "Đóng").tap()
  await expect(alert).toHaveText(/^(?:[89]|1[0-3])s$/)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(page.locator(".pet.roam")).toHaveCount(0)
  await page.locator(".thought").tap()
  await button(page, "Xúc cát 1").tap()
  await button(page, "Đóng").tap()
  await expect(alert).toHaveCount(0)
  await page.clock.fastForward(65000)
  expect((await saved(page))?.cat?.floor).toBeUndefined()
})

test("3D dọn sàn dùng xẻng riêng, lưu bước bỏ túi và lưu kết quả lau sàn", async ({
  page,
  start,
}) => {
  const g = family()
  g.cat!.floor = { day: g.day, spot: "drawer", kind: "poop", step: "fresh" }
  await start(g)
  await expect(page.locator(".floor-spot .floor-mark[width='120']")).toBeVisible()
  await page.locator(".floor-spot").tap()
  await expect(page.locator(".floor-bg[width='720']")).toBeVisible()
  const head = () =>
    page.locator(".floor-tool canvas").evaluate((c) => {
      const ctx = (c as HTMLCanvasElement).getContext("2d")!
      const data = ctx.getImageData(0, 0, 120, 96).data
      let green = 0,
        brown = 0
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 240) continue
        if (data[i + 1] > data[i] * 1.4) green++
        if (data[i] > data[i + 1] * 1.3 && data[i + 1] > data[i + 2] * 1.3) brown++
      }
      return { green, brown }
    })
  const empty = await head()
  expect(empty.green).toBeGreaterThan(100)
  await button(page, "Hốt phân").tap()
  await page.reload()
  await expect(button(page, "Cho vào túi")).toBeVisible()
  const loaded = await head()
  expect(loaded.green).toBeGreaterThan(100)
  expect(loaded.brown).toBeGreaterThan(empty.brown)
  await button(page, "Cho vào túi").tap()
  await button(page, "Lau sàn").tap()
  await expect(page.locator(".floor-hint")).toContainText("Sàn sạch rồi!")
  expect((await saved(page))?.cat?.floor?.step).toBe("done")
})

for (const legacy of [false, true]) {
  test((legacy ? "Liên kết cũ" : "Phòng 3D") + " lau dấu chân, hủy, xoay máy và tiếp tục từ thanh Sạch", async ({
    page, start,
  }) => {
    const g = family(3)
    g.motion = true
    g.cat!.floor = { day: g.day, spot: "rug", kind: "pee", step: "wipe" }
    await page.setViewportSize({ width: 320, height: 568 })
    await start(g)
    if (legacy) await page.goto("/?3d=1")
    await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
    const meter = page.locator(".stat").nth(1)
    await meter.tap()
    await button(page, "Lau khô").tap()
    const towel = button(page, "Khăn lau dấu chân")
    const mark = button(page, "Lau dấu chân 2")
    const remaining = page.locator("button.floor-print")
    await expect(remaining).toHaveCount(3)
    for (const action of ["miss", "cancel", "rotate", "hit"]) {
      const from = (await towel.boundingBox())!
      const to = (await mark.boundingBox())!
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
      await page.mouse.down()
      await page.mouse.move(to.x + to.width / 2, action === "miss" ? to.y - 44 : to.y + to.height / 2)
      if (action !== "miss") await expect(towel).toHaveAttribute("data-near", "")
      if (action === "cancel") await towel.dispatchEvent("pointercancel", { pointerId: 1, isPrimary: true })
      if (action === "rotate") await page.setViewportSize({ width: 568, height: 320 })
      await page.mouse.up()
      await expect(remaining).toHaveCount(action === "hit" ? 2 : 3)
    }
    await expect(mark).toHaveCount(0)
    await expect(button(page, "Về phòng")).toBeInViewport({ ratio: 1 })
    await button(page, "Về phòng").tap()
    await expect(meter).toHaveAccessibleDescription(/Còn dấu chân/)
    await page.reload()
    await meter.tap()
    await expect(remaining).toHaveCount(2)
    await page.emulateMedia({ reducedMotion: "reduce" })
    await button(page, "Lau dấu chân 3").tap()
    await towel.press("Enter")
    await expect(remaining).toHaveCount(0)
    await expect(towel).toHaveCount(0)
    await expect(page.locator(".floor-hint")).toContainText("đệm thịt")
    await button(page, "Về phòng").tap()
    await expect(page.locator(".tray-alert")).toHaveCount(0)
    expect((await saved(page))?.cat?.floor?.step).toBe("done")
  })
}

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

test("Hủy cầm khăn ngay cả khi chưa rê, giữ nguyên dấu chân rồi cầm lại", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  g.cat!.floor = { day: g.day, spot: "rug", kind: "pee", step: "done", prints: [0, 1, 2] }
  await start(g)
  await page.locator(".stat").nth(1).tap()
  const towel = button(page, "Khăn lau dấu chân")
  const mark = button(page, "Lau dấu chân 1")
  await expect(towel).toBeVisible()
  for (const reason of ["Escape", "blur", "visibilitychange", "pagehide", "resize"]) {
    const from = (await towel.boundingBox())!
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
    await page.mouse.down()
    await expect(towel).toHaveAttribute("data-carry", "")
    if (reason === "Escape") {
      await page.keyboard.press("Escape")
    } else {
      const to = (await mark.boundingBox())!
      await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2)
      await expect(towel).toHaveAttribute("data-near", "")
      if (reason === "resize") await page.setViewportSize({ width: 568, height: 320 })
      else if (reason === "visibilitychange")
        await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")))
      else await page.evaluate((type) => window.dispatchEvent(new Event(type)), reason)
    }
    await expect(towel).not.toHaveAttribute("data-carry", "")
    await expect(towel).not.toHaveAttribute("data-near", "")
    await page.mouse.up()
    await expect(page.locator("button.floor-print")).toHaveCount(3)
  }
  await towel.tap()
  await expect(mark).toHaveCount(0)
  await towel.press("Enter")
  await expect(page.locator("button.floor-print")).toHaveCount(1)
})
