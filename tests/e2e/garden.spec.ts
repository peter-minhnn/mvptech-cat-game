import { advance, care, type Game } from "../../src/game"
import { storageKey } from "../../src/save"
import { button, expect, expectPng, family, saved, test, withGift } from "./game"
import { plantSeed, water } from "../../src/gardenGame"

const title = "Vườn sao bên cửa sổ"
function nextMorning(g: Game, first: 0 | 1) {
  const c = g.cat!
  c.asleep = true
  c.dream = { night: g.day, first, step: 3 }
  advance(g, 1)
  c.greeted = c.eventDone = g.day
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
}

test("Vườn 3D dùng chậu trong suốt và giữ giọt sương khi tải lại", async ({ page, start }) => {
  const g = withGift()
  nextMorning(g, 0)
  await start(g)
  await page.goto("/?3d=1")
  await button(page, title).tap()
  const d = page.getByRole("dialog")
  const pot = d.locator(".garden-plant canvas").first()
  await expect(pot).toHaveAttribute("width", "240")
  await button(d, "Chậu Biển").tap()
  await button(d, "Gieo hạt").press("Enter")
  await button(d, "Giọt sương ở giữa").tap()
  await page.reload()
  await expect(button(page, "Hứng sương · 1/3")).toBeVisible()
  expect(
    await pot.evaluate((el: HTMLCanvasElement) => el.getContext("2d")!.getImageData(0, 0, 1, 1).data[3]),
  ).toBe(0)
})

test("Chọn chậu, nhớ từng giọt khi tải lại, sang ngày mới và ngắm hoa trong Album", async ({
  page,
  start,
}) => {
  const g = withGift()
  nextMorning(g, 0)
  const files: string[] = []
  page.on("request", (r) => {
    if (/GardenRoom|\.mp3/.test(r.url())) files.push(r.url())
  })
  await start(g)
  const invite = button(page, title)
  await expect(invite.locator("canvas")).toBeVisible()
  expect(files).toEqual([])
  await invite.tap()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toHaveAccessibleName(title)
  expect(files.some((f) => f.includes("GardenRoom"))).toBe(true)
  await button(dialog, "Chậu Biển").tap()
  await expect(button(dialog, "Chậu Biển")).toHaveAttribute("aria-pressed", "true")
  await button(dialog, "Gieo hạt").press("Enter")
  await button(dialog, "Giọt sương ở giữa").tap()
  await expect(button(dialog, "Hứng sương · 1/3")).toBeVisible()
  await page.reload()
  await expect(button(dialog, "Giọt sương ở giữa")).toHaveCount(0)
  await button(dialog, "Giọt sương bên phải").tap()
  await button(dialog, "Hứng sương · 2/3").tap()
  await expect(dialog).toContainText("Mầm đầu tiên")
  await expect(dialog.locator(".dew:enabled")).toHaveCount(0)
  expect((await saved(page))?.cat?.garden?.plots.sun).toEqual({
    pot: "sea",
    planted: 18,
    drops: 0,
    watered: 18,
  })
  await page.evaluate((key) => {
    const data = JSON.parse(localStorage.getItem(key)!)
    data.date--
    localStorage.setItem(key, JSON.stringify(data))
  }, storageKey)
  await page.reload()
  await expect(dialog).toHaveAccessibleName("Ngày 19 bên Bắp")
  await button(dialog, "Mở cửa vào nhà").tap()
  await button(page, "Nhật ký").tap()
  await button(dialog, "Vào vườn").tap()
  await expect(dialog).toContainText("Nụ hoa thức giấc")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveAccessibleName("Nhật ký của Bắp")
  await button(dialog, "Vào vườn").tap()
  for (const side of ["bên phải", "bên trái", "ở giữa"]) await button(dialog, "Giọt sương " + side).tap()
  await expect(dialog).toContainText("Sao mật")
  await button(dialog, "Về với bé").tap()
  await button(page, "Nhật ký").tap()
  await button(dialog, "Album").tap()
  const garden = dialog.getByRole("region", { name: title })
  await expect(garden).toContainText("Sao mật")
  await expect(garden).toContainText("Nở ngày 19")
  await expect(garden.locator("canvas")).toBeVisible()
  expect(files.filter((f) => f.includes(".mp3"))).toEqual([])
})

test("Hai hạt trên màn hình nhỏ, đổi hướng, giảm chuyển động và chọn chậu trưng", async ({
  page,
  start,
}) => {
  const g = withGift("red")
  nextMorning(g, 0)
  nextMorning(g, 1)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 320, height: 568 })
  await start(g)
  const invite = button(page, title)
  await expect(invite.locator("canvas")).toBeVisible()
  await invite.tap()
  const dialog = page.getByRole("dialog")
  await button(dialog, "Chân Mực").tap()
  await button(dialog, "Vuốt ve Bắp").tap()
  await button(dialog, "Chậu Mật").press("Enter")
  await button(dialog, "Gieo vào chậu").tap()
  await button(dialog, "Tưới cây").tap()
  await page.setViewportSize({ width: 568, height: 320 })
  await button(dialog, "Chân bé").tap()
  for (const name of ["Chân Mực", "Chậu Đào", "Gieo hạt", "Đóng"])
    await expect(button(dialog, name)).toBeInViewport({ ratio: 1 })
  await button(dialog, "Gieo hạt").tap()
  await button(dialog, "Chân Mực").tap()
  await expect(button(dialog, "Hứng sương · 1/3")).toBeVisible()
  await button(dialog, "Đóng").tap()
  await page.reload()
  await invite.tap()
  await expect(button(dialog, "Chân Mực")).toHaveAttribute("aria-pressed", "true")
  const garden = (await saved(page))!.cat!.garden!
  expect(garden.shown).toEqual("paw")
  expect(garden.plots.paw).toEqual({ planted: 19, pot: "honey", drops: 1 })
  expect(garden.plots.heart).toEqual({ planted: 19, pot: "peach", drops: 0 })
})

