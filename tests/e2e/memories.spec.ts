import { adopt, advance, leave } from "../../src/game"
import { titles } from "../../src/trust"
import { button, expect, expectPng, family, friends, saved, test } from "./game"

for (const [at, first, second] of [
  [3, "Đưa tay ra", "Đợi bé lại gần"],
  [10, "Má phải", "Gãi cằm"],
  [14, "Xem bé hôm nay", "Chải lông"],
  [30, "Gõ cửa", "Gọi tên bé"],
  [100, "Đắp chăn", "Tắt đèn"],
] as const) {
  test("Tải lại giữa cảnh " + titles[at], async ({ page, start }) => {
    const g = family(at)
    // This checks a same-day reload, even if the test runs across midnight.
    await page.clock.setFixedTime(new Date())
    if (at === 10) {
      g.motion = true
      g.mute = false
    }
    await start(g)
    const dialog = page.getByRole("dialog")
    await button(page, "Gắn bó").tap()
    await button(dialog, new RegExp("^" + titles[at])).tap()
    await button(dialog, first).tap()
    await expect(button(dialog, second)).toBeVisible()
    await page.reload()
    await expect(dialog).toHaveAccessibleName(titles[at])
    await button(dialog, "Chạm tranh · " + second).tap()
    await expect(button(dialog, "Về với bé")).toBeVisible()
    await expect(dialog.getByRole("status")).toContainText("Bắp")
    if (at === 10) {
      await expect(dialog.getByRole("status")).toContainText("bên phải")
      await button(dialog, "Chơi lại").tap()
      await button(dialog, "Má trái").press("Enter")
      await button(dialog, second).press("Enter")
      await expect(dialog.getByRole("status")).toContainText("bên trái")
      expect((await saved(page))?.cat?.favoriteCheek).toBe("right")
    }
    await button(dialog, "Về với bé").tap()
    await button(page, "Nhật ký").tap()
    await expect(dialog.getByText(new RegExp(titles[at]))).toHaveCount(1)
    expect(await saved(page)).toMatchObject({
      coins: g.coins,
      cat: { stamps: at, bond: at, firsts: { [at]: at } },
    })
  })
}

test("Xuất thẻ 30 ngày khi đang treo ảnh đôi", async ({ page, start }) => {
  const g = family(30)
  g.cat!.pairPhotos = { close: 14 }
  g.cat!.room = { photos: {}, frame: "close", explored: [] }
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(dialog, "Xem thẻ").tap()
  await expect(dialog).toHaveAccessibleName("30 ngày bên Bắp")
  await expect(dialog).toContainText("30 lần")
  await expectPng(page, "Lưu thẻ", "meo-oi-30-ngay.png", 1140, 1300)
})

function newHome() {
  const g = family(30)
  const cat = g.cat!
  cat.choices = { 1: 1, 6: 0, 9: 1, 13: 1 }
  cat.habits = ["playful", "playful"]
  cat.pairPhotos = { close: 14 }
  cat.room = { photos: { butterfly: 1 }, frame: "close", explored: [] }
  leave(g, "home", "Cô Lan")
  advance(g, 14)
  adopt(g, 0, "Cam")
  g.cat!.pairPhotos = { foodie: 1 }
  return g
}

