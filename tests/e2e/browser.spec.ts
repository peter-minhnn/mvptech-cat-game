import { button, expect, family, saved, test } from "./game"

test("Trang mở đầu có thông tin tìm kiếm và hoãn tải các màn chơi", async ({ page, request, start }) => {
  const assets: string[] = []
  page.on("request", (r) => assets.push(new URL(r.url()).pathname))
  await start()
  await expect(page.getByRole("heading", { name: "Mèo Ơi!" })).toBeVisible()
  await expect(page).toHaveTitle(/Mèo Ơi!.*nuôi mèo/)
  await expect(page.locator("html")).toHaveAttribute("lang", "vi")
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /mèo/)
  await expect(page.locator('meta[name="robots"][content*="noindex" i]')).toHaveCount(0)
  const robots = await request.get("/robots.txt")
  expect(robots.status()).toBe(200)
  expect(robots.headers()["content-type"]).toContain("text/plain")
  const rules = await robots.text()
  expect(rules).toMatch(/^User-agent:\s*\*/im)
  expect(rules).not.toMatch(/^Disallow:[ \t]*\/\s*$/im)
  const lazy = () =>
    assets.filter((path) =>
      /\/(Onboarding|Home|Album|Bond|PlayRoom|PhoneCheck|Work|CareTools|GardenLetter|Journey|play|Training|DecorShop|DecorArt|NeighborsPanel|PorchArt|PostcardPanel|TrailRoom|TrailGift|DreamRoom|GardenRoom|GardenPlant|guestArt|GardenPhoto|DayHouse|Everyday|HouseStage|PorchHub|StreetArt)-.*\.js$/.test(
        path,
      ),
    )
  expect(lazy()).toEqual([])
  await button(page, "Lại gần").tap()
  await expect(page.getByRole("dialog")).toBeVisible()
  expect(lazy()).toEqual([expect.stringContaining("/Onboarding-")])
})

test("Gọi bé ngoài mưa bằng tay và bàn phím trước khi đón về", async ({ page, start }) => {
  const rooms: string[] = []
  page.on("request", (r) => {
    if (/\/Home-.*\.js$/.test(r.url())) rooms.push(r.url())
  })
  await page.setViewportSize({ width: 320, height: 568 })
  await start()
  const call = button(page, "Nghe bé mèo kêu")
  const story = page.locator(".speech p")
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  const target = await call.boundingBox()
  expect(target!.height).toBeGreaterThanOrEqual(44)
  await call.tap()
  await expect(story).toContainText("tai bé")
  await call.press("Enter")
  await expect(story).toContainText("chớp mắt theo")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await call.tap()
  await expect(story).toContainText("bàn chân")
  expect(await call.boundingBox()).toEqual(target)
  await expect(button(page, "Lại gần")).toBeInViewport({ ratio: 1 })
  await call.tap()
  await expect(call).toHaveText("Meo?")
  await button(page, "Lại gần").tap()
  await expect(page.getByRole("dialog")).toBeVisible()
  expect(rooms).toEqual([])
  expect((await saved(page))?.cat).toBeNull()
})

test("Mưa phủ màn hình, chạm để phát tiếng và nhớ lựa chọn tắt loa", async ({ page, start }) => {
  const sounds = new Set<string>()
  page.on("request", (r) => {
    const path = new URL(r.url()).pathname
    if (path.endsWith(".mp3")) sounds.add(path)
  })
  await start()
  const rain = page.locator(".rain")
  for (const [width, height] of [
    [320, 568],
    [844, 390],
    [1366, 768],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await expect(rain).toBeVisible()
    await expect.poll(() => rain.boundingBox()).toEqual({ x: 0, y: 0, width, height })
  }
  const call = button(page, "Nghe bé mèo kêu")
  await call.tap()
  await expect(button(page, "Tắt âm thanh")).toBeVisible()
  await expect.poll(() => [...sounds].sort()).toEqual(["/sounds/meow.mp3", "/sounds/rain.mp3"])
  await button(page, "Tắt âm thanh").tap()
  await button(page, "Cài đặt").tap()
  await page.getByRole("switch", { name: "Chuyển động" }).tap()
  await button(page.getByRole("dialog"), "Đóng").tap()
  await expect(rain).toHaveCount(0)
  sounds.clear()
  await page.reload()
  await expect(button(page, "Bật âm thanh")).toBeVisible()
  await expect(rain).toHaveCount(0)
  await call.tap()
  await expect(call).toHaveText("Meo?")
  expect(sounds.size).toBe(0)
  await button(page, "Bật âm thanh").tap()
  await expect(button(page, "Tắt âm thanh")).toBeVisible()
  await expect.poll(() => sounds.has("/sounds/meow.mp3")).toBe(true)
})

test("Cần câu dùng lại bé trong phòng, xoay ngang rồi quay lại vẫn giữ điểm", async ({
  page,
  start,
}) => {
  const g = family(3)
  g.motion = true
  g.mute = false
  await start(g)
  const cat = page.locator(".pet .cat-art")
  await expect(cat).toBeVisible()
  const original = await cat.elementHandle()
  await button(page, "Chơi").tap()
  await button(page.getByRole("dialog"), "Trò chơi").tap()
  await button(page.getByRole("dialog"), "Cần câu mèo").tap()
  const round = page.getByRole("region", { name: "Cần câu mèo" })
  await button(round, "Bắt đầu").tap()
  const board = button(round, /^Cần câu mèo\./)
  await board.tap({ position: { x: 293, y: 391 } })
  await expect(round.getByText("1 điểm", { exact: true })).toBeVisible()
  expect(await cat.evaluate((current, before) => current === before, original)).toBe(true)
  await page.setViewportSize({ width: 844, height: 390 })
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")))
  await expect(button(round, "Tiếp tục")).toBeVisible()
  const pause = (await saved(page))?.cat?.match
  expect(pause).toMatchObject({ mode: "wand", score: 1 })
  expect(pause!.elapsed).toBeGreaterThan(0)
  await page.reload()
  await expect(round.getByText("1 điểm", { exact: true })).toBeVisible()
  expect((await saved(page))?.cat?.match).toEqual(pause)
  await button(round, "Tiếp tục").tap()
  await expect(round.getByRole("status")).toContainText("sang trái")
  await board.tap({ position: { x: 175, y: 180 } })
  await expect(round.getByText("2 điểm", { exact: true })).toBeVisible()
})
