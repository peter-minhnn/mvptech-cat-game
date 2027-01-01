import { button, expect, family, saved, test } from "./game"

function readyToPlay() {
  const g = family(10)
  g.motion = true
  const c = g.cat!
  c.eventDone = g.day
  c.tasks = c.tasks.filter((t) => t !== "play")
  return g
}

test("Bé tìm tô, đợi thay nước rồi mới chuyền bóng", async ({ page, start }) => {
  const g = readyToPlay()
  g.cat!.refill = { round: 2, food: false, water: false }
  delete g.cat!.nextMealAt
  await page.setViewportSize({ width: 320, height: 568 })
  await page.clock.install()
  await start(g)
  const dish = page.locator(".dish-hit")
  const cat = page.locator(".pet.to-bowl.stay")
  const d = page.getByRole("dialog")
  await expect(dish).toBeVisible()
  await page.clock.runFor(5600)
  await expect(cat.locator(".hungry")).toBeVisible()
  const rug = (await page.locator(".rug").boundingBox())!
  const bowl = (await dish.boundingBox())!
  expect(rug.width).toBeGreaterThan(bowl.width * 3)
  expect(bowl.y + bowl.height).toBeLessThan((await page.locator(".dock").boundingBox())!.y)
  await dish.tap()
  await button(d, "Đổ hạt").tap()
  await button(d, "Đóng").tap()
  await expect(dish).toHaveAccessibleName("Tô nước của bé")
  await page.clock.runFor(3000)
  await expect(cat.locator(".thirsty")).toBeVisible()
  await cat.press("Enter")
  await button(d, "Bình nước").tap()
  await button(d, "Đóng").tap()
  await page.clock.runFor(3000)
  await expect(page.locator(".pet.to-nudge.stay")).toBeVisible()
  await expect(button(page, "Bụng 100")).toBeVisible()
  await page.clock.runFor(5000)
  expect((await saved(page))?.cat?.house?.playedOn).toBeUndefined()
  await expect(page.locator(".pet.to-nudge")).toHaveCount(0)
})

