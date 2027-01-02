import { test, expect, button, family, saved, withGift } from "./game"
import { storageKey } from "../../src/save"

test("Dạo nhà từ cửa, vuốt bé, chạm tô và lưu bữa ăn khi quay lại", async ({ page, start }) => {
  const g = family(4)
  g.cat!.tasks = g.cat!.tasks.filter(t => t !== "litter")
  g.cat!.refill = { round: 2, food: false, water: false }
  delete g.cat!.nextMealAt
  const visits: string[] = []
  page.on("request", r => { if (/\/Visit-.*\.js$/.test(r.url())) visits.push(r.url()) })
  await page.setViewportSize({ width: 390, height: 844 })
  await start(g)
  await expect(button(page, /Vào nhà góc/)).toBeVisible()
  expect(visits).toHaveLength(0)
  await button(page, /Vào nhà góc/).tap()
  const room = page.locator(".walk-home canvas")
  await expect(room).toBeVisible()
  expect(visits).toHaveLength(1)
  await expect(page.locator(".modeled")).toHaveCount(0)
  await room.tap()
  await expect(button(page, "Vuốt má")).toBeVisible()
  await room.tap()
  await expect.poll(async () => (await saved(page))?.cat?.house?.cuddles?.zones).toContain("cheek")
  await button(page, "Đi tới Nhà bếp").tap()
  await expect(button(page, "Đi tới Nhà bếp")).toHaveAttribute("aria-pressed", "true")
  await room.tap({ position: { x: 113, y: 464 } })
  const d = page.getByRole("dialog")
  await expect(button(page, "Đổ hạt")).toBeEnabled()
  await expect(d).toHaveCount(0)
  await room.tap({ position: { x: 113, y: 437 } })
  await expect(button(page, "Rót nước")).toBeEnabled()
  await button(page, "Rót nước").press("Enter")
  await expect(button(page, "Đi tới Nhà bếp")).toHaveAttribute("aria-pressed", "true")
  await button(page, "Đi tới Phòng ngủ").tap()
  await room.tap({ position: { x: 260, y: 453 } })
  await button(page, "Xúc cát").tap()
  await expect(page.getByRole("status").filter({ hasText: "Còn 2" })).toBeVisible()
  await button(page, "Cất").tap()
  await page.setViewportSize({ width: 568, height: 320 })
  const water = await button(page, "Nước").boundingBox()
  const approach = await button(page, "Đến bên bé").boundingBox()
  expect(water!.x + water!.width).toBeLessThan(approach!.x)
  await button(page, "Đến bên bé").tap()
  await button(page, "Vuốt má").press("Enter")
  await page.keyboard.press("Escape")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  await page.reload()
  await expect(page.locator(".pet")).toBeVisible()
  expect((await saved(page))?.cat?.refill?.food).toBe(true)
  expect((await saved(page))?.cat?.refill?.water).toBe(true)
  expect((await saved(page))?.cat?.scooped).toHaveLength(1)
  expect((await saved(page))?.cat?.coat).toBe("calico")
})

test("Dạo nhà cầm lược, thả hụt, hủy, xoay màn hình và chuyền bóng ba lần", async ({ page, start }) => {
  const g = family(4)
  g.cat!.tasks = g.cat!.tasks.filter(t => t !== "play")
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  await button(page, "Chải lông").tap()
  const ready = page.locator('.walk-home[data-phase="ready"][data-tool="brush"]')
  await expect(ready).toBeVisible()
  await expect(page.locator(".walk-mark, .walk-sight")).toHaveCount(0)
  await page.mouse.move(355, 590)
  await page.mouse.down()
  await page.mouse.move(360, 170, { steps: 3 })
  await page.mouse.up()
  await page.mouse.move(196, 355)
  await page.mouse.down()
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(ready).toBeVisible()
  await page.mouse.up()
  expect((await saved(page))?.cat?.tasks).not.toContain("brush")
  await page.mouse.move(390, 143)
  await page.mouse.down()
  await page.mouse.move(450, 223, { steps: 6 })
  await page.mouse.up()
  await expect.poll(async () => (await saved(page))?.cat?.tasks).toContain("brush")
  await button(page, "Chơi").tap()
  for (let i = 0; i < 3; i++) {
    await expect(page.locator(".walk-use")).toContainText(i + "/3")
    expect((await saved(page))?.cat?.tasks).not.toContain("play")
    await page.mouse.move(580, 250)
    await page.mouse.down()
    await page.mouse.move(305 + i * 110, 185, { steps: 4 })
    await page.mouse.up()
  }
  await expect.poll(async () => (await saved(page))?.cat?.tasks).toContain("play")
  await expect(page.locator("dialog")).toHaveCount(0)
})

test("Dạo nhà rê chuột không cần giữ, cầm túi thì đứng yên và hủy không trừ xu", async ({ page, start }) => {
  const g = family(4)
  g.motion = true
  g.cat!.tasks = g.cat!.tasks.filter(t => t !== "food")
  await page.setViewportSize({ width: 940, height: 620 })
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  await button(page, "Đến bên bé").tap()
  await expect(button(page, "Vuốt má")).toBeVisible()
  await page.mouse.move(390, 310)
  await page.mouse.move(625, 310, { steps: 9 })
  await expect(button(page, "Đến bên bé")).toBeVisible()
  await button(page, "Cho ăn").tap()
  await expect(button(page, /Đổ hạt/)).toBeEnabled()
  await page.mouse.move(381, 330, { steps: 6 })
  await page.mouse.down()
  await expect(page.locator(".walk-home")).toHaveAttribute("data-phase", "using")
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(page.locator(".walk-use")).toBeHidden()
  expect((await saved(page))?.coins).toBe(g.coins)
  expect((await saved(page))?.cat?.tasks).not.toContain("food")
})

