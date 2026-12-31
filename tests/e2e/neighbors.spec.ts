import { button, expect, expectPng, family, saved, test } from "./game"

test("Escape khi đang tải truyện đóng đúng nhật ký và không mở lại khi có mạng", async ({
  page,
  start,
}) => {
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  const pattern = /\/NeighborsPanel-.*\.js$/
  await page.route(pattern, async (route) => {
    await gate
    await route.continue()
  })
  await start(family(7))
  const dialog = page.getByRole("dialog")
  try {
    await button(page, "Nhật ký").tap()
    await Promise.all([page.waitForRequest(pattern), button(dialog, "Gặp bạn").tap()])
    await expect(button(dialog, "Đang mở…")).toBeDisabled()
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  } finally {
    release()
  }
  await button(page, "Bạn bên cửa sổ").tap()
  await expect(dialog).toHaveAccessibleName("Bạn bên cửa sổ")
  expect((await saved(page))?.panels).toEqual(["neighbors"])
})

test("Phong bì ngày 7, gọi Mây, chọn bằng bàn phím và đọc lại qua nhật ký", async ({ page, start }) => {
  const g = family(7)
  const files: string[] = []
  page.on("request", (r) => {
    if (/\/(NeighborsPanel|PorchArt)-.*\.js$/.test(r.url())) files.push(r.url())
  })
  await start(g)
  const dialog = page.getByRole("dialog")
  const envelope = button(page, "Bạn bên cửa sổ")
  await expect(envelope).toBeVisible()
  expect(files).toHaveLength(0)
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [932, 430],
    [740, 360],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    for (const name of ["Cửa sổ", "Bạn bên cửa sổ", "Khung ảnh"]) {
      await expect
        .poll(() =>
          button(page, name).evaluate((el) => {
            const rect = el.getBoundingClientRect()
            return el.contains(
              document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2),
            )
          }),
        )
        .toBe(true)
    }
  }
  await envelope.tap()
  await expect(dialog).toHaveAccessibleName("Bạn bên cửa sổ")
  expect(files).toHaveLength(2)
  await expect(dialog.locator(".porch .cat-art")).toHaveCount(2)
  await button(dialog, "Gọi Mây").tap()
  await expect(dialog.getByRole("status")).toContainText("rón rén")
  expect((await saved(page))?.cat?.neighbors).toBeUndefined()
  await button(dialog, "Đẩy chiếc lá").press("Enter")
  await expect(dialog.getByRole("status")).toContainText("Một bàn chân xám")
  const before = await saved(page)
  expect(before?.cat?.neighbors).toEqual([{ day: 7, answer: 1 }])
  expect(before?.coins).toBe(g.coins)
  await page.reload()
  await expect(dialog.getByRole("status")).toContainText("Hẹn gặp lại ngày mai")
  await button(dialog, "Xem lại lời chào").press("Space")
  await expect(dialog).toContainText("Mực nhắn")
  await button(dialog, "Về với bé").tap()
  await expect(envelope).toHaveCount(0)
  await button(page, "Nhật ký").tap()
  await button(dialog.locator(".line").filter({ hasText: "Bạn bên cửa sổ" }), "Xem lại").tap()
  await expect(dialog).toHaveAccessibleName("Bạn bên cửa sổ")
  await expect(dialog).toContainText("Một bàn chân xám")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveAccessibleName("Nhật ký của Bắp")
  expect((await saved(page))?.cat).toEqual(before?.cat)
})

test("Từ cửa sổ, Mây nhớ lá lần trước, không mất vị trí đang tìm hay lượt với Mực", async ({
  page,
  start,
}) => {
  const g = family(10)
  g.cat!.neighbors = [{ day: 7, answer: 1 }]
  g.cat!.pairGame = { trait: "playful", step: 1 }
  g.cat!.pairPhotos = { close: 7 }
  g.cat!.room = { explored: [], photos: {}, frame: "close" }
  g.motion = true
  g.mute = false
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Cửa sổ").tap()
  await dialog.locator(".find-clue").tap()
  await button(dialog, "Bạn bên cửa sổ").tap()
  await expect(dialog).toContainText("chiếc lá lần trước")
  await button(dialog, "Lần trước").tap()
  await expect(dialog).toContainText("Một bàn chân xám")
  await button(dialog, "Tiếp theo").tap()
  await button(dialog, "Cắt sao").tap()
  await expect(dialog).toContainText("Ngôi sao đầu tiên")
  await page.reload()
  await button(dialog, "Trở lại").tap()
  await expect(dialog.locator(".find-clue")).toHaveAccessibleName(/2\/3/)
  const cat = (await saved(page))?.cat
  expect(cat?.neighbors).toEqual([
    { day: 7, answer: 1 },
    { day: 10, answer: 0 },
  ])
  expect(cat?.pairGame).toEqual(g.cat?.pairGame)
  expect(cat?.pairPhotos).toEqual(g.cat?.pairPhotos)
  expect(cat?.room?.frame).toBe("close")
})

