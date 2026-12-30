import { adopt, advance, leave } from "../../src/game"
import { button, expect, expectPng, family, saved, test } from "./game"

function afterFestival(day = 17) {
  const g = family(day)
  g.cat!.neighbors = ([1, 1, 1, 0, 0, 1, 1] as const).map((answer, i) => ({ day: 7 + i, answer }))
  return g
}

test("Đọc thư xanh trên bản cũ, tải lại giữa chừng, gửi dấu chân bằng bàn phím và lưu PNG", async ({
  page,
  start,
}) => {
  const g = afterFestival()
  g.motion = true
  const assets: string[] = []
  page.on("request", (r) => {
    if (/PostcardPanel|PorchArt|\.mp3/.test(r.url())) assets.push(r.url())
  })
  await start(g)
  const dialog = page.getByRole("dialog")
  const mail = button(page, "Bưu thiếp từ Mực")
  await expect(mail).toBeVisible()
  await expect(button(page, "Bạn bên cửa sổ")).toHaveCount(0)
  expect(assets).toHaveLength(0)
  await mail.tap()
  await expect(dialog).toHaveAccessibleName("Bưu thiếp từ khu phố")
  expect(assets.some((a) => a.includes("PostcardPanel"))).toBe(true)
  await expect(dialog).toContainText("Ngày 16 · Biển đêm")
  await expect(dialog.locator(".mail-face")).toBeVisible()
  await expect(dialog.locator(".mail-note")).toBeHidden()
  expect((await saved(page))?.cat?.postcard).toBeUndefined()
  await button(dialog, "Lật bưu thiếp").press("Enter")
  await expect(dialog.locator(".mail-face")).toBeHidden()
  await expect(dialog.locator(".mail-note")).toBeVisible()
  await button(dialog, "Xem tranh").tap()
  await expect(dialog.locator(".mail-note")).toBeHidden()
  await expect(dialog.locator(".mail-face")).toBeVisible()
  await button(dialog, "Lật bưu thiếp").tap()
  await expect(dialog.locator(".mail-note")).toBeVisible()
  await expect(button(dialog, "Xem tranh")).toHaveAccessibleDescription(
    /chiếc lá, quả len và trăng giấy/,
  )
  await page.reload()
  await expect(button(dialog, "Xem tranh")).toHaveAttribute("aria-pressed", "true")
  await button(dialog, "Đóng").tap()
  await expect(mail).toBeVisible()
  await button(page, "Nhật ký").tap()
  await button(dialog, "Hồi âm").tap()
  await button(dialog, "Xanh biển").press("Space")
  await expect(dialog.getByRole("status")).toContainText("Đã gửi dấu chân xanh biển")
  const sent = await saved(page)
  expect(sent?.cat?.postcard).toEqual({ read: 17, reply: { day: 17, ink: "blue" } })
  expect(sent?.cat?.neighbors).toEqual(g.cat!.neighbors)
  expect(sent?.coins).toBe(g.coins)
  await expectPng(page, "Lưu bưu thiếp", "meo-oi-buu-thiep-17.png", 1536, 1152)
  await button(dialog, "Trở lại").tap()
  await button(dialog, "Xem thư").tap()
  await button(dialog, "Lật bưu thiếp").tap()
  await expect(button(dialog, "Đỏ son")).toHaveCount(0)
  await button(dialog, "Về với bé").tap()
  await expect(mail).toHaveCount(0)
  expect((await saved(page))?.cat).toEqual(sent?.cat)
  expect(assets.filter((path) => path.endsWith(".mp3"))).toEqual([])
})