test("Dạo nhà giữ chuột phải để bước, thả để dừng và rê giữa màn hình để quay", async ({ page, start }) => {
  const g = family(4)
  await page.setViewportSize({ width: 960, height: 600 })
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  const room = page.locator(".walk-home canvas")
  await expect(room).toBeVisible()
  await page.mouse.move(470, 300)
  await page.mouse.down({ button: "right" })
  await expect(button(page, "Vuốt má")).toBeVisible()
  await page.mouse.up({ button: "right" })
  const still = await room.screenshot()
  await page.waitForTimeout(160)
  expect((await room.screenshot()).equals(still)).toBe(true)
  await page.mouse.move(465, 308)
  await page.mouse.move(465, 230, { steps: 5 })
  expect((await room.screenshot()).equals(still)).toBe(false)
  await page.mouse.move(655, 230, { steps: 7 })
  await expect(button(page, "Đến bên bé")).toBeVisible()
  await page.keyboard.press("m")
  const manual = await room.screenshot()
  await page.mouse.move(330, 260, { steps: 5 })
  expect((await room.screenshot()).equals(manual)).toBe(true)
})

test("Dạo nhà chạm sàn, giữ trên tô và xúc đúng cục cát đã chọn", async ({ page, start }) => {
  const g = family(4)
  g.motion = true
  g.cat!.tasks = g.cat!.tasks.filter(t => t !== "litter")
  g.cat!.refill = { round: 2, food: false, water: false }
  delete g.cat!.nextMealAt
  await page.setViewportSize({ width: 390, height: 844 })
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  const room = page.locator(".walk-home canvas")
  await room.tap({ position: { x: 195, y: 518 } })
  await expect(button(page, "Vuốt má")).toBeVisible()
  await button(page, "Cho ăn").tap()
  await expect(button(page, /Đổ hạt/)).toBeEnabled()
  await page.keyboard.down("s")
  await expect(button(page, "Lại gần")).toBeVisible()
  await page.keyboard.up("s")
  await button(page, "Lại gần").tap()
  await expect(button(page, /Đổ hạt/)).toBeEnabled()
  await page.mouse.move(126, 449)
  await page.mouse.down()
  await page.mouse.move(282, 452, { steps: 4 })
  await page.mouse.up()
  await expect(button(page, /Đổ hạt/)).toBeEnabled()
  expect((await saved(page))?.cat?.refill?.food).toBe(false)
  await page.mouse.move(96, 448)
  await page.mouse.down()
  await expect(button(page, "Rót nước")).toBeEnabled()
  await page.mouse.up()
  expect((await saved(page))?.cat?.refill?.water).toBe(false)
  await button(page, "Cất").tap()
  await button(page, "Dọn cát").tap()
  await expect(button(page, "Xúc cát")).toBeEnabled({ timeout: 9000 })
  await room.tap({ position: { x: 315, y: 404 } })
  await expect.poll(async () => (await saved(page))?.cat?.scooped).toEqual([1])
})

test("Dạo nhà bằng phím, cần kéo, đổi hướng và gọi bé dậy", async ({ page, start }) => {
  const g = family(4)
  g.motion = true
  g.cat!.asleep = true
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  const stick = page.locator(".walk-stick")
  const box = (await stick.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y)
  await expect(stick).toHaveAttribute("data-held", "")
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(stick).not.toHaveAttribute("data-held", "")
  await page.mouse.up()
  await page.keyboard.down("w")
  await expect(button(page, "Gọi bé dậy")).toBeVisible()
  await page.keyboard.up("w")
  await button(page, "Gọi bé dậy").tap()
  await expect(button(page, "Vuốt má")).toBeVisible()
  await page.keyboard.press("m")
  await expect(page.locator(".walk-home")).toHaveAttribute("data-look", "false")
  await page.mouse.move(70, 160)
  await page.mouse.down()
  await page.mouse.move(245, 160, { steps: 4 })
  await page.mouse.up()
  await expect(button(page, "Đến bên bé")).toBeVisible()
  await button(page, "Đi tới Phòng ngủ").tap()
  await expect(button(page, "Cho bé ngủ")).toBeVisible()
  await button(page, "Đến bên bé").tap()
  await expect(button(page, "Vuốt má")).toBeVisible()
  await button(page, "‹ Góc chung").tap()
  await expect(stick).toHaveCount(0)
  expect((await saved(page))?.cat?.asleep).toBeFalsy()
})

test("Đo độ mượt khi chơi 3D rồi mở Cài đặt đọc kết quả trong thẻ", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  await start(g)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Cài đặt").tap()
  await button(page, "Đo độ mượt").tap()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await page.evaluate(async () => {
    for (let i = 0; i < 12; i++) await new Promise(requestAnimationFrame)
  })
  await button(page, "Cài đặt").tap()
  await expect(page.getByRole("status").filter({ hasText: "P95" })).toContainText(
    /Mèo trong phòng(?: \(nhẹ\))? · P95 .+ ms · \d+\/[1-9]\d* khoảng trên 50 ms/,
  )
  await expect(button(page, "Đo lại")).toBeEnabled()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await button(page, "Đo lại").tap()
  await button(page, "Nhà của bé").tap()
  await button(page, "Phòng sau").tap()
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Nhà bếp")
  await button(page, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await button(page, "Album").tap()
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Album kỷ niệm")
  await button(page, "Đóng").tap()
  await button(page, "Cài đặt").tap()
  const report = page.getByRole("status").filter({ hasText: "Vừa đo" })
  await expect(report).toContainText(/Vào nhà .*Đổi phòng .*Album .*Lần trước/)
  // Only the older run had animated room frames.
  await expect(report).not.toContainText(/Vừa đo.*Mèo trong phòng.*Lần trước/)
  await expect(report).toContainText(/Lần trước.*Mèo trong phòng/)
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(button(page, "Đo lại")).toBeEnabled()
  expect(
    await report.evaluate((el) => {
      const line = el.closest(".line")!
      return line.scrollWidth <= line.clientWidth
    }),
  ).toBe(true)
  await page.reload()
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Cài đặt")
  await expect(button(page, "Đo độ mượt")).toBeEnabled()
})

