import { button, expect, family, expectPng, saved, test } from "./game"

function chapter(branch = 0) {
  const g = family(1)
  const c = g.cat!
  g.day = c.greeted = c.eventDone = 32
  c.coat = "calico"
  c.house = {
    page: "va",
    look: "flower",
    camp: { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 },
    key: { days: [21, 22, 23, 24], choices: [1, 0, 1, 1] },
    chime: { days: [24, 25, 26, 27, 28], choices: [1, 1, 1, +(branch === 1), +(branch === 2)] },
  }
  return g
}

test("Nhật ký mở truyện, bữa phụ, kéo len và lưu ảnh hiên khi đã hết ca", async ({ page, start }) => {
  const g = chapter(2)
  g.shifts = g.limit
  await start(g)
  const tap = async (name: string) => button(page, name).tap()
  await tap("Nhật ký")
  await tap("Gặp Vá")
  await expect(page.locator(".weave-may")).toBeVisible()
  for (const name of [
    "Lăn bóng",
    "Lau nước",
    "Cạnh bé",
    "Trải khăn",
    "Đặt gần",
    "Đặt bát",
    "Nới dây",
    "Chặn cuộn",
    "Ghép vải",
  ])
    await tap(name)
  await expect(page.locator(".rug-miss")).toBeVisible()
  await page.reload()
  for (const name of [
    "Xanh biển",
    "Xoay",
    "Xoay",
    "Xoay",
    "Ghép vải",
    "Luồn chỉ",
    "Vuốt phẳng",
    "Ngoài hiên",
  ])
    await tap(name)
  await expectPng(page, "Lưu ảnh", "meo-oi-cung-va.png", 1440, 1032)
  const end = (await saved(page))!
  expect(end.cat?.house?.va).toMatchObject({
    step: 6,
    corner: 1,
    distance: 1,
    photo: { color: 1, spot: 1, coat: "calico", look: "flower" },
  })
  expect(end.coins).toBe(g.coins)
  expect(end.shifts).toBe(g.limit)
  await page.reload()
  await expect(button(page, "Lưu ảnh")).toBeVisible()
  await tap("Đóng")
  await tap("Nhật ký")
  await tap("Album")
  await expect(page.getByRole("img", { name: "Bắp và Vá • Xanh biển" })).toBeVisible()
  await expectPng(page, "Lưu ảnh cùng Vá", "meo-oi-cung-va.png", 1440, 1032)
})

test("Ca thường tạm nghỉ, mở lại rồi nhận 40 xu", async ({ page, start }) => {
  const g = family(1)
  await start(g)
  await button(page, /Đi làm thêm/).tap()
  await button(page, /Xưởng vá thảm/).tap()
  const patch = page.locator(".rug-grab")
  const aim = page.locator(".rug-dest")
  const from = (await patch.boundingBox())!,
    to = (await aim.boundingBox())!
  const drag = async () => {
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
    await page.mouse.down()
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 })
    const art = (await patch.locator("canvas").boundingBox())!
    expect(Math.abs(art.x + art.width / 2 - to.x - to.width / 2)).toBeLessThan(2)
    await page.mouse.up()
  }
  await drag()
  await expect(page.locator(".rug-miss")).toBeVisible()
  for (const name of ["Xoay", "Xoay"]) await button(page, name).tap()
  await drag()
  await expect(button(page, "Luồn chỉ")).toBeVisible()
  await button(page, "Tạm nghỉ").tap()
  await button(page, /Xưởng vá thảm · Tiếp tục/).tap()
  await expect(button(page, "Luồn chỉ")).toBeVisible()
  await page.reload()
  for (const name of ["Luồn chỉ", "Vuốt phẳng", "Nhận 40 xu"]) await button(page, name).tap()
  await expect(button(page, /Xưởng vá thảm · 40 xu/)).toBeVisible()
  const end = (await saved(page))!
  expect(end.coins).toBe(g.coins + 40)
  expect(end.shifts).toBe(1)
  expect(end.cat?.house?.mend).toBeUndefined()
})

