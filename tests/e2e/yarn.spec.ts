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