test("Đóng Nhật ký trong lúc tải ảnh không làm album bật lại", async ({ page, start }) => {
  const album = /\/Album-.*\.js$/
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route(album, async (route) => {
    await gate
    await route.continue()
  })
  await start(newHome())
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  const latest = button(dialog, "Ảnh mới nhất")
  try {
    await latest.tap()
    await expect(latest).toBeDisabled()
    await expect(button(dialog, "Đang mở…")).toBeDisabled()
    await button(dialog, "Đóng").tap()
    await expect(dialog).toHaveCount(0)
  } finally {
    release()
  }
  await button(page, "Nhật ký").tap()
  await expect(latest).toBeEnabled()
  await latest.tap()
  await expect(button(dialog, "Lật ảnh xem kỷ vật")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(latest).toBeVisible()
  expect((await saved(page))?.panels).toEqual(["book"])
})

test("Đổi tuần, lật ảnh và tải lại sau khi đã đón bé khác", async ({ page, start }) => {
  const g = newHome()
  await start(g)
  const dialog = page.getByRole("dialog")
  const card = dialog.getByRole("region", { name: "Ảnh từ nhà mới của Bắp" })
  const front = button(card, "Lật ảnh xem kỷ vật")
  const picture = () => front.locator("canvas").evaluate((c: HTMLCanvasElement) => c.toDataURL())
  await button(page, "Nhật ký").tap()
  await button(dialog, "Ảnh mới nhất").tap()
  await expect(card).toContainText("Tuần 2 / 2")
  await expect(card).toContainText("Cô Lan")
  await expect(button(dialog, "Tuần sau")).toBeDisabled()
  const latest = await picture()
  await button(dialog, "Tuần trước").press("Enter")
  await expect(card).toContainText("Tuần 1 / 2")
  await expect(button(dialog, "Tuần trước")).toBeDisabled()
  const first = await picture()
  expect(first === latest).toBe(false)
  await page.reload()
  await expect(card).toContainText("Tuần 1 / 2")
  expect((await picture()) === first).toBe(true)
  await front.tap()
  await expect(button(card, "Xem mặt trước")).toContainText("Nút áo")
  await expect(card).toContainText("Cá giấy thắt nơ xanh")
  await expectPng(page, "Lưu ảnh", "meo-oi-Bắp-tuan-1.png", 1024, 880)
  await button(dialog, "Tuần sau").tap()
  await expect(front).toBeVisible()
  expect((await picture()) === latest).toBe(true)
  await button(dialog, "Những ngày bên Bắp").tap()
  await expect(dialog).toContainText("Đã hứa cùng Bắp")
  await expect(dialog).toContainText("Bắp và Mực")
  await expect(button(dialog, /^Treo ảnh/)).toHaveCount(0)
  await button(dialog, "Cam").tap()
  await button(dialog, /^Treo ảnh/).tap()
  await expect(dialog).toHaveCount(0)
  const state = await saved(page)
  expect(state?.cat?.room?.frame).toBe("foodie")
  expect(state?.album).toEqual(g.album)
})

function illustratedAlbum() {
  const g = friends(3)
  g.cat!.house = {
    theatre: {
      cue: 6,
      lamp: 1,
      cards: [
        { scene: 0, day: 2, coat: "ginger", lamp: 1 },
        { scene: 3, day: 3, coat: "calico", lamp: 0, star: true },
      ],
    },
  }
  return g
}

test("Chỉ tải hai bộ ảnh đã có khi mở Album và không đợi gói Album", async ({ page, start }) => {
  const assets = new Set<string>()
  page.on("request", (request) => {
    const chunk = /\/assets\/(Album|FriendPhoto|TheatrePrint|three)-[\w-]+\.js$/.exec(request.url())
    if (chunk) assets.add(chunk[1])
  })
  await start(illustratedAlbum())
  await button(page, "Nhật ký").tap()
  await expect(button(page, "Album")).toBeVisible()
  expect(assets.size).toBe(0)
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route(/\/assets\/Album-[\w-]+\.js$/, async (route) => {
    await gate
    await route.continue()
  })
  try {
    await button(page, "Album").tap()
    await expect.poll(() => [...assets].sort()).toEqual(["Album", "FriendPhoto", "TheatrePrint"])
  } finally {
    release()
  }
  await expect(page.locator(".friend-album canvas")).toBeVisible()
  await expect(page.locator(".stage-card")).toBeVisible()
  expect(assets.has("three")).toBe(false)
})

for (const mode of ["Phòng 3D", "Liên kết cũ"]) {
  test(`Vuốt bưu thiếp và ảnh bạn, hủy khi xoay máy · ${mode}`, async ({ page, start }) => {
    const game = illustratedAlbum()
    game.motion = true
    await start(game)
    if (mode === "Liên kết cũ") await page.goto("/?3d=1")
    await button(page, "Nhật ký").tap()
    await button(page, "Album").tap()
    const card = page.locator(".print-book .photo-turn")
    const photo = page.locator(".friend-album .photo-turn")
    const names = page.locator('.friend-album [aria-label="Chọn bạn"] button')
    const drag = async (target: typeof card, distance: number, rotate = false) => {
      await target.scrollIntoViewIfNeeded()
      const box = (await target.boundingBox())!
      const x = box.x + box.width / 2
      const y = box.y + box.height / 2
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(x + distance * box.width, y, { steps: 5 })
      await expect(target).toHaveAttribute("data-pulling", "")
      if (rotate) {
        await page.setViewportSize({ width: 844, height: 390 })
        await expect(target).not.toHaveAttribute("data-pulling", "")
      }
      await page.mouse.up()
      await expect(target).not.toHaveAttribute("data-pulling", "")
    }
    await drag(card, -0.08)
    await expect(card).toHaveAccessibleName(/^Ảnh 1 trên 2/)
    await drag(card, -0.32)
    await expect(card.locator("canvas")).toHaveAccessibleName(/và Vá/)
    await card.press("ArrowLeft")
    await expect(card).toHaveAccessibleName(/^Ảnh 1 trên 2/)
    await drag(photo, -0.32)
    await expect(names.nth(1)).toHaveAttribute("aria-pressed", "true")
    await button(page, "Ghé thăm").tap()
    await expect(page.locator(".visit-print")).toBeVisible()
    await drag(photo, -0.32, true)
    await expect(names.nth(1)).toHaveAttribute("aria-pressed", "true")
    await page.emulateMedia({ reducedMotion: "reduce" })
    await photo.press("ArrowRight")
    await expect(names.nth(2)).toHaveAttribute("aria-pressed", "true")
    await expect(button(page, "Ghé thăm")).toHaveAttribute("aria-pressed", "true")
    await expect(photo.locator("canvas")).toHaveCSS("animation-name", "none")
    await page.reload()
    await expect(names.first()).toHaveAttribute("aria-pressed", "true")
    expect((await saved(page))!.cat!.regulars).toEqual(game.cat!.regulars)
  })
}

test("Đổi ảnh bạn và sân khấu 3D nhiều lần không lẫn hình, mở lại vẫn như cũ", async ({
  page,
  start,
}) => {
  await start(illustratedAlbum())
  await page.goto("/?3d=1")
  const album = async () => {
    await button(page, "Nhật ký").tap()
    await button(page, "Album").tap()
    await expect(page.locator(".friend-album canvas")).toBeVisible()
    await expect(page.locator(".stage-card")).toBeVisible()
  }
  await album()
  const read = () =>
    page.evaluate(() =>
      Array.from(
        document.querySelectorAll<HTMLCanvasElement>(".stage-card, .friend-album canvas"),
        (c) => c.toDataURL(),
      ),
    )
  const before = await read()
  const names = page.locator('.friend-album [aria-label="Chọn bạn"] button')
  const next = button(page, "Cảnh tiếp")
  for (let i = 1; i <= 6; i++) {
    await next.press("Enter")
    await names.nth(i % 3).press("Enter")
    const current = await read()
    expect(current[0] === before[0]).toBe(i % 2 === 0)
    expect(current[1] === before[1]).toBe(i % 3 === 0)
  }
  const buffers = await page.evaluateHandle(() => {
    const gl = WebGL2RenderingContext.prototype
    const create = gl.createBuffer
    const remove = gl.deleteBuffer
    let created = 0
    let deleted = 0
    gl.createBuffer = function () {
      created++
      return create.call(this)
    }
    gl.deleteBuffer = function (buffer) {
      deleted++
      remove.call(this, buffer)
    }
    return () => ({ created, deleted })
  })
  await button(page, "Đóng").tap()
  await expect.poll(() => buffers.evaluate((read) => read().deleted)).toBeGreaterThan(0)
  const created = await buffers.evaluate((read) => read().created)
  await album()
  expect((await read()).every((image, i) => image === before[i])).toBe(true)
  expect(await buffers.evaluate((read) => read().created)).toBe(created)
})

test("Vuốt ảnh tuần 3D, thả hụt, hủy rồi xem lại đúng ảnh đã vẽ", async ({ page, start }) => {
  const g = newHome()
  g.motion = true
  await start(g)
  await page.goto("/?3d=1")
  await expect(page.locator(".modeled canvas:last-child")).toBeVisible()
  await button(page, "Nhật ký").tap()
  await button(page, "Ảnh mới nhất").tap()
  const print = button(page, "Lật ảnh xem kỷ vật")
  const canvas = print.locator("canvas")
  await expect(canvas).toHaveAttribute("width", "720")
  const original = await canvas.elementHandle()
  const header = page.locator(".mail-head")
  const drag = async (distance: number, cancel = false) => {
    const box = (await print.boundingBox())!
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + distance * box.width, y, { steps: 5 })
    await expect(print).toHaveAttribute("data-pulling", "")
    if (cancel) await page.evaluate(() => window.dispatchEvent(new Event("pagehide")))
    await page.mouse.up()
    if (cancel) await page.evaluate(() => window.dispatchEvent(new Event("pageshow")))
    await expect(print).not.toHaveAttribute("data-pulling", "")
  }
  await drag(-0.3)
  await drag(0.09)
  await drag(0.3, true)
  await expect(header).toContainText("Tuần 2 / 2")
  await drag(0.3)
  await expect(header).toContainText("Tuần 1 / 2")
  await print.press("ArrowRight")
  await expect(header).toContainText("Tuần 2 / 2")
  expect(await canvas.evaluate((node, old) => node === old, original)).toBe(true)
  await print.tap()
  await button(page, "Xem mặt trước").tap()
  await page.reload()
  await expect(header).toContainText("Tuần 2 / 2")
})

test("Cả hai mặt ảnh và nút lưu vừa màn hình khi xoay máy", async ({ page, start }) => {
  await start(newHome())
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(dialog, "Ảnh mới nhất").tap()
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [390, 844],
    [414, 896],
    [568, 320],
    [667, 375],
    [844, 390],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    for (const action of ["Lật ảnh xem kỷ vật", "Xem mặt trước"]) {
      const print = button(dialog, action)
      await expect(print).toBeInViewport({ ratio: 0.99 })
      await expect(button(dialog, "Lưu ảnh")).toBeInViewport({ ratio: 0.99 })
      const fits = () =>
        dialog.evaluate((d) => {
          const footer = d.querySelector("footer")!.getBoundingClientRect()
          const card = d.querySelector(".new-mail")!.getBoundingClientRect()
          return (
            d.scrollWidth <= d.clientWidth + 1 &&
            card.bottom <= footer.top + 1 &&
            Math.abs(footer.bottom - d.getBoundingClientRect().bottom) <= 5
          )
        })
      await expect.poll(fits, { message: width + "×" + height + " · " + action }).toBe(true)
      await print.tap()
    }
  }
})
