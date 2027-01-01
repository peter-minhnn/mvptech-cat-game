import { test, button, expect, expectPng, family, saved } from "./game"
import { labels, order } from "../../src/living"

test("Hất bóng trên sàn, hủy, xoay máy, bấm phím rồi mở trò cũ", async ({ page, start }) => {
  const g = family(10)
  g.motion = true
  await start(g)
  const ball = page.locator(".floor-toy")
  await expect(ball).toBeVisible()
  const fling = async (cancel = false) => {
    const b = (await ball.boundingBox())!,
      x = b.x + b.width / 2,
      y = b.y + b.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(52, y - 57, { steps: 8 })
    await expect(ball.locator("span")).toHaveAttribute("style", /rotate/)
    if (cancel) await page.keyboard.press("Escape")
    await page.mouse.up()
  }
  await fling(true)
  await expect(ball).not.toHaveAttribute("data-air", /.+/)
  expect((await saved(page))?.cat?.house?.toys).toBeUndefined()
  await fling()
  await expect(ball).toHaveAttribute("data-air", "flying")
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(ball).not.toHaveAttribute("data-air", /.+/)
  await ball.press("ArrowRight")
  await page.reload()
  await expect(ball).toBeVisible()
  expect((await saved(page))?.cat?.house?.toys).toEqual([0, 0])
  await ball.tap()
  await expect(page.getByRole("dialog")).toContainText("Bóng len")
})

test("Nắm lá bé tha tới, chơi xong vẫn còn bóng trên thảm", async ({ page, start }) => {
  const g = family(1)
  g.motion = true
  g.cat!.house = { toy: 0, toys: [2, 2, 1] }
  await page.clock.install()
  await start(g)
  const toy = page.locator(".floor-toy")
  await expect(toy).toHaveAttribute("aria-label", "Bóng len")
  await page.clock.runFor(8500)
  await expect(toy).toHaveAttribute("aria-label", "Lá bay")
  const b = (await toy.boundingBox())!
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(87, b.y, { steps: 6 })
  await expect(toy).toHaveAttribute("data-air", "held")
  await page.mouse.up()
  await expect(toy).toHaveAttribute("aria-label", "Lá bay")
  await page.clock.fastForward(1600)
  await expect(toy).toHaveAttribute("aria-label", "Bóng len")
  expect((await saved(page))?.cat?.house?.toys).toEqual([2, 2, 1, 2])
})

test("Chọn tay áo ở hiên, chơi trực tiếp, lưu và xem lại sở thích", async ({ page, start }) => {
  const assets: string[] = []
  page.on("request", (r) => assets.push(new URL(r.url()).pathname))
  await start(family(1))
  const d = page.getByRole("dialog")
  await button(page, "Nhà của bé").tap()
  await expect(button(d, "Ra hiên")).toBeVisible()
  expect(assets.some((p) => /\/(PorchHub|StreetArt)-.*\.js$/.test(p))).toBe(false)
  await button(d, "Ra hiên").tap()
  await button(d, "Tay áo").tap()
  await button(d, "Chơi trên thảm").tap()
  await button(page, "Tay áo").tap()
  await page.reload()
  await expect(button(page, "Tay áo")).toBeVisible()
  await button(page, "Nhà của bé").tap()
  await button(d, "Ra hiên").tap()
  await expect(d).toContainText("Hay chơi nhất • Tay áo")
})
test("Bé lớn tuổi được cân, chải, chăm móng, lau tai và tắm", async ({ page, start }) => {
  const g = family(1)
  g.day = g.cat!.greeted = g.cat!.eventDone = 120
  g.cat!.house = { page: "groom" }
  const assets: string[] = []
  page.on("request", (r) => assets.push(new URL(r.url()).pathname))
  await start(g)
  const d = page.getByRole("dialog")
  const door = button(page, "Nhà của bé")
  await door.hover()
  expect(assets.some((p) => /\/(DayHouse|PorchHub)-.*\.js$/.test(p))).toBe(false)
  // Loading starts on press, but sliding off the button must not open anything.
  await page.mouse.down()
  for (const name of ["DayHouse", "PorchHub"]) {
    await expect
      .poll(() => assets.some((p) => p.includes("/" + name + "-") && p.endsWith(".js")))
      .toBe(true)
  }
  await page.mouse.move(12, 355)
  await page.mouse.up()
  await expect(d).toHaveCount(0)
  expect(assets.some((p) => p.includes("/Everyday-"))).toBe(false)
  await door.tap()
  await expect(d).toContainText("Lớn tuổi")
  await button(d, "Lên cân").tap()
  await page.reload()
  await expect(d).toContainText("kg")
  for (const n of ["Gỡ lông", "Móng", "Chăm móng", "Tai", "Lau vành tai"]) await button(d, n).tap()
  expect((await saved(page))?.cat?.house?.groomed).toBe(15)
  await button(d, "Tắm").tap()
  for (let i = 0; i < 3; i++) await d.locator(".hold-this").tap()
  await button(d, "Đóng").tap()
  await expect(page.locator(".wet-steps i")).toHaveCount(4)
})
test("Giữ thư dở khi đi công viên, giao giỏ ở tiệm cá và về hẻm", async ({ page, start }) => {
  const g = family(1)
  g.cat!.house = { page: "street" }
  await start(g)
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  await button(d, "Gom thư").tap()
  await button(d, "Công viên").tap()
  await button(d, "Gỡ diều").tap()
  await page.reload()
  for (const n of ["Thả diều", "Tiệm cá", "Xếp cá", "Giao giỏ", "Hẻm mái ngói", "Trao thư"])
    await button(d, n).tap()
  expect((await saved(page))?.cat?.house?.stops?.map((s) => s.visits)).toEqual([1, 1, 1])
})