test("Bắt bóng bé vừa đẩy, hủy, thả hụt và xoay máy không ghi nhận lượt", async ({
  page,
  start,
}) => {
  const g = readyToPlay()
  await start(g)
  const toy = page.locator(".floor-toy")
  const rolling = page.locator(".floor-toy[data-nudge]")
  const held = async () => {
    await expect(rolling).toBeVisible({ timeout: 9000 })
    await expect.poll(async () => (await toy.boundingBox())!.x).toBeLessThan(142)
    const rect = (await toy.boundingBox())!
    const bowl = (await page.locator(".dish-hit").boundingBox())!
    expect(rect.x).toBeGreaterThan(bowl.x + bowl.width)
    const x = rect.x + rect.width / 2,
      y = rect.y + rect.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    const caught = (await toy.boundingBox())!
    expect(Math.abs(caught.x - rect.x)).toBeLessThan(32)
    await expect(toy.locator("span")).toHaveAttribute("style", /rotate\(-/)
    await page.mouse.move(201, y - 76, { steps: 5 })
    await expect(toy).toHaveAttribute("data-air", "held")
  }
  await held()
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(toy).not.toHaveAttribute("data-air", /.+/)
  const miss = (await toy.boundingBox())!
  await page.mouse.move(miss.x + 20, miss.y + 20)
  await page.mouse.down()
  await page.mouse.move(150, 35, { steps: 6 })
  await page.mouse.up()
  await expect(toy).not.toHaveAttribute("data-air", /.+/)
  expect((await saved(page))?.cat?.house?.toys).toBeUndefined()
  await page.reload()
  await held()
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(toy).not.toHaveAttribute("data-air", /.+/)
  await page.mouse.up()
  expect((await saved(page))?.cat?.house?.toys).toBeUndefined()
  await toy.press("ArrowLeft")
  await page.reload()
  await expect(toy).toBeVisible()
  expect((await saved(page))?.cat?.house?.toys).toEqual([0])
})

test("Bé chọn lá hay chơi, chạm chuyền lại một lần rồi trả bóng về thảm", async ({
  page,
  start,
}) => {
  const g = readyToPlay()
  g.cat!.house = { toy: 0, toys: [2, 1, 2] }
  await page.clock.install()
  await start(g)
  const toy = page.locator(".floor-toy")
  await expect(toy).toBeVisible()
  await page.clock.runFor(5600)
  await expect(toy).toHaveAccessibleName("Lá bay")
  await toy.tap()
  await page.clock.runFor(1600)
  await expect(toy).toHaveAccessibleName("Bóng len")
  const c = (await saved(page))?.cat
  expect(c?.house?.toys).toEqual([2, 1, 2, 2])
  expect(c?.house?.playedOn).toBe(10)
  expect(c?.tasks).not.toContain("play")
})

test("Giảm chuyển động vẫn chăm bé qua tô và dùng phím chơi trên thảm", async ({ page, start }) => {
  const g = readyToPlay()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.clock.install()
  await start(g)
  await expect(page.locator(".pet")).toBeVisible()
  await page.clock.runFor(6100)
  await expect(page.locator(".pet.roam, .floor-toy[data-nudge]")).toHaveCount(0)
  await button(page, "Tô ăn của bé").press("Enter")
  await button(page.getByRole("dialog"), "Đóng").tap()
  await page.locator(".floor-toy").press("ArrowRight")
  expect((await saved(page))?.cat?.house?.toys).toEqual([0])
})

test("Bé dẫn tới khay, chờ xúc xong rồi mới rủ chơi", async ({ page, start }) => {
  const g = readyToPlay()
  g.cat!.tasks = g.cat!.tasks.filter((task) => task !== "litter")
  await page.clock.install()
  await page.setViewportSize({ width: 320, height: 568 })
  await start(g)
  const tray = button(page, "Khay cát của bé")
  const d = page.getByRole("dialog")
  await expect(tray).toBeVisible()
  await expect(page.locator(".dish-hit, .floor-spot")).toHaveCount(0)
  const hasDust = () =>
    page.locator(".pet canvas").evaluate((el) => {
      const canvas = el as HTMLCanvasElement
      const { data } = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height)
      // Look for the same clay pigment on the coat across pose changes.
      for (let i = 0; i < data.length; i += 4)
        if (data[i] === 0xb6 && data[i + 1] === 0x77 && data[i + 2] === 0x4e) return true
      return false
    })
  await page.clock.runFor(500)
  await expect(page.locator(".pet.to-welcome")).toHaveAccessibleDescription(/Lông dính bụi/)
  expect(await hasDust()).toBe(true)
  await page.clock.runFor(3400)
  await expect(page.locator(".pet .walking")).toBeVisible()
  expect(await hasDust()).toBe(true)
  await page.clock.runFor(1700)
  const cat = page.locator(".pet.to-tray.stay")
  await expect(cat).toHaveAccessibleName(/Bé khều khay cát/)
  await cat.press("Enter")
  await button(d, "Xúc cát 1").tap()
  await button(d, "Đóng").tap()
  await expect(tray).toHaveAccessibleDescription("Còn 2 cục cát")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.reload()
  await expect(tray).toHaveAccessibleDescription("Còn 2 cục cát")
  await page.clock.fastForward(17000)
  await expect(page.locator(".pet.roam, .floor-spot")).toHaveCount(0)
  expect((await saved(page))?.cat?.floor).toBeUndefined()
  await page.setViewportSize({ width: 568, height: 320 })
  await tray.tap()
  await button(d, "Xúc cát 2").tap()
  await button(d, "Xúc cát 3").tap()
  await button(d, "Đóng").tap()
  await expect(tray).toHaveCount(0)
  await expect.poll(hasDust).toBe(false)
  await expect(page.locator(".dish-hit")).toBeVisible()
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.clock.runFor(5500)
  await expect(page.locator(".pet.to-nudge.stay")).toBeVisible()
})

test("Khay 3D đổi hình sau khi xúc và giữ nguyên bản lưu pixel", async ({ page, start }) => {
  const g = readyToPlay()
  g.motion = false
  g.cat!.tasks = g.cat!.tasks.filter((task) => task !== "litter")
  await start(g)
  const before = await saved(page)
  await page.goto("/?3d=1")
  const tray = button(page, "Khay cát của bé")
  const image = tray.locator(".sand-art")
  const snapshot = () => image.evaluate((el) => (el as HTMLCanvasElement).toDataURL())
  await expect(image).toBeVisible()
  await expect(tray.locator("svg")).toBeHidden()
  const full = await snapshot()
  await tray.press("Enter")
  const d = page.getByRole("dialog")
  await button(d, "Xúc cát 1").tap()
  await button(d, "Đóng").tap()
  await expect.poll(snapshot).not.toBe(full)
  await page.reload()
  await expect(tray).toHaveAccessibleDescription("Còn 2 cục cát")
  expect(await saved(page)).toEqual(before)
})

test("Ba cảnh Bé dẫn đường trên điện thoại giữ nguyên bản lưu chính", async ({ page, start }) => {
  await start(family(1))
  const before = await saved(page)
  await page.clock.install()
  for (const [name, trip] of [
    ["Bé dẫn đường", "bowl"],
    ["Bé chuyền bóng", "nudge"],
    ["Bé tìm khay cát", "tray"],
  ]) {
    await page.goto("/?kiemtra=1")
    await button(page, new RegExp("^" + name)).tap()
    await expect(page.locator(trip === "tray" ? ".tray-hit" : ".dish-hit")).toBeVisible()
    await page.clock.runFor(5600)
    await expect(page.locator(".pet.to-" + trip + ".stay")).toBeVisible()
    if (trip === "nudge") await page.locator(".floor-toy").press("Enter")
    await button(page, "Kết quả").tap()
    expect(await saved(page)).toEqual(before)
  }
})
