import { care } from "../../src/game"
import { button, expect, expectPng, family, saved, test } from "./game"

test("Biểu cảm và nút Dọn cát cập nhật sau từng lần xúc, cả sau khi tải lại", async ({
  page,
  start,
}) => {
  const g = family()
  g.day = g.cat!.greeted = g.cat!.eventDone = 10
  care(g, "food")
  care(g, "water")
  await page.setViewportSize({ width: 320, height: 568 })
  await start(g)
  const cat = page.locator(".pet")
  const tray = button(page, "Dọn cát")
  const d = page.getByRole("dialog")
  await expect(cat).toHaveAccessibleDescription(/Khay cát đầy.*Mắc tè.*Chưa có chỗ sạch/)
  await expect(tray).toHaveAccessibleDescription("Khay cát đầy")
  await tray.tap()
  await button(d, "Xúc cát 1").tap()
  await expect(d.locator(".tray-report")).toContainText("Còn 2 cục cát")
  await button(d, "Đóng").tap()
  await page.reload()
  await expect(cat).toHaveAccessibleDescription(/Khay còn 2 cục cát.*Mắc tè/)
  await expect(tray).toHaveAccessibleDescription("Còn 2 cục cát")
  await tray.press("Enter")
  await button(d, "Xúc cát 2").press("Enter")
  await expect(d.locator(".tray-report")).toContainText("Còn 1 cục cát")
  await page.setViewportSize({ width: 568, height: 320 })
  await button(d, "Xúc cát 3").tap()
  await expect(d.locator(".tray-report .happy")).toBeVisible()
  await button(d, "Đóng").tap()
  await expect(cat).not.toHaveAccessibleDescription(/Khay|Mắc tè|bụi/)
  expect((await saved(page))?.coins).toBe(g.coins - 10)
})

test("Chạm và dùng phím trên thước nước, lau bụi rồi thay nước cho bé", async ({ page, start }) => {
  const g = family()
  g.day = g.cat!.greeted = g.cat!.eventDone = 10
  await page.setViewportSize({ width: 320, height: 568 })
  await start(g)
  const cat = page.locator(".pet")
  await expect(cat).toHaveAccessibleDescription(/Đang mệt.*Đói.*Khát.*Lông dính bụi/)
  const dirt = await cat
    .locator("canvas")
    .first()
    .evaluate((el) => (el as HTMLCanvasElement).toDataURL())
  const d = page.getByRole("dialog")
  await button(page, "Sạch 45").press("Enter")
  for (const n of [1, 2, 3]) await button(d, "Xúc cát " + n).tap()
  await button(d, "Đóng").tap()
  await expect(button(page, "Sạch 100")).toBeVisible()
  await expect(cat).not.toHaveAccessibleDescription(/bụi/)
  await expect
    .poll(() =>
      cat
        .locator("canvas")
        .first()
        .evaluate((el) => (el as HTMLCanvasElement).toDataURL()),
    )
    .not.toBe(dirt)
  await button(page, "Bụng 35").tap()
  await button(d, "Cho ăn").tap()
  await button(d, "Đóng").tap()
  await expect(cat.locator(".thirsty")).toBeVisible()
  await expect(button(page, "Bụng 65")).toBeVisible()
  await button(page, "Bụng 65").tap()
  await button(d, "Bình nước").tap()
  await button(d, "Đóng").tap()
  await expect(button(page, "Bụng 100")).toBeVisible()
  await page.reload()
  await expect(cat).toHaveAccessibleDescription("Đang mệt")
  await expect(page.locator(".meter-fill")).toHaveCount(4)
  await expect(
    page.locator(".stats").evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).resolves.toBe(0)
})
test("Mặt nước dừng khi giảm chuyển động, thời gian vẫn trôi sau khi quay lại", async ({
  page,
  start,
}) => {
  const g = family(1)
  g.motion = true
  g.cat!.nextMealAt = Date.now() + 90 * 60000
  await start(g)
  await expect(button(page, "Bụng 80")).toBeVisible()
  const first = page.locator(".meter-fill").first()
  const flow = () => first.evaluate((el) => getComputedStyle(el, "::before").animationName)
  await expect.poll(flow).toBe("ripple")
  await page.evaluate(() => {
    const old = Date.now
    Date.now = () => old() + 45 * 60000
    window.dispatchEvent(new Event("pageshow"))
  })
  await expect(button(page, "Bụng 70")).toBeVisible()
  await expect(first).toHaveAttribute("style", /30%/)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect.poll(flow).toBe("none")
  await page.setViewportSize({ width: 568, height: 320 })
  await button(page, "Khỏe 100").tap()
  await expect(page.getByRole("dialog")).toBeVisible()
  expect((await saved(page))!.cat?.stamps).toBe(1)
})
test("Chọn bưu thiếp sau buổi diễn, mở Album và tải lại ảnh không có Vá", async ({
  page,
  start,
}) => {
  const g = family(1)
  g.cat!.house = { look: "flower", theatre: { cue: 6, lamp: 1 } }
  const chunks: string[] = []
  page.on("request", (r) => {
    if (r.url().includes("TheatrePrint")) chunks.push(r.url())
  })
  await page.setViewportSize({ width: 320, height: 568 })
  const state = { ...g, panels: ["play", "games", "theatre"] }
  await start(state)
  const tap = (s: string) => button(page, s).tap()
  await expect(button(page, "Làm bưu thiếp")).toBeVisible()
  expect(chunks).toHaveLength(0)
  await tap("Làm bưu thiếp")
  await tap("Cảnh tiếp")
  await expect(page.locator(".stage-card")).toHaveAccessibleName(/Tiếng gõ dưới ao.*Đèn cá/)
  await tap("Lưu vào Album")
  await expect(button(page, "Tải bưu thiếp")).toBeVisible()
  await tap("Cảnh tiếp")
  await tap("Lưu vào Album")
  expect((await saved(page))?.cat?.house?.theatre?.cards?.map((c) => c.scene)).toEqual([2, 1])
  await page.reload()
  await expect(page.locator(".print-studio")).toBeVisible()
  await tap("Đóng")
  await tap("Nhật ký")
  await tap("Album")
  await expect(page.locator(".stage-card")).toHaveAccessibleName(/Chuyến đò/)
  await tap("Cảnh trước")
  await expectPng(page, "Tải bưu thiếp", "meo-oi-rap-bong-2.png", 1440, 1056)
  expect((await saved(page))?.cat?.house?.theatre?.cards?.[1]).toMatchObject({
    coat: "calico",
    scene: 1,
    look: "flower",
    lamp: 1,
  })
})

