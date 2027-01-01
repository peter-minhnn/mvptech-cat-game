import { button, expect, family, saved, test, withGift } from "./game"

test("Rạp bóng 3D khớp tâm rối khi xoay máy và giữ cảnh sau khi tải lại", async ({ page, start }) => {
  await start(family(3))
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  for (const label of ["Chơi", "Trò chơi", "Rạp bóng"]) await button(page, label).tap()
  const stage = page.locator(".shadow-stage .house-bg")
  await expect(stage).toHaveAttribute("width", "720")
  await page.setViewportSize({ width: 844, height: 390 })
  const target = page.locator(".shadow-mark canvas")
  await target.scrollIntoViewIfNeeded()
  const mark = (await target.boundingBox())!
  await page.touchscreen.tap(mark.x + mark.width / 2, mark.y + mark.height / 2)
  await button(page, "Cảnh sau").tap()
  await page.reload()
  await expect(stage).toHaveAttribute("height", "432")
  await expect(page.locator(".shadow-show")).toContainText("Tiếng gõ dưới ao")
  expect((await saved(page))?.cat?.house?.theatre).toBeUndefined()
})

test("Rạp bóng từ ngày đầu • chơi bằng tay, trở lại qua Nhật ký rồi chọn đèn cá", async ({
  page,
  start,
}) => {
  const g = family()
  const chunks: string[] = []
  page.on("request", (req) => {
    if (/ShadowStage|NightLight/.test(req.url())) chunks.push(req.url())
  })
  await start(g)
  const tap = (s: string) => button(page, s).tap()
  await tap("Chơi")
  await tap("Trò chơi")
  await expect(button(page, "Rạp bóng")).toBeVisible()
  expect(chunks).toHaveLength(0)
  await tap("Rạp bóng")
  const show = page.locator(".shadow-show")
  const hit = async () => {
    const mark = show.locator(".shadow-mark canvas")
    await expect(mark).toBeVisible()
    const r = (await mark.boundingBox())!
    await page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2)
  }
  await hit()
  await expect(button(page, "Cảnh sau")).toBeVisible()
  expect((await saved(page))?.cat?.tasks).toContain("play")
  await tap("Cảnh sau")
  await page.reload()
  await expect(show).toContainText("Tiếng gõ dưới ao")
  await tap("Đóng")
  await tap("Nhật ký")
  await tap("Rạp bóng")
  await tap("Căn giúp bé")
  await expect(show).toContainText("Đã căn ngang")
  await tap("Căn giúp bé")
  await tap("Cảnh sau")
  await hit()
  expect(chunks.some((u) => u.includes("NightLight"))).toBe(false)
  await tap("Dưới ao")
  await expect(show).toContainText("đèn cá")
  await expect(button(page, "Gọi Vá")).toHaveCount(0)
  expect((await saved(page))?.cat?.house?.theatre).toEqual({ cue: 6, lamp: 1 })
  await expect(show.locator(".night-light")).toBeVisible()
})

