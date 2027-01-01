import { test, expect, button, family, saved } from "./game"
import { storageKey } from "../../src/save"

test("Đo độ mượt khi chơi 3D rồi mở Cài đặt đọc kết quả trong thẻ", async ({ page, start }) => {
  await start(family(3))
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await button(page, "Cài đặt").tap()
  await button(page, "Đo độ mượt").tap()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await page.evaluate(async () => {
    for (let i = 0; i < 12; i++) await new Promise(requestAnimationFrame)
  })
  await button(page, "Cài đặt").tap()
  await expect(page.getByRole("status").filter({ hasText: "P95" })).toContainText("trên 50 ms")
  await expect(button(page, "Đo lại")).toBeEnabled()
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

test("Giả vờ ngủ 3D chỉ là động tác, bé vẫn chơi được sau khi nhắm mắt", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  g.cat!.lessons = { marks: { pretend: 2 }, choice: "pretend" }
  await start(g)
  await page.goto("/?3d=1")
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
  await page.goto("/?3d=1")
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
  await page.goto("/?3d=1")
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
  expect((await saved(page))?.cat?.lessons?.marks.turn).toBe(1)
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
  const stats = () =>
    page.evaluate(() =>
      (
        window as typeof window & { panelStats: () => { live: number; backgrounds: number } }
      ).panelStats(),
    )
  await page.goto("/?3d=1")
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

test("Mất gói 3D vẫn có đường về bản chính", async ({ page }) => {
  await page.route("**/assets/Preview-*.js", (route) => route.abort())
  await page.goto("/?3d=1")
  await page.getByRole("link", { name: "Về bản chính" }).tap()
  await expect(page).toHaveURL("/")
  await expect(page.locator(".preview-room")).toHaveCount(0)
})

test("Nhà 3D vẽ liên tục khi mở bảng và đứng yên khi giảm chuyển động", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  await start(g)
  await page.goto("/?3d=1")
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

test("Chỉ tải WebGL trong bản sao 3D, kéo bóng và trở về 2D", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  const assets: string[] = []
  page.on("request", (r) => assets.push(new URL(r.url()).pathname))
  await start(g)
  await button(page, "Cài đặt").tap()
  const engine = () => assets.some((f) => /\/three-.*\.js$/.test(f))
  await expect(button(page, "Thử 3D")).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
  expect(engine()).toBe(false)
  const before = await saved(page)
  await button(page, "Thử 3D").tap()
  const canvas = page.locator(".modeled canvas:last-child")
  await expect(canvas).toBeVisible({ timeout: 10000 })
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex")
  expect(engine()).toBe(true)
  const copy = () =>
    page.evaluate((k) => JSON.parse(sessionStorage.getItem("3d:" + k)!), storageKey)
  expect((await copy()).cat.coat).toBe("calico")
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
  expect((await copy()).cat.house?.toys).toBeUndefined()
  await fling()
  await expect.poll(async () => (await copy()).cat.house?.toys).toEqual([0])
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(toy).not.toHaveAttribute("data-air", /.+/)
  await page.reload()
  await expect(canvas).toBeVisible()
  expect((await copy()).cat.house.toys).toEqual([0])
  await canvas.dispatchEvent("webglcontextlost")
  await expect(page.locator(".model-warning")).toBeVisible()
  await expect(page.locator(".pet canvas")).toBeVisible()
  await expect(canvas).toHaveCount(0)
  expect(await saved(page)).toEqual(before)
  await page.getByRole("link", { name: "Về bản chính" }).tap()
  await expect(page.getByRole("dialog")).toContainText("Cài đặt")
  expect(await saved(page)).toEqual(before)
})

test("Phòng 3D nghỉ khi rời trang, nhận ngay lần gọi đầu sau khi trở lại", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.cat!.asleep = true
  g.motion = true
  await start(g)
  await page.goto("/?3d=1")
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
  await page.goto("/?3d=1")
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
    (k) => JSON.parse(sessionStorage.getItem("3d:" + k)!).cat.house.toys,
    storageKey,
  )
  expect(played).toEqual([0])
})

test("Bữa đầu có mô hình dụng cụ, đổ hạt, thay nước và chạm bóng", async ({ page, start }) => {
  const g = family(0)
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible({ timeout: 10000 })
  await page.locator(".stat").first().tap()
  await expect(page.locator(".supper svg image")).toHaveCount(4)
  await expect(page.locator(".supper .cat-art")).toHaveAttribute("width", "224")
  await button(page, "Đổ hạt").tap()
  await button(page, "Thay nước").tap()
  await expect(page.locator(".supper")).toContainText("Nước mới")
  await button(page, "Đóng").tap()
  await page.locator(".floor-toy").tap()
  await expect(page.getByRole("dialog")).toContainText("Bóng len")
  expect(await saved(page)).toMatchObject({ day: 1, cat: { tasks: [] } })
})

test("Chuyền bóng dùng cùng phòng 3D, có thể ném bằng phím và trở về phòng", async ({
  page,
  start,
}) => {
  await start(family(3))
  await page.goto("/?3d=1")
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

test("Thiếu WebGL vẫn có mèo pixel và các thao tác, giữ bản lưu riêng", async ({ page, start }) => {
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
  await page.goto("/?3d=1")
  await expect(page.locator(".model-warning")).toBeVisible()
  await expect(page.locator(".pet canvas")).toBeVisible()
  await button(page, "Cài đặt").tap()
  await expect(page.getByRole("dialog")).not.toContainText("Độ mượt 3D")
  await button(page, "Đóng").tap()
  await page.locator(".dish-hit").tap()
  await expect(page.getByRole("dialog")).toContainText("Giờ ăn")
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
  await page.goto("/?3d=1")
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
  expect(await saved(page)).toEqual(before)
})
test("Bé dạo tự do, không đuổi con trỏ, vỗ tay gọi bé về thảm", async ({ page, start }) => {
  const g = family(4)
  g.cat!.eventDone = g.day
  g.motion = true
  await start(g)
  await page.goto("/?3d=1")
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
  await page.goto("/?3d=1")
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
  expect(await saved(page)).toEqual(before)
  expect(
    await page.evaluate(
      (k) => JSON.parse(sessionStorage.getItem("3d:" + k)!).cat.tasks,
      storageKey,
    ),
  ).toEqual(g.cat!.tasks)
})
