import { finishPlaydate, invite } from "../../src/playdateGame"
import { packGift } from "../../src/visitGame"
import { readLetter, stampJob } from "../../src/regulars"
import { button, expect, expectPng, family, saved, test } from "./game"

function familyWithFriend() {
  const g = family(3)
  stampJob(g, 1)
  stampJob(g, 0, 1)
  readLetter(g, 1)
  invite(g, 1)
  finishPlaydate(g, "ball")
  return g
}

test("Qua nửa đêm vẫn tìm tiếp được ở nhà Đậu với quà và ảnh cũ", async ({ page, start }) => {
  const g = familyWithFriend()
  await page.clock.setFixedTime(new Date())
  packGift(g, "star")
  const scene = { ...g, panels: ["book", "regulars", "outing"] }
  await start(scene)
  const d = page.getByRole("dialog")
  await button(d, "Cuộn len").tap()
  await expect(button(d, "Cuộn len")).toBeDisabled()
  const tomorrow = await page.evaluate(() => {
    const date = new Date()
    return date.setHours(24, 0, 1, 0)
  })
  await page.clock.setFixedTime(new Date(tomorrow))
  await page.reload()
  await expect(d).toHaveAccessibleName("Ngày 4 bên Bắp")
  await button(d, "Mở cửa vào nhà").tap()
  await expect(d).toHaveAccessibleName("Phong bì dưới cửa")
  await button(d, "Đóng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Mở sổ").tap()
  await button(d, "Tìm tiếp").tap()
  await expect(button(d, "Cuộn len")).toBeDisabled()
  await button(d, "Giỏ mây").tap()
  await button(d, "Ghế bành").tap()
  const stamp = (await saved(page))!.cat!.regulars!.visits[0]
  expect(stamp.photo).toEqual(g.cat!.regulars!.visits[0].photo)
  expect(stamp.trip).toEqual({ gift: "star", step: 3, day: 4, coat: "calico" })
})

test("Rèm nhà Mít chạy theo tay kéo và đứng yên sau khi tải lại", async ({ page, start }) => {
  const g = family(3)
  g.motion = true
  stampJob(g, 3)
  stampJob(g, 0, 3)
  readLetter(g, 3)
  invite(g, 3)
  finishPlaydate(g, "chase")
  packGift(g, "star")
  const scene = { ...g, panels: ["book", "regulars", "outing"] }
  await start(scene)
  const d = page.getByRole("dialog")
  await button(d, "Chậu cây").tap()
  const rail = d.locator(".outing-curtains")
  const box = (await rail.boundingBox())!
  const x = box.x + box.width * 0.7,
    y = box.y + box.height * 0.5
  const curtain = rail.locator("canvas").last()
  const before = (await curtain.boundingBox())!.x
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + box.width * 0.2, y, { steps: 6 })
  expect((await curtain.boundingBox())!.x).toBeGreaterThan(before + 5)
  expect((await saved(page))!.cat!.regulars!.visits[0].trip?.step).toBe(1)
  await page.mouse.up()
  await expect(button(d, "Rèm cửa")).toBeDisabled()
  await page.reload()
  await expect(button(d, "Rèm cửa")).toBeDisabled()
  expect((await curtain.boundingBox())!.x).toBeGreaterThan(before + 5)
  await button(d, "Máy ảnh").tap()
  await expect(button(d, "Xem ảnh")).toBeVisible()
})

