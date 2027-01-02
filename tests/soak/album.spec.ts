import { test, button, expect, friends, saved } from "../e2e/game"

// Use real browser time. The short run validates the route without trying to
// infer sustained device performance from an accelerated clock.
for (const minutes of [1, 10]) {
  test(`Hai lượt mở Nhà và Album · ${minutes} phút mỗi lượt`, async ({ page, start }, info) => {
    const duration = minutes * 60_000
    test.setTimeout(2 * duration + 60_000)
    const game = friends(3)
    game.motion = true
    game.mute = false
    game.cat!.house = {
      theatre: {
        cue: 6,
        lamp: 1,
        cards: [0, 1, 2].map((scene) => ({ scene, lamp: 1, day: 3, coat: "ginger" })),
      },
    }
    await start(game)
    const before = await saved(page)
    await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
    const renderer = await page.locator(".modeled canvas:last-child").evaluate((node) => {
      const gl = (node as HTMLCanvasElement).getContext("webgl2")
      const info = gl?.getExtension("WEBGL_debug_renderer_info")
      return gl && info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "không xác định"
    })
    console.log(info.project.name, renderer)
    const tap = (name: string) => button(page, name).tap()
    const until = (time: number) => page.waitForTimeout(Math.max(0, time - Date.now()))
    await tap("Cài đặt")
    for (let pass = 1; pass <= 2; pass++) {
      await tap(pass === 1 ? "Đo độ mượt" : "Đo lại")
      const begin = Date.now()
      for (let minute = 0; minute < minutes; minute++) {
        const at = begin + minute * 60_000
        await until(at + 2400)
        await tap("Nhà của bé")
        for (let i = 0; i < 6; i++) {
          await tap("Phòng sau")
          await page.waitForTimeout(350)
        }
        await tap("Đóng")
        await until(at + 13_000)
        await tap("Nhật ký")
        await tap("Album")
        const names = page.locator('.friend-album [aria-label="Chọn bạn"] button')
        for (const i of [1, 2, 0]) {
          await tap("Cảnh tiếp")
          await names.nth(i).tap()
          await page.waitForTimeout(300)
        }
        await tap("Đóng")
        await until(at + 24_500)
        await tap("Vỗ tay gọi bé")
        await until(at + 37_500)
        await expect(button(page, "Tắt âm thanh")).toBeVisible()
        await expect(page.locator(".window-rain i").first()).toBeVisible()
        await expect(page.locator(".graphics-error")).toHaveCount(0)
      }
      await until(begin + duration + (minutes === 10 ? 1000 : 0))
      await tap("Cài đặt")
      const report = page.getByRole("status").filter({ hasText: "Vừa đo" })
      await expect(report).toContainText(/P95 .*Vào nhà .*Đổi phòng .*Album /)
      if (pass === 2) await expect(report).toContainText("Lần trước")
      const text = await report.innerText()
      await info.attach(`Lượt ${pass}`, { body: text, contentType: "text/plain" })
      console.log(info.project.name, text)
    }
    expect((await saved(page))?.cat?.tasks).toEqual(before?.cat?.tasks)
    expect((await saved(page))?.coins).toEqual(before?.coins)
  })
}