test("Đo riêng lúc phòng tự chuyển sang mức nhẹ", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  await start(g)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Cài đặt").tap()
  const measure = button(page, "Đo độ mượt")
  await expect(measure).toBeVisible()
  const now = await page.evaluate(() => Date.now())
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 500)
  await measure.press("Enter")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  // Simulate a series of slow displays, not a single pause or a busy loop.
  await page.clock.runFor(96)
  for (let i = 0; i < 24; i++) await page.clock.fastForward(100)
  await page.clock.resume()
  await button(page, "Cài đặt").tap()
  await expect(page.getByRole("status").filter({ hasText: "Vừa đo" })).toContainText(
    "Mèo trong phòng (nhẹ) · P95",
  )
})

test("Giả vờ ngủ 3D chỉ là động tác, bé vẫn chơi được sau khi nhắm mắt", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  g.cat!.lessons = { marks: { pretend: 2 }, choice: "pretend" }
  await start(g)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Chơi").tap()
  await button(page, "Dạy bé").tap()
  // Freeze the cue before dispatch. A slow GPU readback must not consume
  // the entire 1.5 s lesson before we can observe the upright pose.
  const now = await page.evaluate(() => Date.now())
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 400)
  await button(page, "Nói khẽ").press("Enter")
  const cat = page.locator(".lesson-mat .trick-cat")
  await expect(cat).toHaveAttribute("width", "224")
  const ears = () =>
    cat.evaluate((el: HTMLCanvasElement) => {
      const data = el.getContext("2d")!.getImageData(0, 0, 224, 224).data
      for (let i = 3; i < data.length; i += 4) if (data[i] > 128) return Math.floor(i / (224 * 4))
      return -1
    })
  const upright = await ears()
  expect(upright).toBeGreaterThanOrEqual(0)
  await page.clock.fastForward(1600)
  expect(await ears()).toBeGreaterThan(upright + 20)
  await page.clock.resume()
  await expect(button(page, "Diễn lại")).toBeVisible()
  await button(page, "Đóng").tap()
  await expect(button(page, "Cho ăn")).toBeEnabled()
  await expect(button(page, "Gọi bé dậy")).toHaveCount(0)
})

test("Bếp 3D giữ đạo cụ trong suốt khi đổi món, kéo vào nồi và tải lại", async ({
  page,
  start,
}) => {
  await start(family())
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Nhà của bé").tap()
  await button(page, "Phòng sau").tap()
  const item = page.locator(".hold-this canvas")
  await expect(item).toHaveAttribute("width", "112")
  await expect(page.locator(".place-here canvas")).toHaveAttribute("width", "112")
  await button(page, "Thịt gà").tap()
  await expect(page.locator(".hold-this.chicken")).toBeVisible()
  expect(
    await item.evaluate((el: HTMLCanvasElement) => {
      const ctx = el.getContext("2d")!
      return [ctx.getImageData(0, 0, 1, 1).data[3], ctx.getImageData(56, 56, 1, 1).data[3]]
    }),
  ).toEqual([0, 255])
  const a = (await item.boundingBox())!,
    b = (await page.locator(".place-here").boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 })
  await page.mouse.up()
  await expect(button(page, "Dọn bữa")).toBeVisible()
  await page.reload()
  await expect(page.locator(".hold-this.bowl canvas")).toHaveAttribute("width", "112")
})

test("Dạy xoay vòng 3D, hủy nét vẽ và diễn lại bằng bàn phím", async ({ page, start }) => {
  const g = family(1)
  g.motion = true
  g.mute = false
  g.cat!.lessons = { marks: { turn: 1 }, choice: "turn" }
  await start(g)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Chơi").tap()
  await button(page, "Dạy bé").tap()
  const field = page.locator(".lesson-field")
  await expect(field.locator(".lesson-mat > canvas:first-child")).toHaveAttribute("width", "720")
  const box = (await field.boundingBox())!
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.8, { steps: 5 })
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(button(page, "Xoay vòng, 1/3")).toBeVisible()
  await button(page, "Ra hiệu xoay").press("Enter")
  const cat = field.locator(".trick-cat")
  await expect(cat).toHaveAttribute("width", "224")
  const draws = await cat.evaluate(async (node: HTMLCanvasElement) => {
    const ctx = node.getContext("2d")!
    const draw = ctx.drawImage
    let count = 0
    ctx.drawImage = new Proxy(draw, {
      apply(target, receiver, args) {
        count++
        return Reflect.apply(target, receiver, args)
      },
    })
    try {
      for (let i = 0; i < 12; i++) await new Promise(requestAnimationFrame)
      return count
    } finally {
      ctx.drawImage = draw
    }
  })
  expect(draws).toBeGreaterThan(6)
  await button(page, "Ra hiệu xoay").tap()
  await expect(button(page, "Xoay vòng, 3/3")).toBeVisible()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await button(page, "Diễn lại").press("Enter")
  await expect(cat).toHaveAttribute("width", "224")
  await page.reload()
  await expect(button(page, "Xoay vòng, 3/3")).toBeVisible()
  expect((await saved(page))?.cat?.lessons?.marks.turn).toBe(3)
})