test("Đêm hội giữ ba kỷ vật và xuất ảnh bốn bé ngay cả khi chưa có ảnh đôi", async ({ page, start }) => {
  const g = family(13)
  g.cat!.neighbors = ([1, 0, 0, 1, 0, 0] as const).map((answer, i) => ({ day: 7 + i, answer }))
  g.cat!.coat = "siamese"
  await start(g)
  await button(page, "Bạn bên cửa sổ").tap()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toContainText("Mây treo ngôi sao, Tép buộc chiếc nơ, Nếp nâng cá giấy")
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [667, 375],
    [844, 390],
    [1280, 720],
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await expect
      .poll(() =>
        dialog.evaluate((el) => {
          const footer = el.querySelector("footer")!.getBoundingClientRect()
          const story = el.querySelector(".visit-story")!.getBoundingClientRect()
          return (
            el.scrollWidth === el.clientWidth &&
            story.bottom <= footer.top &&
            Math.abs(footer.bottom - el.getBoundingClientRect().bottom) < 2
          )
        }),
      )
      .toBe(true)
  }
  await button(dialog, "Biển đêm").tap()
  await expect(dialog).toContainText("Đã lưu ảnh vào album")
  const frame = await dialog
    .locator(".porch .picture")
    .evaluate((el: HTMLCanvasElement) => el.toDataURL())
  await button(dialog, "Album").tap()
  await expect(dialog).toHaveAccessibleName("Album kỷ niệm")
  await page.reload()
  const print = dialog.locator(".festival-print canvas")
  await expect(print).toBeVisible()
  expect(await print.evaluate((el: HTMLCanvasElement) => el.toDataURL())).toBe(frame)
  await expectPng(page, "Lưu ảnh đêm hội", "meo-oi-dem-hoi-13.png", 1440, 816)
  await button(dialog, "Đóng").tap()
  await expect(button(page, "Bạn bên cửa sổ")).toHaveCount(0)
  expect((await saved(page))?.cat?.neighbors).toHaveLength(7)
})

test("Lời mời và ảnh của bản thử, cảnh đo trên điện thoại tách khỏi bản chính", async ({
  page,
  start,
}) => {
  const g = family(6)
  await start(g)
  await expect(button(page, "Cửa sổ")).toBeVisible()
  await expect(button(page, "Bạn bên cửa sổ")).toHaveCount(0)
  const dialog = page.getByRole("dialog")
  await button(page, "Cài đặt").tap()
  const main = await saved(page)
  await dialog.getByRole("switch", { name: "Chơi thử nhiều ngày" }).tap()
  await button(dialog, "Sang ngày mới").tap()
  await expect(dialog).toHaveAccessibleName("Bản thử · Chuyển ngày")
  await button(dialog, "Sang ngày mới").tap()
  await button(dialog, "Mở cửa vào nhà").tap()
  await expect(dialog).toHaveAccessibleName("Lá thư có vết răng")
  await button(dialog, "Đóng").tap()
  await button(page, "Bạn bên cửa sổ").tap()
  await button(dialog, "Chớp mắt").tap()
  await expect(dialog).toContainText("Mây cũng chớp")
  const trial = await saved(page, true)
  expect(trial?.cat?.neighbors).toEqual([{ day: 7, answer: 0 }])
  await page.goto("/?kiemtra=1")
  await button(page, /Bạn bên cửa sổ/).tap()
  await expect(dialog).toContainText("chiếc lá lần trước")
  await button(dialog, "Cắt lá").tap()
  await button(dialog, "Về với bé").tap()
  await button(page, "Kết quả").tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page)).toEqual(main)
  expect(await saved(page, true)).toEqual(trial)
})