test("Kéo que đúng tâm, thả hụt, hủy, xoay màn hình và căn bằng bàn phím", async ({ page, start }) => {
  const g = family(10)
  g.motion = true
  g.mute = false
  const state = { ...g, panels: ["play", "games", "theatre"] }
  await start(state)
  const grip = page.locator(".shadow-grip")
  const rod = page.locator(".shadow-rod canvas")
  await expect(grip).toBeVisible()
  await page.getByRole("dialog").evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  const pull = async (part: number) => {
    const from = (await rod.boundingBox())!,
      to = (await page.locator(".shadow-mark canvas").boundingBox())!
    const x = from.x + from.width / 2,
      y = from.y + from.height / 2
    const dx = (to.x + to.width / 2 - x) * part,
      dy = (to.y + to.height / 2 - y) * part
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + dx, y + dy, { steps: 7 })
    await expect(grip).toHaveAttribute("data-held", "")
    const r = (await rod.boundingBox())!
    expect(Math.hypot(r.x + r.width / 2 - x - dx, r.y + r.height / 2 - y - dy)).toBeLessThan(2)
  }
  for (const mode of ["miss", "escape", "cancel", "rotate"]) {
    if (mode === "cancel") {
      await grip.evaluate((el) => {
        el.addEventListener(
          "pointerdown",
          (e) => {
            el.dataset.pointer = String((e as PointerEvent).pointerId)
          },
          { once: true },
        )
      })
    }
    await pull(mode === "miss" ? 0.5 : 1)
    if (mode === "escape") await page.keyboard.press("Escape")
    if (mode === "cancel") {
      const pointerId = Number(await grip.getAttribute("data-pointer"))
      await grip.dispatchEvent("pointercancel", { pointerId: pointerId + 1 })
      await expect(grip).toHaveAttribute("data-held", "")
      await grip.dispatchEvent("pointercancel", { pointerId })
    }
    if (mode === "rotate") await page.setViewportSize({ width: 568, height: 320 })
    if (mode !== "miss") await expect(grip).not.toHaveAttribute("data-held", "")
    await page.mouse.up()
    await expect(grip).toBeVisible()
    await page.waitForTimeout(245)
    expect((await saved(page))?.cat?.house?.theatre).toBeUndefined()
  }
  await pull(1)
  await expect(grip).toHaveAttribute("data-fit", "")
  await page.mouse.up()
  await button(page, "Cảnh sau").tap()
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (let i = 0; i < 13; i++) await grip.press("ArrowLeft")
  for (let i = 0; i < 7; i++) await grip.press("ArrowDown")
  await expect(grip).toHaveAttribute("data-fit", "")
  await grip.press("Enter")
  await expect(button(page, "Cảnh sau")).toBeVisible()
  expect((await saved(page))?.cat?.house?.theatre?.cue).toBe(3)
})

test("Đèn trăng và sao của Vá vẫn hiện cùng quà Mực sau khi tắt đèn", async ({ page, start }) => {
  const g = withGift()
  g.day = g.cat!.greeted = g.cat!.eventDone = 32
  g.cat!.house = {
    page: "va",
    look: "flower",
    camp: { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 },
    key: { days: [21, 22, 23, 24], choices: [1, 0, 1, 1] },
    chime: { days: [24, 25, 26, 27, 28], choices: [1, 1, 1, 0, 1] },
    va: {
      step: 6,
      corner: 1,
      distance: 0,
      cloth: { turn: 0, color: 1, stitch: 3 },
      photo: { day: 30, color: 1, spot: 0, coat: "calico" },
    },
    theatre: { cue: 5 },
  }
  const state = { ...g, panels: ["house"] }
  await start(state)
  const tap = (s: string) => button(page, s).tap()
  await tap("Rạp bóng")
  await tap("Về trời")
  await tap("Gọi Vá")
  await expect(page.locator(".shadow-guest")).toBeVisible()
  await page.reload()
  await expect(page.locator(".shadow-show")).toContainText("Thảm ở nhà")
  await tap("Căn giúp bé")
  await tap("Căn giúp bé")
  await expect(page.locator(".shadow-show")).toContainText("ngôi sao")
  await tap("Làm bưu thiếp")
  await expect(page.locator(".stage-card")).toHaveAccessibleName(/và Vá.*Đèn trăng và sao/)
  await tap("Lưu vào Album")
  await expect(button(page, "Tải bưu thiếp")).toBeVisible()
  await tap("Đóng")
  await tap("Đi ngủ")
  await tap("Tắt đèn đi ngủ")
  await expect(page.locator(".night-light")).toBeVisible()
  await page.reload()
  await expect(page.locator(".night-light")).toBeVisible()
  await expect(page.locator(".dish")).toHaveCount(0)
  await expect(page.locator(".pet .sleep-toy canvas")).toBeVisible()
  expect((await saved(page))?.cat?.house?.theatre).toMatchObject({
    cue: 8,
    lamp: 0,
    star: true,
    cards: [{ scene: 3, star: true, look: "flower" }],
  })
})

test("Hai cảnh rạp bóng trên điện thoại dùng bản riêng và không che nút Kết quả", async ({
  page,
  start,
}) => {
  await start(family())
  const before = await saved(page)
  await page.setViewportSize({ width: 320, height: 568 })
  for (const name of [/Trăng rơi xuống ao/, /Đôi tai sau màn/]) {
    await page.goto("/?kiemtra=1")
    await button(page, name).tap()
    await expect(page.locator(".shadow-grip")).toBeVisible()
    await button(page, "Kết quả").tap()
    await expect(button(page, "Đổi cảnh")).toBeVisible()
    expect(await saved(page)).toEqual(before)
  }
})