test("Cảnh chăm bé và bưu thiếp trên điện thoại giữ bản lưu chính", async ({ page, start }) => {
  await start(family(1))
  const before = await saved(page)
  await page.setViewportSize({ width: 320, height: 568 })
  for (const name of [
    "Nhìn bé, đoán ý",
    "Bé tìm khay cát",
    "Bé cần đi gấp",
    "Trước bữa thứ hai",
    "Bưu thiếp sau buổi diễn",
  ]) {
    await page.goto("/?kiemtra=1")
    await button(page, new RegExp("^" + name)).tap()
    if (name === "Nhìn bé, đoán ý")
      await expect(page.locator(".pet")).toHaveAccessibleDescription(
        /Đang mệt.*Đói.*Khát.*Lông dính bụi/,
      )
    else if (name === "Bé tìm khay cát" || name === "Bé cần đi gấp") {
      await expect(page.locator(".pet")).toHaveAccessibleDescription(
        name === "Bé tìm khay cát"
          ? /Mắc đi ngoài.*Chưa có chỗ sạch/
          : /Mắc tè.*Chưa có chỗ sạch/,
      )
      await expect(page.locator(".floor-spot")).toHaveCount(name === "Bé cần đi gấp" ? 1 : 0)
    } else if (name === "Trước bữa thứ hai") {
      await expect(button(page, "Bụng 61")).toBeVisible()
      await page.evaluate(() => {
        const now = Date.now
        Date.now = () => now() + 30000
        window.dispatchEvent(new Event("pagehide"))
        window.dispatchEvent(new Event("pageshow"))
        Date.now = now
      })
      await expect(button(page, "Bụng 60")).toBeVisible()
      await expect(page.locator(".pet .hungry")).toBeVisible()
    } else {
      await button(page, "Lưu vào Album").tap()
      await expect(button(page, "Tải bưu thiếp")).toBeVisible()
    }
    await button(page, "Kết quả").tap()
    await expect(button(page, "Đổi cảnh")).toBeVisible()
    expect(await saved(page)).toEqual(before)
  }
})