test("Đi hai vòng chỉ dựng sáu phông và trả bộ đệm khi đóng Nhà 3D", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  await start(g)
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype
    const create = gl.createBuffer
    const remove = gl.deleteBuffer
    const live = new Set<WebGLBuffer>()
    let backgrounds = 0
    gl.createBuffer = function () {
      const buffer = create.call(this)
      if (buffer) live.add(buffer)
      return buffer
    }
    gl.deleteBuffer = function (buffer) {
      if (buffer) live.delete(buffer)
      remove.call(this, buffer)
    }
    const ctx = CanvasRenderingContext2D.prototype
    ctx.drawImage = new Proxy(ctx.drawImage, {
      apply(target, receiver, args) {
        const [source] = args
        if (
          source instanceof HTMLCanvasElement &&
          source.width === 720 &&
          source.height === 432 &&
          !source.isConnected &&
          !receiver.canvas.isConnected
        )
          backgrounds++
        return Reflect.apply(target, receiver, args)
      },
    })
    Object.assign(window, { panelStats: () => ({ live: live.size, backgrounds }) })
  })
  await page.reload()
  const stats = () =>
    page.evaluate(() =>
      (
        window as typeof window & { panelStats: () => { live: number; backgrounds: number } }
      ).panelStats(),
    )
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  const home = (await stats()).live
  expect(home).toBeGreaterThan(0)
  // At home the two idle renders leave only their flattened backgrounds.
  await expect.poll(async () => (await stats()).backgrounds).toBe(2)
  expect((await stats()).live).toBe(home)
  await button(page, "Nhà của bé").tap()
  const titles = ["Nhà bếp", "Phòng ngủ", "Phòng tắm", "Ban công", "Sân vườn", "Phòng khách"]
  for (const title of [...titles, ...titles]) {
    await button(page, "Phòng sau").tap()
    await expect(page.getByRole("dialog")).toHaveAccessibleName(title)
  }
  expect((await stats()).backgrounds).toBe(titles.length)
  expect((await stats()).live).toBeGreaterThan(home)
  await button(page, "Đóng").tap()
  await expect.poll(async () => (await stats()).live).toBe(home)
  await button(page, "Nhà của bé").tap()
  await expect(page.locator(".house-scene .main-cat")).toBeVisible()
  await expect.poll(async () => (await stats()).live).toBeGreaterThan(home)
})

test("Mất gói 3D có thể tải lại để đón mèo", async ({ page }) => {
  const bundle = "**/assets/Game3D-*.js"
  await page.route(bundle, (route) => route.abort())
  await page.goto("/")
  await expect(page.getByRole("alert")).toContainText("Chưa tải được phòng 3D")
  await page.unroute(bundle)
  await button(page, "Thử lại").tap()
  await expect(page.locator(".opening")).toBeVisible()
  expect((await saved(page))?.cat).toBeNull()
})

test("Mất gói Home vẫn tải lại đúng bé và ngày chơi", async ({ page, baseURL }) => {
  const bundle = "**/assets/Home-*.js"
  const g = family(4)
  await page.context().setStorageState({
    cookies: [],
    origins: [{ origin: baseURL!, localStorage: [{ name: storageKey, value: JSON.stringify(g) }] }],
  })
  await page.route(bundle, (route) => route.abort())
  await page.goto("/")
  await expect(page.getByRole("alert")).toContainText("Chưa tải được phòng 3D")
  await page.unroute(bundle)
  await button(page, "Thử lại").tap()
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  expect(await saved(page)).toMatchObject({ day: 4, cat: { coat: "calico", name: "Bắp" } })
})

test("Nhà 3D vẽ liên tục khi mở bảng và đứng yên khi giảm chuyển động", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  await start(g)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Nhà của bé").tap()
  const actor = page.locator(".house-scene .main-cat")
  await expect(actor).toBeVisible()
  // Count paints against the browser clock, independent of the test machine's fps.
  const frames = () =>
    actor.evaluate(async (node) => {
      const ctx = (node as HTMLCanvasElement).getContext("2d")!
      const clear = ctx.clearRect
      let draws = 0
      ctx.clearRect = (...args) => {
        draws++
        clear.apply(ctx, args)
      }
      try {
        for (let i = 0; i < 12; i++) await new Promise(requestAnimationFrame)
        return draws
      } finally {
        ctx.clearRect = clear
      }
    })
  expect(await frames()).toBeGreaterThanOrEqual(10)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect.poll(frames).toBe(0)
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await expect.poll(frames).toBeGreaterThanOrEqual(10)
  const arrow = button(page, "Phòng sau")
  const top = (await arrow.boundingBox())!.y
  for (const title of [
    "Nhà bếp",
    "Phòng ngủ",
    "Phòng tắm",
    "Ban công",
    "Sân vườn",
    "Phòng khách",
  ]) {
    await arrow.tap()
    await expect(page.getByRole("dialog")).toHaveAccessibleName(title)
    expect((await arrow.boundingBox())!.y).toBeCloseTo(top, 0)
    await expect(page.locator(".house-bg")).toHaveAttribute("width", "720")
  }
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(actor).toBeInViewport()
  await page.reload()
  await expect(page.locator(".house-bg")).toBeVisible()
  await button(page, "Đóng").tap()
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
})

test("Liên kết thử cũ mở đúng bé và không chép đè dữ liệu", async ({ page, start }) => {
  const g = family(4)
  await start(g)
  const demoKey = "3d:" + storageKey
  const demo = JSON.stringify(family(1))
  await page.evaluate(([key, data]) => sessionStorage.setItem(key, data), [demoKey, demo])
  await page.goto("/?3d=1#meo")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  await expect(page).toHaveURL("/#meo")
  expect((await saved(page))?.day).toBe(4)
  expect(await page.evaluate((key) => sessionStorage.getItem(key), demoKey)).toBe(demo)
})