test("Phong bì không xuất hiện sớm, bản thử tăng ngày và cảnh đo không thay bản chính", async ({
  page,
  start,
}) => {
  await start(afterFestival(15))
  const dialog = page.getByRole("dialog")
  await expect(button(page, "Cửa sổ")).toBeVisible()
  await expect(button(page, "Bưu thiếp từ Mực")).toHaveCount(0)
  await button(page, "Cài đặt").tap()
  const main = await saved(page)
  await dialog.getByRole("switch", { name: "Chơi thử nhiều ngày" }).tap()
  await button(dialog, "Sang ngày mới").tap()
  await expect(dialog).toHaveAccessibleName("Bản thử · Chuyển ngày")
  await button(dialog, "Sang ngày mới").tap()
  await button(dialog, "Mở cửa vào nhà").tap()
  await button(dialog, "Đóng").tap()
  await button(page, "Bưu thiếp từ Mực").tap()
  await button(dialog, "Đọc lời nhắn").tap()
  await button(dialog, "Đỏ son").tap()
  await expect(dialog).toContainText("Đã gửi dấu chân đỏ son")
  const trial = await saved(page, true)
  expect(trial?.cat?.postcard?.reply).toEqual({ day: 16, ink: "red" })
  await page.goto("/?kiemtra=1")
  await button(page, /Bưu thiếp từ khu phố/).tap()
  await button(dialog, "Lật bưu thiếp").tap()
  await button(dialog, "Xanh biển").tap()
  await button(dialog, "Về với bé").tap()
  await button(page, "Kết quả").tap()
  await expect(button(page, "Đổi cảnh")).toBeVisible()
  expect(await saved(page, true)).toEqual(trial)
  expect(await saved(page)).toEqual(main)
})

test("Đổi hướng máy, giảm chuyển động và gửi dấu son, xem cùng tranh trong Album", async ({
  page,
  start,
}) => {
  const g = afterFestival()
  g.cat!.name = "Bánh Bao Sữa Dừa"
  g.cat!.neighbors![6].answer = 0
  g.motion = true
  await page.emulateMedia({ reducedMotion: "reduce" })
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Bưu thiếp từ Mực").tap()
  await expect(dialog).toContainText("Nắng mật")
  const picture = dialog.locator(".mail-face canvas")
  const original = await picture.evaluate((c: HTMLCanvasElement) => c.toDataURL())
  await button(dialog, "Lật bưu thiếp").tap()
  await expect(dialog.locator(".mail-note")).toHaveCSS("transition-duration", "0s")
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [740, 360],
    [844, 390],
    [1280, 720],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await expect
      .poll(() =>
        dialog.evaluate((el) => {
          const footer = el.querySelector("footer")!.getBoundingClientRect()
          const story = el.querySelector(".muc-mail")!.getBoundingClientRect()
          return (
            el.scrollWidth === el.clientWidth &&
            story.bottom <= footer.top &&
            Math.abs(footer.bottom - el.getBoundingClientRect().bottom) < 2
          )
        }),
      )
      .toBe(true)
  }
  await button(dialog, "Đỏ son").tap()
  await expect(dialog.locator(".return-paw")).toHaveCSS("animation-name", "none")
  await button(dialog, "Về với bé").tap()
  await button(page, "Nhật ký").tap()
  await button(dialog, "Album").tap()
  await expect(dialog).toHaveAccessibleName("Album kỷ niệm")
  await page.reload()
  await expect(dialog.locator(".festival-print .airmail")).toHaveCount(1)
  expect(await picture.evaluate((c: HTMLCanvasElement) => c.toDataURL())).toBe(original)
  await button(dialog, "Lật bưu thiếp").tap()
  await expect(dialog.locator(".mail-note")).toContainText("Tối rồi mà mái nhà vẫn có nắng")
  await expect(button(dialog, "Xanh biển")).toHaveCount(0)
})

test("Ảnh bưu thiếp cũ xem được sau khi chuyển nhà, tách khỏi bé mới trùng tên", async ({
  page,
  start,
}) => {
  const g = afterFestival()
  g.cat!.postcard = { read: 16, reply: { day: 17, ink: "red" } }
  leave(g, "home", "Cô Lan")
  advance(g, 7)
  adopt(g, 0, "Bắp")
  g.cat!.greeted = g.day
  await start(g)
  const dialog = page.getByRole("dialog")
  await button(page, "Nhật ký").tap()
  await button(dialog, "Album").tap()
  await button(dialog, /Những ngày bên Bắp/).tap()
  await button(dialog, "Lật bưu thiếp").tap()
  await expect(dialog).toContainText("Đã gửi dấu chân đỏ son")
  await expect(button(dialog, "Đỏ son")).toHaveCount(0)
  await expectPng(page, "Lưu bưu thiếp", "meo-oi-buu-thiep-17.png", 1536, 1152)
  expect((await saved(page))?.cat?.postcard).toBeUndefined()
})