test("Sợi len bám tay, thả hụt, hủy, xoay rồi chơi bằng phím", async ({ page, start }) => {
  const g = chapter(1)
  g.motion = true
  const state = { ...g, panels: ["house"] }
  await start(state)
  const item = page.locator(".rug-grab"),
    target = page.locator(".rug-dest")
  async function pull(part: number) {
    await expect(item).toBeVisible()
    const a = (await item.boundingBox())!,
      b = (await target.boundingBox())!
    const x = a.x + a.width / 2,
      y = a.y + a.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + (b.x - a.x) * part, y, { steps: 6 })
    await expect(item).toHaveAttribute("data-held", "")
  }
  await pull(0.45)
  await page.mouse.up()
  await expect(page.locator(".rug-miss")).toBeVisible()
  await page.waitForTimeout(260)
  await pull(1)
  await expect(target).toHaveAttribute("data-near", "")
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await page.waitForTimeout(260)
  await pull(1)
  await page.setViewportSize({ width: 844, height: 390 })
  await page.mouse.up()
  await expect(item).not.toHaveAttribute("data-held", "")
  expect((await saved(page))?.cat?.house?.va).toBeUndefined()
  await pull(1)
  await page.mouse.up()
  await expect(button(page, "Lau nước")).toBeVisible()
  await page.reload()
  await item.press("Enter")
  await expect(button(page, "Trải khăn")).toBeVisible()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await button(page, "Trải khăn").tap()
  await expect(page.locator(".rug-grab canvas")).toHaveCSS("rotate", "0deg")
  await button(page, "Đặt bát").tap()
  const cord = page.locator(".sewing-cord path")
  const initial = await cord.getAttribute("d")
  await pull(0.6)
  expect(await cord.getAttribute("d")).not.toBe(initial)
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(cord).toHaveAttribute("d", initial!)
  await expect(button(page, "Nới dây")).toBeVisible()
})

for (const day of [1, 120]) {
  test("Phản ứng khi hất bóng và bắt lại giữa đường ngày " + day, async ({ page, start }) => {
    const g = family(1)
    g.motion = true
    g.day = g.cat!.greeted = g.cat!.eventDone = day
    await page.clock.install()
    await start(g)
    const ball = page.locator(".floor-toy")
    await expect(ball).toBeVisible()
    await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 1600)))
    await ball.press("ArrowLeft")
    await page.clock.runFor(485)
    await expect(page.locator(day === 1 ? ".cat-art.pounce" : ".cat-art.lying")).toBeVisible()
    await page.clock.runFor(155)
    await expect(page.locator(day === 1 ? ".cat-art:is(.bat,.batLeft)" : ".cat-art.lying")).toBeVisible()
    const b = (await ball.boundingBox())!
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
    await page.mouse.down()
    await expect(ball).toHaveAttribute("data-air", "held")
    expect(Math.abs((await ball.boundingBox())!.x - b.x)).toBeLessThan(2)
    await page.keyboard.press("Escape")
    await page.mouse.up()
    await page.clock.runFor(335)
    await expect(ball).not.toHaveAttribute("data-air", /.+/)
    expect((await saved(page))?.cat?.house?.toys).toEqual([0])
  })
}

test("Trang thử tách lần mở Nhà đầu tiên khỏi lần mở lại", async ({ page, start }) => {
  await start(family())
  const before = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Đo mở Nhà · bật loa/).tap()
  for (let i = 0; i < 2; i++) {
    await button(page, "Nhà của bé").tap()
    await expect(button(page, "Cuộn giấy lại")).toBeVisible()
    await page.waitForTimeout(150)
    await button(page, "Đóng").tap()
  }
  await button(page, "Kết quả").tap()
  const rows = page.locator(".check-lines")
  await expect(rows).toContainText(/Mở Nhà lần đầu[\d,]+ ms/)
  await expect(rows).toContainText(/Mở lại · 1 lượt[\d,]+ ms/)
  expect(await saved(page)).toEqual(before)
})