test("Phòng chính dùng 3D, giữ lượt kéo bóng khi mất WebGL", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  const assets: string[] = []
  page.on("request", (r) => assets.push(new URL(r.url()).pathname))
  await start(g)
  const canvas = page.locator(".modeled canvas:last-child")
  await expect(canvas).toBeVisible({ timeout: 10000 })
  expect(assets.some((f) => /\/three-.*\.js$/.test(f))).toBe(true)
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
  await button(page, "Cài đặt").tap()
  await expect(button(page, /Thử 3D|2D/)).toHaveCount(0)
  await expect(button(page, "Đo độ mượt")).toBeVisible()
  await button(page, "Đóng").tap()
  const copy = async () => (await saved(page))!
  expect((await copy()).cat!.coat).toBe("calico")
  const toy = page.locator(".floor-toy")
  const fling = async (cancel = false) => {
    const box = (await toy.boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(74, box.y - 50, { steps: 7 })
    await expect(toy).toHaveAttribute("data-air", "held")
    if (cancel) await page.keyboard.press("Escape")
    await page.mouse.up()
  }
  await fling(true)
  await expect(toy).not.toHaveAttribute("data-air", /.+/)
  expect((await copy()).cat!.house?.toys).toBeUndefined()
  await fling()
  await expect.poll(async () => (await copy()).cat!.house?.toys).toEqual([0])
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(toy).not.toHaveAttribute("data-air", /.+/)
  await page.reload()
  await expect(canvas).toBeVisible()
  expect((await copy()).cat!.house?.toys).toEqual([0])
  const before = await saved(page)
  await canvas.dispatchEvent("webglcontextlost")
  await expect(page.getByRole("alert")).toContainText("WebGL 2")
  await expect(canvas).toHaveCount(0)
  expect(await saved(page)).toEqual(before)
  await button(page, "Thử lại").tap()
  await expect(canvas).toBeVisible()
  expect((await saved(page))?.cat?.house?.toys).toEqual([0])
})

test("Phòng 3D nghỉ khi rời trang, nhận ngay lần gọi đầu sau khi trở lại", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.cat!.asleep = true
  g.motion = true
  await start(g)
  const canvas = page.locator(".modeled canvas:last-child")
  await expect(canvas).toBeVisible()
  const frames = await canvas.evaluate(async (el: HTMLCanvasElement) => {
    const gl = el.getContext("webgl2")!
    let count = 0
    const clear = gl.clear.bind(gl)
    gl.clear = (mask) => {
      count++
      clear(mask)
    }
    const wait = () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      )
    window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true }))
    await wait()
    const hidden = count
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }))
    window.dispatchEvent(new Event("pageshow"))
    await wait()
    gl.clear = clear
    return { hidden, resumed: count - hidden }
  })
  expect(frames.hidden).toBe(0)
  expect(frames.resumed).toBe(2)
  await button(page, "Gọi bé dậy").tap()
  await expect(button(page, "Chơi")).toBeEnabled()
  await expect(canvas).toBeVisible()
})

test("Len rơi xuống chỗ mới rồi bị chân bé đá khi đi ngang", async ({ page, start }) => {
  const g = family(4)
  g.motion = true
  g.cat!.eventDone = g.day
  await start(g)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  const toy = page.locator(".floor-toy")
  const at = async () => {
    const b = (await toy.boundingBox())!
    return b.x + b.width / 2
  }
  const original = await at()
  const box = (await toy.boundingBox())!
  await page.mouse.move(original, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(187, box.y - 148, { steps: 9 })
  await page.waitForTimeout(160)
  await page.mouse.up()
  await expect(toy).toHaveAttribute("data-air", "flying")
  await expect(toy).not.toHaveAttribute("data-air", /.+/)
  const rest = await at()
  expect(rest).toBeLessThan(original - 60)
  await page.waitForTimeout(240)
  expect(await at()).toBeCloseTo(rest, 0)
  await expect(page.locator(".pet.to-stroll.out")).toBeVisible({ timeout: 9000 })
  await expect.poll(at).toBeGreaterThan(rest + 45)
  const played = await page.evaluate(
    (k) => JSON.parse(localStorage.getItem(k)!).cat.house.toys,
    storageKey,
  )
  expect(played).toEqual([0])
})

test("Bữa đầu có mô hình dụng cụ, đổ hạt, thay nước và chạm bóng", async ({ page, start }) => {
  const g = family(0)
  await start(g)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await page.locator(".stat").first().tap()
  await expect(page.locator(".supper svg image")).toHaveCount(4)
  await expect(page.locator(".supper .cat-art")).toHaveAttribute("width", "224")
  const repaints = await page
    .locator(".modeled canvas:last-child")
    .evaluateHandle((el: HTMLCanvasElement) => {
      const gl = el.getContext("webgl2")!
      const clear = gl.clear.bind(gl)
      let count = 0
      gl.clear = (mask) => {
        count++
        clear(mask)
      }
      return { read: () => count, restore: () => (gl.clear = clear) }
    })
  await button(page, "Đổ hạt").tap()
  await button(page, "Thay nước").tap()
  await expect(page.locator(".supper")).toContainText("Nước mới")
  expect(await repaints.evaluate((counter) => counter.read())).toBe(0)
  await button(page, "Đóng").tap()
  await expect.poll(() => repaints.evaluate((counter) => counter.read())).toBeGreaterThan(0)
  await repaints.evaluate((counter) => {
    counter.restore()
  })
  await repaints.dispose()
  await page.locator(".floor-toy").tap()
  await expect(page.getByRole("dialog")).toContainText("Bóng len")
  expect((await saved(page))?.cat?.tasks).toEqual(expect.arrayContaining(["food", "water"]))
})

test("Chuyền bóng dùng cùng phòng 3D, có thể ném bằng phím và trở về phòng", async ({
  page,
  start,
}) => {
  await start(family(3))
  const layer = page.locator(".modeled canvas:first-child")
  await expect(layer).toBeVisible({ timeout: 10000 })
  const toy = page.locator(".floor-toy")
  const before = (await toy.boundingBox())!.x
  await toy.press("ArrowLeft")
  expect((await toy.boundingBox())!.x).toBeLessThan(before - 30)
  await button(page, "Chơi").tap()
  const dialog = page.getByRole("dialog")
  await button(dialog, "Trò chơi").tap()
  await button(dialog, "Chuyền bóng").tap()
  await expect(layer).toBeVisible()
  await expect(page.locator(".in-round .pet canvas")).toHaveAttribute("width", "224")
  await expect(page.locator(".in-round .pet canvas")).toHaveCSS("opacity", "1")
  await button(page, "Bắt đầu").tap()
  await page.setViewportSize({ width: 844, height: 390 })
  await button(page, "Đóng").tap()
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  await expect(page.locator(".pet canvas")).toHaveCSS("opacity", "0")
})

test("Thiếu WebGL hiện hướng dẫn và giữ nguyên bản lưu", async ({ page, start }) => {
  await start(family(1))
  const before = await saved(page)
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type === "webgl2" ? null : Reflect.apply(get, this, [type, ...args])
      },
    })
  })
  await page.reload()
  await expect(page.getByRole("alert")).toContainText("WebGL 2")
  await expect(button(page, "Thử lại")).toBeVisible()
  await expect(page.locator(".pet, .opening")).toHaveCount(0)
  expect(await saved(page)).toEqual(before)
})

