import { shoal } from "../../src/play"
import { button, expect, family, saved, test } from "./game"

test("Ống nghe không thu tiền, hủy, xoay máy, khám và mang hai tô tới khi về", async ({
  page,
  start,
}) => {
  const g = family()
  g.day = 4
  g.cat!.missed = 3
  g.cat!.greeted = g.day
  g.motion = true
  g.mute = false
  await page.setViewportSize({ width: 320, height: 568 })
  const fetched: string[] = []
  page.on("request", (r) => {
    if (/\/(Life|Checkup)-/.test(r.url())) fetched.push(r.url())
  })
  await start(g)
  await expect(button(page, "Khám sức khỏe")).toBeVisible()
  expect(fetched).toEqual([])
  await button(page, "Khám sức khỏe").tap()
  const d = page.getByRole("dialog")
  const scope = button(d, "Ống nghe"),
    heart = button(d, "Nghe tim bé")
  await expect(scope).toBeVisible()
  await d.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  for (const method of ["miss", "cancel", "rotate", "ok"]) {
    const a = (await scope.boundingBox())!,
      b = (await heart.boundingBox())!
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
    await page.mouse.down()
    await page.mouse.move(b.x + 22, b.y + 22, { steps: 7 })
    await expect(heart).toHaveAttribute("data-over", "")
    if (method === "miss") await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2, { steps: 6 })
    if (method === "cancel") await page.keyboard.press("Escape")
    if (method === "rotate") {
      await page.setViewportSize({ width: 667, height: 375 })
      await expect(scope).not.toHaveAttribute("data-grab", "")
    }
    await page.mouse.up()
    if (method !== "ok") await expect(d).not.toContainText("Thình thịch")
  }
  await expect(d).toContainText("Thình thịch")
  expect((await saved(page))!.cat!.vetDue).toBe(g.cat!.vetDue)
  await button(d, /Khám • 100 xu/).tap()
  await page.reload()
  await button(d, "Mang bữa tới").tap()
  await expect(d).toContainText("phòng khám")
  await button(d, "Bình nước").tap()
  await expect(button(d, "Đổ hạt")).toBeInViewport({ ratio: 1 })
  await button(d, "Đổ hạt").press("Enter")
  await expect(d).toContainText("lòng bàn tay")
  expect(await saved(page)).toMatchObject({
    coins: g.coins - 20,
    cat: { recovering: true, vetDue: g.cat!.vetDue + 100, tasks: ["health", "water", "food"] },
  })
})

test("Kéo hạt quay về chỗ cũ không tính bữa, chạm lại và tải lại đúng tô", async ({ page, start }) => {
  const g = family()
  await start(g)
  await button(page, "Cho ăn").tap()
  const d = page.getByRole("dialog")
  const bag = button(d, "Cho ăn")
  await expect(bag).toBeEnabled()
  const a = (await bag.boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(a.x + 100, a.y - 46, { steps: 4 })
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2, { steps: 4 })
  await page.mouse.up()
  await expect(bag).toBeEnabled()
  expect((await saved(page))!.coins).toBe(g.coins)
  await bag.press("Enter")
  await page.reload()
  await expect(d.locator(".thirsty")).toBeVisible()
  await button(d, "Thay nước").press("Space")
  await expect(d.locator(".meal-hint")).toContainText(/Bữa sau|giờ ngủ/)
  expect((await saved(page))!.coins).toBe(g.coins - 20)
})

test("Từ thư đặt tên cá đến vồ đúng bằng phím, xoay máy, tạm dừng và tải lại", async ({
  page,
  start,
}) => {
  const g = family(12)
  const c = g.cat!
  c.taste = { first: "tuna", favorite: "tuna", found: 7 }
  c.lunch = { day: 9, slide: 100, flavor: "tuna" }
  c.boat = {
    distance: 100,
    read: true,
    reply: "fish",
    strokes: [2, 2, 2, 2, 2],
    best: 10,
    photo: { day: 10, coat: "calico", wish: "home" },
  }
  await start(g)
  await button(page, /Phong bì quẫy đuôi/).tap()
  await button(page, "Gọi là Vây").tap()
  await page.reload()
  await expect(page.getByRole("dialog")).toContainText("Vây bơi")
  await button(page, "Vồ cá giấy").tap()
  await expect(page.locator(".round-caption")).toContainText("Tìm Vây")
  const match = (await saved(page))!.cat!.match!
  const ix = shoal(match, true).findIndex((f) => f.striped)
  await button(page, "Bắt đầu").tap()
  const field = page.locator(".play-board")
  if (ix !== 1) await field.press(ix === 0 ? "ArrowLeft" : "ArrowRight")
  await field.press("Enter")
  await expect(page.locator(".points")).toContainText("1 điểm")
  await button(page, "Tạm dừng").tap()
  await page.setViewportSize({ width: 740, height: 360 })
  await page.reload()
  await expect(button(page, "Tiếp tục")).toBeVisible()
  expect((await saved(page))!.cat!).toMatchObject({
    match: { mode: "fish", score: 1 },
    boat: { letters: [12] },
  })
})

test("Đóng khi đồ chơi tải chậm không tự mở lại. Chạm cá sau khi xoay ngang", async ({
  page,
  start,
}) => {
  let resume!: () => void
  const gate = new Promise<void>((resolve) => {
    resume = resolve
  })
  const chunk = /\/PlayRoom-.*\.js$/
  await page.route(chunk, async (route) => {
    await gate
    await route.continue()
  })
  const g = family()
  g.motion = false
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Chơi").tap()
  const loading = page.waitForRequest(chunk)
  const loaded = page.waitForResponse(chunk)
  try {
    await button(d, "Trò chơi").tap()
    await loading
    await button(d, "Đóng").tap()
    await expect(d).toBeHidden()
  } finally {
    resume()
  }
  await loaded
  await button(page, "Chơi").tap()
  await button(d, "Trò chơi").tap()
  await button(d, "Vồ cá giấy").tap()
  await page.setViewportSize({ width: 568, height: 320 })
  await button(page, "Bắt đầu").tap()
  const m = (await saved(page))!.cat!.match!
  const target = shoal(m, true).find((fish) => fish.striped)!
  const board = page.locator(".play-board")
  const { width, height } = (await board.boundingBox())!
  const span = Math.min(width * 0.91, (350 * height) / 270)
  await board.tap({
    position: { x: width / 2 + (target.x / 240 - 0.5) * span, y: ((75 + target.y) * height) / 270 },
  })
  await expect(page.locator(".points")).toContainText("1 điểm")
})

test("Cảnh thử nghe tim, thư và cá giấy tách khỏi bản chính", async ({ page, start }) => {
  await start(family(3))
  await button(page, "Nhật ký").tap()
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Nhật ký của Bắp")
  const before = await saved(page)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/?kiemtra=1")
  for (const name of [/Nghe tim bé/, /Cá giấy đưa thư/, /Vồ cá giấy/]) {
    await button(page, name).tap()
    if (name.test("Nghe tim bé")) {
      await button(page, "Ống nghe").press("Enter")
      await expect(page.getByRole("dialog")).toContainText("Thình thịch")
      expect(
        await page.locator(".listen-space").evaluate((e) => e.getAnimations({ subtree: true }).length),
      ).toBe(0)
    } else if (name.test("Cá giấy đưa thư")) await button(page, "Gọi là Bọt").tap()
    else await expect(button(page, "Bắt đầu")).toBeVisible()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
  }
  expect(await saved(page)).toEqual(before)
})
