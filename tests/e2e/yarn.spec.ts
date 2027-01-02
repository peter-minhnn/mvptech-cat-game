import { button, expect, family, saved, test } from "./game"

test("Bóng len trong phòng xoay theo đường lăn, đổi chiều rồi nảy về, không nhận chạm trùng", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  await start(g)
  await button(page, "Bóng len").tap()
  const ball = page.locator(".yarn-roll")
  const tap = ball.locator("button")
  await expect(tap).toHaveAccessibleName(/1\/3/)
  // Sample the actual rendered transforms at deterministic times, independent of host FPS.
  for (const step of [1, 2, 3]) {
    const frames = await ball.evaluate(async (el) => {
      const button = el.querySelector("button")!
      const rug = el.parentElement!.getBoundingClientRect()
      const yarn = el.querySelector("canvas")!
      const read = () => {
        const r = el.getBoundingClientRect()
        return {
          x: ((r.left + r.width / 2 - rug.left) * 192) / rug.width,
          rotation: getComputedStyle(yarn).transform,
        }
      }
      const start = read()
      button.click()
      await new Promise(requestAnimationFrame)
      const move = el.getAnimations()[0]
      const spin = yarn.getAnimations()[0]
      const duration = Number(move.effect!.getTiming().duration)
      for (const a of [move, spin]) a.pause()
      await Promise.all([move.ready, spin.ready])
      button.click()
      const sample = (t: number) => {
        move.currentTime = spin.currentTime = duration * t
        return read()
      }
      const result = [start, sample(0.3), sample(0.5), sample(0.99)]
      spin.finish()
      move.finish()
      return result
    })
    const [from, part, half, end] = frames
    expect(part.rotation).not.toEqual(from.rotation)
    expect(part.x).toBeGreaterThan(Math.min(from.x, half.x))
    expect(part.x).toBeLessThan(Math.max(from.x, half.x))
    if (step === 1) expect(end.x).toBeCloseTo(108, 0)
    if (step === 2) expect(half.x).toBeLessThan(from.x)
    if (step === 3) {
      expect(half.x).toBeCloseTo(108, 0)
      expect(end.x).toBeCloseTo(from.x, 0)
    }
    if (step < 3) await expect(tap).toBeEnabled()
    expect((await saved(page))!.cat!.room!.visit!.step).toBe(step)
  }
  await expect(page.getByRole("status").filter({ hasText: "Đã lưu trong Khoảnh khắc" })).toBeVisible()
  expect((await saved(page))!.cat!.room!.photos.ball).toBe(3)
})

test("Lưu ngay khi bóng lăn, tải lại và chơi bằng bàn phím với giảm chuyển động", async ({
  page,
  start,
}) => {
  const g = family(1)
  g.motion = true
  await start(g)
  await button(page, "Bóng len").tap()
  const clue = page.locator(".yarn-roll button")
  await clue.tap()
  await page.reload()
  await expect(clue).toHaveAccessibleName(/2\/3/)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 568, height: 320 })
  await clue.press("Enter")
  await expect(clue).toHaveAccessibleName(/3\/3/)
  expect(
    await page.locator(".yarn-roll").evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0)
  await clue.press("Space")
  await expect(button(page, "Xem ảnh")).toBeVisible()
})

for (const legacy of [false, true]) {
  test((legacy ? "Liên kết cũ" : "Phòng 3D") + " kéo bóng theo tay, hủy, xoay máy và chụp bóng len đôi", async ({ page, start }) => {
    const g = family(3)
    g.motion = true
    g.cat!.wool = "coat"
    g.cat!.eventDone = g.day
    await page.setViewportSize({ width: 320, height: 568 })
    await start(g)
    if (legacy) await page.goto("/?3d=1")
    await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
    await button(page, "Bóng len").tap()
    const rug = page.locator(".play-picture")
    const ball = rug.locator(".yarn-roll")
    const clue = ball.locator("button")
    await expect(clue).toHaveAccessibleName(/1\/3/)
    async function roll(units: number) {
      await expect.poll(() => ball.evaluate((el) => el.getAnimations().length)).toBe(0)
      const b = (await ball.boundingBox())!
      const x = b.x + b.width / 2, y = b.y + b.height / 2
      const spin = await ball.locator("canvas").evaluate((el) => getComputedStyle(el).transform)
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(x + units * b.width / 25, y, { steps: 6 })
      expect(Math.abs((await ball.boundingBox())!.x - b.x - units * b.width / 25)).toBeLessThan(2)
      await expect(ball.locator("canvas")).not.toHaveCSS("transform", spin)
    }
    await roll(13)
    await expect(ball).toHaveAttribute("data-held", "drag")
    await page.mouse.up()
    await expect(clue).toHaveAccessibleName(/1\/3/)
    await roll(45)
    await expect(ball).toHaveAttribute("data-held", "ready")
    await page.keyboard.press("Escape")
    await page.mouse.up()
    await expect(clue).toHaveAccessibleName(/1\/3/)
    await roll(45)
    await page.setViewportSize({ width: 568, height: 320 })
    await expect(ball).not.toHaveAttribute("data-held", /.+/)
    await page.mouse.up()
    await expect(clue).toHaveAccessibleName(/1\/3/)
    await roll(45)
    await page.mouse.up()
    await expect(clue).toHaveAccessibleName(/2\/3/)
    await page.reload()
    await expect(clue).toHaveAccessibleName(/2\/3/)
    await page.emulateMedia({ reducedMotion: "reduce" })
    await roll(-28)
    await page.mouse.up()
    await expect(clue).toHaveAccessibleName(/3\/3/)
    await clue.press("ArrowRight")
    await button(page, "Xem ảnh").tap()
    await expect(page.getByRole("dialog")).toContainText("gãi nhầm quả bóng")
    const photo = page.locator("dialog .picture").first()
    // The calico wool has an orange strand in the left half, away from the kitten.
    const orange = await photo.evaluate((el) => {
      const canvas = el instanceof HTMLCanvasElement ? el : el.querySelector("canvas")!
      const s = canvas.width / 192
      const { data } = canvas.getContext("2d")!.getImageData(57 * s, 66 * s, 18 * s, 16 * s)
      for (let i = 0; i < data.length; i += 4)
        if (data[i] > 180 && data[i + 1] > 70 && data[i + 2] < 105) return true
      return false
    })
    expect(orange).toBe(true)
    expect((await saved(page))?.cat?.room?.woolPhoto).toBe(3)
  })
}