test("Mệt thì giẫm khăn, cuộn mình rồi nhận gối mà không tự qua ngày", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  const c = g.cat!
  c.checkup = 3
  c.tasks = c.tasks.filter((t) => t !== "health")
  c.eventDone = g.day
  await start(g)
  await expect(page.locator(".dish-hit")).toBeVisible()
  await expect(page.locator(".to-nest .knead")).toBeVisible({ timeout: 9000 })
  await expect(page.locator(".to-nest .sleeping")).toBeVisible()
  await page.locator(".pet").tap()
  await button(page, "Đặt gối").press("Enter")
  await page.reload()
  await expect(page.locator(".rest-room")).toHaveAttribute("data-choice", "pillow")
  expect(await saved(page)).toMatchObject({
    day: g.day,
    coins: g.coins,
    cat: { nap: "pillow", checkup: 3, tasks: c.tasks },
  })
})

test("Bé đi tới giỏ, bật giảm chuyển động khi đang bước và chạm khung ảnh trên máy tính bảng", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  const cat = g.cat!
  cat.checkup = g.day
  cat.tasks = cat.tasks.filter((t) => t !== "health")
  cat.eventDone = g.day
  await start(g)
  const before = await saved(page)
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  const pet = page.locator(".pet")
  await expect(pet).toHaveClass(/to-nest/, { timeout: 9000 })
  await expect(pet).toHaveClass(/\bout\b/)
  await expect(pet).toHaveCSS("animation-timing-function", /cubic-bezier/)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(pet).not.toHaveClass(/roam/)
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.locator(".spot-frame").tap()
  await expect(page.getByRole("dialog")).toBeVisible()
  expect((await saved(page))?.cat?.tasks).toEqual(before?.cat?.tasks)
})
for (const [trait, trip, zone] of [
  ["timid", "sunbath", "chin"],
  ["close", "nuzzle", "cheek"],
  ["playful", "nudge", undefined],
] as const) {
  test("Bé tự chọn lúc rảnh trên thảm · " + trip, async ({ page, start }) => {
    const g = family(4)
    const cat = g.cat!
    cat.eventDone = g.day
    cat.bond = 30
    cat.habits = [trait, trait, trait]
    cat.house = { cheeks: [-1, -1, -1], toys: zone ? [] : [2, 1, 2] }
    g.motion = true
    delete cat.nextMealAt
    await page.clock.install({ time: new Date().setHours(12, 0, 0, 0) })
    await start(g)
    await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
    const before = (await saved(page))!.cat!
    const pet = page.locator(".pet.to-" + trip + ".stay")
    for (let i = 0; i < 30 && !(await pet.count()); i++) await page.clock.fastForward(1100)
    await expect(pet).toBeVisible()
    expect((await saved(page))?.cat?.house?.cuddles).toBeUndefined()
    if (zone) {
      await expect(pet).toHaveAccessibleName(zone === "chin" ? /sưởi nắng/ : /dụi má/)
      await pet.press("Enter")
      await expect(page.locator(".pet")).toHaveAttribute("data-rub", zone)
      await expect(page.getByRole("dialog")).toHaveCount(0)
      await page.reload()
      await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
      expect((await saved(page))?.cat?.house?.cuddles?.zones).toEqual([zone])
    } else {
      await expect(page.locator(".yarn[data-nudge]")).toHaveAccessibleName("Lá bay")
      await page.setViewportSize({ width: 844, height: 390 })
      await page.emulateMedia({ reducedMotion: "reduce" })
      await expect(page.locator(".pet")).not.toHaveClass(/roam/)
    }
    const after = (await saved(page))!.cat!
    expect(after.tasks).toEqual(before.tasks)
    expect(after.bond).toBe(before.bond)
    expect(after.house?.playedOn).toBe(before.house?.playedOn)
  })
}