test("Kê gối, đổi trưng bày, phụ gói một món, thanh toán một ca", async ({ page, start }) => {
  const g = family(5)
  g.cat!.house = { page: "workshop" }
  g.career = { shifts: 7, served: 3, opened: true, level: 1 }
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhà của bé").tap()
  for (const name of ["Kê gối", "Hoa", "Về tiệm", "Bé phụ gói"]) await button(d, name).tap()
  await page.reload()
  await expect(button(d, "Bé phụ gói")).toHaveCount(0)
  const state = (await saved(page))!
  expect(state.career?.display).toBe(1)
  const o = order(state)
  expect(o.step).toBe(1)
  for (const id of o.picks.slice(1)) {
    await button(d, labels[id]).tap()
    await d.locator(".hold-this").tap()
  }
  expect((await saved(page))?.shifts).toBe(1)
  expect((await saved(page))?.coins).toBe(g.coins + o.pay)
})

test("Sinh nhật 3D dùng lại cảnh ngày hội trong ảnh và lưu riêng bản thử", async ({ page, start }) => {
  const g = family()
  g.day = g.cat!.greeted = g.cat!.eventDone = 30
  g.cat!.house = { page: "celebrate", look: "flower" }
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  await expect(d.locator(".porch-view")).toHaveAttribute("width", "720")
  await button(d, "Tặng quà").tap()
  await expectPng(page, "Lưu ảnh", "meo-oi-ngay-30.png", 1440, 1032)
  await button(d, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Album").tap()
  await expect(d.getByRole("img", { name: /Sinh nhật/ })).toHaveAttribute("width", "1440")
  expect((await saved(page))?.cat?.house?.parties).toBeUndefined()
})

test("Tặng bánh sinh nhật, tải PNG, lật ảnh cũ không mất quà", async ({ page, start }) => {
  const g = family()
  g.day = g.cat!.greeted = g.cat!.eventDone = 30
  g.cat!.house = { page: "celebrate", look: "flower" }
  await start(g)
  await button(page, "Nhà của bé").tap()
  const d = page.getByRole("dialog")
  await expect(d).toContainText("Sinh nhật")
  await button(d, "Tặng quà").tap()
  const file = page.waitForEvent("download")
  await button(d, "Lưu ảnh").tap()
  const download = await file
  expect(download.suggestedFilename()).toBe("meo-oi-ngay-30.png")
  const parts: Buffer[] = []
  for await (const part of await download.createReadStream()) parts.push(part)
  const data = Buffer.concat(parts)
  expect([data.readUInt32BE(16), data.readUInt32BE(20)]).toEqual([1440, 1032])
  await button(d, "Dịp trước").tap()
  await expect(d).toContainText("Ngày 15")
  await button(d, "Dịp sau").tap()
  await expect(button(d, "Tặng quà")).toHaveCount(0)
  expect((await saved(page))?.cat?.house?.parties).toEqual([{ day: 30, look: "flower" }])
  await button(d, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Album").tap()
  await expect(d.getByRole("img", { name: /Sinh nhật/ })).toBeVisible()
})
test("Nhật ký mở đúng nhánh chuông và lưu giữa lúc nối dây", async ({ page, start }) => {
  const g = family(1)
  g.day = g.cat!.greeted = g.cat!.eventDone = 25
  g.cat!.house = {
    camp: { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 },
    key: { days: [21, 22, 23, 24], choices: [0, 1, 1, 1] },
  }
  await start(g)
  const d = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(d, "Nghe chuông").tap()
  await expect(d).toContainText("Cành cây trống")
  await button(d, "Nối sợi dây").tap()
  await page.reload()
  await button(d, "Gọi Mây về").tap()
  await expect(d).toContainText("Hẹn ngày 26")
  await button(d, "Kỷ vật").tap()
  await expect(d).toContainText("Ngày 25 • Gọi Mây về")
})
test("Thử sáu cảnh hiên nhà không đổi bản lưu chính", async ({ page, start }) => {
  await start(family(1))
  await expect(button(page, "Nhà của bé")).toBeVisible()
  const before = await saved(page)
  await page.goto("/?kiemtra=1")
  for (const title of [
    /Hất bóng trên thảm/,
    /Bé lớn tuổi/,
    /Một vòng khu phố/,
    /Hai thợ gói quà/,
    /Sinh nhật đầu tiên/,
    /Chiếc chuông mất tích/,
  ]) {
    await button(page, title).tap()
    await expect(page.locator(".game")).toBeVisible()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
  }
  expect(await saved(page)).toEqual(before)
})