test("Từ ảnh đôi đến nhà Đậu, kéo quà, khôi phục manh mối, lưu và đổi ảnh", async ({ page, start }) => {
  const g = familyWithFriend()
  const assets: string[] = []
  page.on("request", (request) => {
    if (/\/(Outing|VisitPrint)-.*\.js/.test(request.url())) assets.push(request.url())
  })
  const d = page.getByRole("dialog")
  await start(g)
  await button(page, "Nhật ký").tap()
  await expect(d).toContainText("1 lời mời")
  await button(d, "Mở sổ").tap()
  await button(d, "Ảnh với Đậu").tap()
  await expect(d.locator(".friend-photo")).toContainText("Bắp và Đậu")
  expect(assets).toHaveLength(0)
  await button(d, "Thư mời").tap()
  await expect(d).toHaveAccessibleName("Thư của Đậu")
  await page.reload()
  await expect(d.locator(".pack-note")).toContainText("Chiếc chăn")
  const fish = button(d, "Cá giấy")
  const bag = d.getByRole("img", { name: "Túi quà" })
  const startBox = (await fish.boundingBox())!
  const finishBox = (await bag.boundingBox())!
  for (const hit of [false, true]) {
    await page.mouse.move(startBox.x + startBox.width / 2, startBox.y + startBox.height / 2)
    await page.mouse.down()
    await page.mouse.move(
      hit ? finishBox.x + finishBox.width / 2 : finishBox.x - 50,
      finishBox.y + finishBox.height / 2,
      { steps: 6 },
    )
    await expect(fish.locator("canvas")).not.toHaveCSS("transform", "none")
    await page.mouse.up()
    if (!hit) await expect(fish).toBeVisible()
  }
  await expect(d).toHaveAccessibleName("Nhà của Đậu")
  const trip = async () => (await saved(page))!.cat!.regulars!.visits[0].trip
  await button(d, "Ghế bành").tap()
  await expect(d.getByRole("status")).toContainText("Thử chỗ khác")
  expect(await trip()).toEqual({ gift: "fish", step: 0 })
  await button(d, "Gợi ý").tap()
  await expect(button(d, "Cuộn len")).toHaveAttribute("data-point", "")
  await button(d, "Cuộn len").press("Enter")
  await page.reload()
  await expect(button(d, "Cuộn len")).toBeDisabled()
  await button(d, "Giỏ mây").tap()
  await button(d, "Về phòng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Mở sổ").tap()
  await button(d, "Tìm tiếp").tap()
  await button(d, "Ghế bành").press("Space")
  await expect(d.getByRole("status")).toContainText("gầm ghế")
  const first = await saved(page)
  expect(await trip()).toEqual({ gift: "fish", step: 3, day: 3, coat: "calico" })
  await button(d, "Xem ảnh").tap()
  await expectPng(page, "Lưu ảnh chuyến đi", "meo-oi-ghe-tham-1-3.png", 1024, 784)
  await button(d, "Chơi lại").tap()
  for (const name of ["Cuộn len", "Giỏ mây", "Ghế bành"]) await button(d, name).tap()
  await button(d, "Về phòng").tap()
  await button(page, "Nhật ký").tap()
  await button(d, "Album").tap()
  await expect(button(d, "Lưu ảnh đôi")).toBeVisible()
  await button(d, "Ghé thăm").tap()
  await expect(d.locator(".visit-print")).toContainText("Cá giấy")
  await button(d, "Ở nhà").tap()
  await expect(d.locator(".friend-photo")).toContainText("Bóng len")
  const replay = await saved(page)
  expect(replay!.cat!.regulars).toEqual(first!.cat!.regulars)
  expect(replay!.cat!.log).toEqual(first!.cat!.log)
  expect(replay!.coins).toBe(g.coins)
})

test("Sang nhà Đậu, hai bé chạy theo manh mối, trang đo giữ riêng bản lưu", async ({ page, start }) => {
  await start(family(1))
  await expect(button(page, "Nhật ký")).toBeVisible()
  const main = await saved(page)
  await page.goto("/?kiemtra=1")
  await button(page, /Sang nhà Đậu/).tap()
  const d = page.getByRole("dialog")
  await button(d, "Hoa vải").tap()
  const pair = d.locator(".outing-pair")
  const x = (await pair.boundingBox())!.x
  await button(d, "Cuộn len").tap()
  await expect.poll(async () => (await pair.boundingBox())!.x).toBeLessThan(x - 20)
  await page.setViewportSize({ width: 568, height: 320 })
  await button(d, "Giỏ mây").tap()
  await expect.poll(async () => (await pair.boundingBox())!.x).toBeGreaterThan(x)
  await button(d, "Ghế bành").tap()
  await expect(button(d, "Xem ảnh")).toBeInViewport({ ratio: 0.99 })
  await button(d, "Kết quả").tap()
  await expect(page.locator(".check-lines")).toContainText("3 manh mối")
  await expect(page.locator(".check-lines")).not.toContainText("Chưa đo")
  await button(page, "Đổi cảnh").tap()
  await button(page, /Sáu lời mời/).tap()
  await expect(d.locator("[data-earned]")).toHaveCount(6)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await button(d, "Thư của Sữa").tap()
  await button(d, "Ghé nhà Sữa").tap()
  await button(d, "Sao gỗ").press("Enter")
  await button(d, "Tách cá").tap()
  expect(await pair.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  await button(d, "Cửa sổ").tap()
  await button(d, "Chuông cửa").tap()
  await button(d, "Xem ảnh").tap()
  await expect(button(d, "Lưu ảnh chuyến đi")).toBeInViewport({ ratio: 0.99 })
  await button(d, "Kết quả").tap()
  expect(await saved(page)).toEqual(main)
})
