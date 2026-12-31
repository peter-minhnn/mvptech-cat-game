import { advance, care, type Game } from "../../src/game"
import { displayPlant, plantSeed, water } from "../../src/gardenGame"
import { greetGuest, takePhoto } from "../../src/gardenVisit"
import { button, expect, expectPng, saved, test, withGift } from "./game"

function morning(g: Game, first: 0 | 1) {
  const cat = g.cat!
  cat.asleep = true
  cat.dream = { night: g.day, first, step: 3 }
  advance(g, 1)
  cat.greeted = cat.eventDone = g.day
  for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
}

function garden(second = false) {
  const g = withGift()
  morning(g, 0)
  plantSeed(g, "sun", "sea")
  for (const drop of [1, 2, 4] as const) water(g, "sun", "soil", drop)
  morning(g, 1)
  for (const drop of [1, 2, 4] as const) water(g, "sun", "bud", drop)
  greetGuest(g, "sun", "head")
  if (second) {
    takePhoto(g, "sun", "head")
    plantSeed(g, "cloud", "honey")
    for (const drop of [1, 2, 4] as const) water(g, "cloud", "soil", drop)
    morning(g, 0)
    for (const drop of [1, 2, 4] as const) water(g, "cloud", "bud", drop)
    greetGuest(g, "cloud", "flower")
    takePhoto(g, "cloud", "flower")
    // The first two photos may predate the letter feature.
    delete g.cat!.garden!.firstPhoto
    displayPlant(g, "sun")
  }
  return g
}

const letter = "Thư mời từ khu vườn"
const gardenTitle = "Vườn sao bên cửa sổ"
test("Chụp ảnh, nhận thư của Mực, treo cá giấy và về phòng sau khi xoay máy", async ({
  page,
  start,
}) => {
  const g = garden()
  const files: string[] = []
  page.on("request", (r) => {
    if (/GardenLetter-|\.mp3/.test(r.url())) files.push(r.url())
  })
  await start(g)
  await button(page, gardenTitle).tap()
  await expect(button(page, letter)).toHaveCount(0)
  await button(page, "Chụp ảnh").tap()
  await expect(button(page, letter)).toBeVisible()
  expect(files).toEqual([])
  await button(page, letter).tap()
  const d = page.getByRole("dialog", { name: letter })
  await expect(d).toContainText("Bướm Mơ đậu trên đầu Bắp")
  await page.setViewportSize({ width: 320, height: 568 })
  await button(d, "Cá giấy").tap()
  await page.setViewportSize({ width: 568, height: 320 })
  await expect(button(d, "Treo lên")).toBeInViewport({ ratio: 1 })
  await button(d, "Treo lên").press("Enter")
  await expect(d).toContainText("Đã treo Cá giấy")
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog", { name: gardenTitle })).toBeVisible()
  await page.reload()
  await button(page, letter).tap()
  await expect(button(d, "Cá giấy")).toHaveAttribute("aria-pressed", "true")
  await button(d, "Về với bé").tap()
  await expect(page.locator('.room-sill[data-item="fish"] canvas')).toBeVisible()
  expect((await saved(page))?.cat?.garden?.sill).toBe("fish")
  expect(files.some((f) => f.includes("GardenLetter-"))).toBe(true)
  expect(files.some((f) => f.endsWith(".mp3"))).toBe(false)
})

test("Hai ảnh cũ mở ảnh chung trong Album, có thể tải PNG và đổi vật treo", async ({ page, start }) => {
  await start(garden(true))
  await button(page, "Nhật ký").tap()
  await button(page, "Album").tap()
  const group = page.getByRole("img", { name: "Bắp cùng Bướm Mơ và Sẻ Nâu" })
  await expect(group).toBeVisible()
  await expectPng(page, "Lưu ảnh chung", "meo-oi-vuon-ca-hoi-20.png", 1536, 1260)
  await button(page, "Đóng").tap()
  await button(page, gardenTitle).tap()
  await button(page, letter).tap()
  const d = page.getByRole("dialog", { name: letter })
  await expect(d).toContainText("Đủ mặt rồi")
  await button(d, "Treo lên").tap()
  await button(d, "Xem ảnh chung").tap()
  await expect(group).toBeVisible()
  expect((await saved(page))?.cat?.garden?.sill).toBe("bell")
})
