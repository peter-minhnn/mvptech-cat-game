import { button, expect, family, test } from "./game"
import { photos } from "../../src/room"
import { storageKey } from "../../src/save"

test("Tủ gỗ 3D khớp vị trí chạm khi xoay máy, tải lại và treo ảnh", async ({ page, start }) => {
  const game = family(3)
  game.motion = true
  game.mute = false
  game.cat!.room = { explored: [], photos: {}, visit: { moment: "snack", place: "drawer", step: 0 } }
  await start(game)
  await page.evaluate(
    ({ key, game }) => sessionStorage.setItem(key, JSON.stringify({ ...game, panels: ["explore"] })),
    { key: "3d:" + storageKey, game },
  )
  await page.goto("/?3d=1")
  const scene = page.locator(".play-picture .moment-stage[data-scene=snack]")
  await expect(scene.locator(":scope > canvas").first()).toHaveAttribute("width", "768")
  await expect(scene.locator(".moment-pet canvas")).toHaveAttribute("width", "224")
  const clue = page.locator(".play-picture .find-clue")
  for (let i = 1; i <= 3; i++) {
    if (i === 2) await page.setViewportSize({ width: 844, height: 390 })
    if (i === 3) {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.reload()
    }
    await expect(clue).toHaveAccessibleName(new RegExp(i + "/3$"))
    const box = (await scene.locator(".clue-position").boundingBox())!
    const hit = (await clue.boundingBox())!
    expect(Math.abs(box.x + box.width / 2 - hit.x - hit.width / 2)).toBeLessThan(2)
    expect(Math.abs(box.y + box.height / 2 - hit.y - hit.height / 2)).toBeLessThan(2)
    if (i === 3) await clue.press("Enter")
    else await clue.tap()
  }
  await button(page, "Về với bé").tap()
  await expect(page.locator(".framed-moment [data-scene=snack] canvas")).toBeVisible()
})

test("Khoảnh khắc 3D giữ đủ mười ảnh tĩnh và mở lại giỏ ngủ", async ({ page, start }) => {
  const game = family(3)
  game.cat!.room = { explored: [], photos: Object.fromEntries(photos.map((id) => [id, 2])) }
  await start(game)
  await page.evaluate(
    ({ key, game }) => sessionStorage.setItem(key, JSON.stringify({ ...game, panels: ["photos"] })),
    { key: "3d:" + storageKey, game },
  )
  await page.goto("/?3d=1")
  const album = page.getByRole("dialog")
  await expect(album.locator(".print .moment-stage canvas")).toHaveCount(10)
  await expect(album.locator(".moment-pet")).toHaveCount(0)
  const nap = album.locator(".print:has([data-scene=dream])")
  await expect(nap.locator("canvas")).toHaveAttribute("width", "384")
  await nap.tap()
  await expect(album.locator("[data-scene=dream] canvas").first()).toHaveAttribute("width", "768")
  await expect(nap).toHaveAttribute("aria-pressed", "true")
})