test("Bé dạo tự do, không đuổi con trỏ, vỗ tay gọi bé về thảm", async ({ page, start }) => {
  const g = family(4)
  g.cat!.eventDone = g.day
  g.motion = true
  await start(g)
  const cat = page.locator(".pet")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  await expect(cat).not.toHaveClass(/roam/, { timeout: 4500 })
  const initial = (await cat.boundingBox())!
  await page.mouse.move(36, 440)
  await page.mouse.move(365, 391, { steps: 12 })
  await page.waitForTimeout(230)
  expect((await cat.boundingBox())!.x).toBeCloseTo(initial.x)
  expect(await cat.evaluate((el) => el.style.getPropertyValue("--follow"))).toBe("")
  await expect(cat).toHaveClass(/to-stroll/, { timeout: 9000 })
  await expect(cat).toHaveAttribute("data-hunt", "")
  await expect(cat).toHaveCSS("touch-action", "none")
  await expect(page.locator(".pet.to-stroll.stay")).toBeVisible()
  await expect(cat).toHaveAccessibleName("Lăn bóng với bé nhé?")
  const x = (await cat.boundingBox())!.x
  await button(page, "Vỗ tay gọi bé").tap()
  await expect(cat).toHaveAttribute("data-returning", "")
  await expect(cat).not.toHaveAttribute("data-hunt", "")
  await expect(page.getByRole("status").filter({ hasText: "Bắp ơi!" })).toBeVisible()
  await expect(cat).not.toHaveAttribute("data-returning", "")
  expect((await cat.boundingBox())!.x).toBeLessThan(x - 24)
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("Vuốt lông trực tiếp, hủy, dùng bàn phím và tải lại không trừ lượt chơi", async ({
  page,
  start,
}) => {
  const g = family(4)
  g.cat!.eventDone = g.day
  await start(g)
  const cat = page.locator(".pet")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  const before = await saved(page)
  const box = (await cat.boundingBox())!
  const rub = async () => {
    await page.mouse.move(box.x + box.width * 0.27, box.y + box.height * 0.32)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.61, box.y + box.height * 0.42, { steps: 9 })
    await expect(cat).toHaveAttribute("data-caress", /.+/)
  }
  await rub()
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(cat).not.toHaveAttribute("data-caress", /.+/)
  await rub()
  await page.mouse.up()
  await expect(page.getByText(/Rừ rừ… Bé dụi/)).toBeVisible()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await page.setViewportSize({ width: 740, height: 360 })
  await expect(cat).not.toHaveAttribute("data-caress", /.+/)
  await button(page, "Vuốt lông").press("Enter")
  await expect(cat).toHaveAttribute("data-caress", "0")
  await button(page, "Vỗ tay gọi bé").press("Space")
  await expect(cat).toHaveAttribute("data-called", "")
  await expect(cat).not.toHaveAttribute("data-returning", "")
  await page.reload()
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  await expect(cat).not.toHaveAttribute("data-called", "")
  expect((await saved(page))?.coins).toBe(before?.coins)
  expect((await saved(page))?.cat?.tasks).toEqual(g.cat!.tasks)
})

test("Dạo nhà xem chỉ số, mở hoạt động, quay lại đúng bếp và gãi tai", async ({ page, start }) => {
  const g = family(4)
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  const hud = page.getByRole("region", { name: "Trạng thái của bé" })
  await expect(hud.locator(".stat")).toHaveCount(4)
  const kitchen = button(page, "Đi tới Nhà bếp")
  await kitchen.tap()
  await expect(kitchen).toHaveAttribute("aria-pressed", "true")
  const menu = button(page, "Hoạt động")
  await menu.tap()
  const sheet = page.getByRole("dialog")
  await expect(button(sheet, "Các phòng")).toBeVisible()
  await expect(button(sheet, /Làm thêm/)).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(sheet).toHaveCount(0)
  await menu.tap()
  await button(sheet, "Nhật ký").tap()
  await expect(sheet).toHaveAttribute("data-panel", "book")
  await button(sheet, "Đóng").tap()
  await expect(kitchen).toHaveAttribute("aria-pressed", "true")
  await hud.locator(".stat").first().tap()
  await expect(sheet).toHaveAttribute("data-panel", "food")
  await button(sheet, "Đóng").tap()
  await menu.tap()
  await button(sheet, "Gãi tai").tap()
  await expect(button(page, "Vuốt má")).toBeVisible()
  await expect.poll(async () => (await saved(page))?.cat?.house?.cuddles?.zones).toContain("ear")
})

test("Dạo nhà rê qua bé không kéo tay hay dùng lược khi chưa nhấn", async ({ page, start }) => {
  const g = family(4)
  await page.setViewportSize({ width: 960, height: 560 })
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  await button(page, "Chải lông").tap()
  const scene = page.locator('.walk-home[data-phase="ready"] > canvas')
  await expect(scene).toBeVisible()
  await page.mouse.move(483, 232)
  await expect(scene).not.toHaveCSS("cursor", "none")
  const initial = await scene.screenshot()
  await page.mouse.move(533, 248, { steps: 4 })
  expect((await scene.screenshot()).equals(initial)).toBe(true)
  await button(page, "Cất").hover()
  await expect(scene).not.toHaveCSS("cursor", "none")
  await page.mouse.move(430, 230)
  await page.mouse.down()
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(scene).not.toHaveCSS("cursor", "none")
  expect((await saved(page))?.cat?.tasks).not.toContain("brush")
})

test("Dạo nhà trở về đúng phòng sau khi theo dấu chân Mực", async ({ page, start }) => {
  const g = withGift()
  delete g.cat!.postcard!.trail
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  const bedroom = button(page, "Đi tới Phòng ngủ")
  await bedroom.tap()
  await expect(bedroom).toHaveAttribute("aria-pressed", "true")
  await button(page, "Hoạt động").tap()
  await button(page, "Theo dấu chân Mực").tap()
  const trail = page.getByRole("region", { name: "Theo dấu chân Mực" })
  await button(trail, "Đóng").tap()
  await expect(bedroom).toHaveAttribute("aria-pressed", "true")
})

test("Dạo nhà mở tủ gỗ trực tiếp, kéo qua tủ chỉ xoay góc nhìn", async ({ page, start }) => {
  const g = family(4)
  await page.setViewportSize({ width: 960, height: 560 })
  await start(g)
  await button(page, /Vào nhà góc/).tap()
  await button(page, "Đến bên bé").tap()
  await expect(button(page, "Vuốt má")).toBeVisible()
  const room = page.locator(".walk-home > canvas")
  await page.mouse.move(180, 212)
  await page.mouse.down()
  await page.mouse.move(260, 217, { steps: 4 })
  await page.mouse.up()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await button(page, "Đi tới Phòng khách").tap()
  await room.tap({ position: { x: 180, y: 212 } })
  await expect(page.getByRole("dialog")).toHaveAttribute("data-panel", "explore")
  await expect.poll(async () => (await saved(page))?.cat?.room?.visit?.place).toBe("drawer")
})

test("Chuyến tàu giấy qua ba phòng, tiếp tục sau tải lại và giữ cả hai dấu", async ({ page, start }) => {
  await start(family(4))
  const enter = button(page, /Vào nhà góc/)
  const canvas = page.locator(".walk-home > canvas")
  const stage = async () => (await saved(page))?.cat?.railway?.stage
  async function find(label: RegExp, next: string, keyboard = false) {
    await button(page.getByRole("dialog"), label).tap()
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    if (keyboard) await page.keyboard.press("e")
    else await canvas.tap()
    await expect.poll(stage).toBe(next)
  }
  await enter.tap()
  await button(page, "Hoạt động").tap()
  await button(page, /Chuyến tàu giấy/).tap()
  await find(/Tìm vé/, "carton")
  await page.keyboard.press("j")
  await find(/Tìm hộp sữa/, "choose", true)
  await page.reload()
  await enter.tap()
  await canvas.waitFor()
  await page.keyboard.press("j")
  await find(/Tìm cá xanh/, "depart")
  for (const line of ["sea", "sky"]) {
    if (line === "sky") {
      await page.keyboard.press("j")
      await find(/Đi chuyến nữa/, "depart", true)
    }
    await page.keyboard.press("j")
    await find(/Tới đoàn tàu/, "home")
    await page.keyboard.press("j")
    await find(/Đến bên bé/, "done", true)
    expect((await saved(page))?.cat?.railway?.stamps.at(-1)).toBe(line)
  }
  await page.keyboard.press("j")
  await expect(page.locator(".rail-stamps [data-stamped]")).toHaveCount(2)
  await expect(button(page, "Đi chuyến nữa")).toHaveCount(0)
})

test("Dạo nhà dỗ bé, đặt chăn, lau vũng và dấu chân, đổi vị bữa phụ", async ({ page, start }) => {
  const g = family(4)
  const c = g.cat!
  c.missed = 2
  c.items.pate = 1
  c.floor = { day: g.day, spot: "rug", kind: "pee", step: "fresh" }
  c.refill = { round: 2, water: false, food: false }
  await start(g)
  const enter = button(page, /Vào nhà góc/)
  await enter.tap()
  const home = page.locator(".walk-home")
  const act = (name: string) => button(home, name).tap()
  await act("Thêm")
  await act("Pate")
  await act("Cho pate")
  await act("Chỗ nghỉ")
  await act("Trải chăn")
  await act("Lau sàn")
  await act("Thấm nước")
  await act("Lau khô")
  await act("Lau dấu chân")
  await expect.poll(async () => (await saved(page))?.cat?.floor?.prints).toEqual([1, 2])
  await page.reload()
  await enter.tap()
  await act("Dọn sàn")
  await page.setViewportSize({ width: 740, height: 375 })
  await act("Lau dấu chân")
  await act("Lau dấu chân")
  await act("Cho ăn")
  await act("Cá ngừ")
  await act("Đổ hạt")
  await act("Rót nước")
  await expect.poll(async () => (await saved(page))?.cat?.refill?.water).toBe(true)
  const end = await saved(page)
  expect(end?.cat?.taste?.first).toBe("chicken")
  expect(end?.cat?.floor?.prints).toEqual([])
  expect(end?.cat?.rest).toBe("blanket")
  expect(end?.coins).toBe(g.coins + 40) // Dỗ bé hoàn thành ngày, nhận quà dấu chân thứ năm.
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("Dạo nhà đổi trò, xoay máy và tải lại để đập tay tiếp", async ({ page, start }) => {
  const g = family(3)
  g.cat!.tasks = g.cat!.tasks.filter(t => t !== "play")
  await start(g)
  const hint = page.locator(".walk-use [role=status]")
  async function enter() {
    await button(page, /Vào nhà góc/).tap()
    await button(page, "Chơi").tap()
    await button(page, "Đập tay").tap()
    await expect(hint).toContainText("Bé giơ chân")
  }
  await enter()
  for (let i = 0; i < 3; i++) {
    if (i === 1) {
      await page.reload()
      await enter()
      await page.setViewportSize({ width: 844, height: 390 })
    }
    await expect(hint).toContainText(i + "/3")
    const left = (await hint.innerText()).includes("bên trái")
    await button(page, left ? "Trái" : "Phải").tap()
    if (!i) await expect(hint).toContainText("1/3")
  }
  await expect.poll(async () => (await saved(page))?.cat?.tasks).toContain("play")
  await button(page, "Chơi").tap()
  await button(page, "Đập tay").tap()
  await button(page, "Vồ bướm").tap()
  await expect(hint).toContainText("Vồ ngay!")
  await button(page, "Vồ bướm").tap()
  await expect(hint).toContainText("1/3")
  await button(page, "Cất").tap()
  await expect(hint).toHaveCount(0)
  await button(page, "Hoạt động").tap()
  await button(page.getByRole("dialog"), /Vồ bướm · 1\/3/).tap()
  await expect(hint).toContainText("1/3")
  await button(page, "Hoạt động").tap()
  await button(page.getByRole("dialog"), "Đóng").tap()
  await expect(hint).toContainText("1/3")
})