test("Ảnh khách ghé vườn trong game chính, đổi chỗ, lưu giữa lượt và tải PNG từ Album", async ({
  page,
  start,
}) => {
  const g = withGift()
  nextMorning(g, 0)
  plantSeed(g, "sun", "honey")
  for (const drop of [1, 2, 4] as const) water(g, "sun", "soil", drop)
  nextMorning(g, 1)
  for (const drop of [1, 2, 4] as const) water(g, "sun", "bud", drop)
  const files: string[] = []
  page.on("request", (r) => {
    if (/guestArt|GardenPhoto|\.mp3/.test(r.url())) files.push(r.url())
  })
  await start(g)
  await expect(button(page, "Kết quả")).toHaveCount(0)
  await expect(button(page, title).locator("canvas")).toBeVisible()
  expect(files).toEqual([])
  await button(page, title).tap()
  const dialog = page.getByRole("dialog")
  await button(dialog, "Bướm Mơ").tap()
  await button(dialog, "Mời đậu trên hoa").tap()
  await button(dialog, "Đổi chỗ").tap()
  await button(dialog, "Trên đầu bé").press("Enter")
  await page.reload()
  await expect(dialog).toContainText("chiếc nơ biết bay")
  await button(dialog, "Chụp ảnh").tap()
  await expect(dialog).toContainText("Đã lưu vào Album")
  await page.reload()
  await expect(button(dialog, "Chụp ảnh")).toHaveCount(0)
  const photo = (await saved(page))!.cat!.garden!.plots.sun!.visit!
  expect(photo).toEqual({ perch: "head", day: 19, photo: { coat: "calico", day: 19 } })
  await button(dialog, "Về với bé").tap()
  await button(page, "Nhật ký").tap()
  await button(dialog, "Album").tap()
  await expect(dialog.getByRole("img", { name: "Bướm Mơ đậu trên đầu Bắp" })).toBeVisible()
  await expectPng(page, "Lưu ảnh Bướm Mơ", "meo-oi-vuon-sun-19.png", 1536, 1260)
  expect((await saved(page))?.cat!.log.filter((l) => l.text.includes("Bướm Mơ ghé vườn"))).toHaveLength(
    1,
  )
  expect(files.filter((f) => f.includes(".mp3"))).toEqual([])
})

test("Thử cả hai khách bằng cảm ứng, xoay máy và chụp ảnh mà không đổi phòng chính", async ({
  page,
  start,
}) => {
  await start(family(3))
  await expect(button(page, "Nhật ký")).toBeVisible()
  const main = await saved(page)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/?kiemtra=1")
  const dialog = page.getByRole("dialog")
  for (const [name, flower] of [
    ["Sẻ Nâu", "paw"],
    ["Bướm Mơ", "heart"],
  ]) {
    await page.setViewportSize({ width: 320, height: 568 })
    await button(page, new RegExp("Khách ghé vườn · " + name)).tap()
    await expect(button(dialog, name).locator("canvas")).toHaveCSS("animation-name", "none")
    await button(dialog, "Làm quen").tap()
    await page.setViewportSize({ width: 568, height: 320 })
    await button(dialog, "Trên hoa").tap()
    await button(dialog, "Chụp ảnh").tap()
    await expectPng(page, "Lưu ảnh", "meo-oi-vuon-" + flower + "-19.png", 1536, 1260)
    await button(dialog, "Về với bé").tap()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
    expect(await saved(page)).toEqual(main)
  }
})

test("Hai cảnh thử vườn trên điện thoại không thay đổi bản chính", async ({ page, start }) => {
  await start(family())
  await expect(button(page, title)).toHaveCount(0)
  await expect(button(page, "Nhật ký")).toBeVisible()
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  const dialog = page.getByRole("dialog")
  for (const scene of ["Gieo hạt", "Hoa nở"]) {
    await button(page, new RegExp("Vườn sao · " + scene)).tap()
    if (scene === "Gieo hạt") await button(dialog, scene).tap()
    for (let i = 0; i < 3; i++) await button(dialog, "Hứng sương · " + i + "/3").tap()
    await expect(dialog).toContainText(scene === "Gieo hạt" ? "Mầm đầu tiên" : "Tim đào")
    await button(dialog, "Về với bé").tap()
    await button(page, "Kết quả").tap()
    await button(page, "Đổi cảnh").tap()
    expect(await saved(page)).toEqual(main)
  }
})
