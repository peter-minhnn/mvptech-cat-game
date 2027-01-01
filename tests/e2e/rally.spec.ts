import { newMatch } from "../../src/play"
import { finishEvent } from "../../src/rally"
import { button, expect, family, saved, test } from "./game"

test("Tập nối bóng, tạm dừng, tải lại và bắt đầu thi từ đầu", async ({ page, start }) => {
  const g = family()
  g.cat!.eventDone = g.day
  const state = { ...g, panels: ["games"] }
  await start(state)
  await button(page.getByRole("dialog"), "Nối bong bóng").tap()
  await button(page, "Tập thử").tap()
  const board = page.locator(".play-board")
  await board.press("1")
  await board.press("2")
  await expect(page.locator(".points")).toHaveText("1 điểm")
  await button(page, "Tạm dừng").tap()
  await page.reload()
  await expect(page.locator(".points")).toHaveText("1 điểm")
  await button(page, "Tiếp tục").tap()
  await button(page, "Tạm dừng").tap()
  await button(page, "Thi 20s").tap()
  await expect(page.locator(".points")).toHaveText("0 điểm")
  await expect(button(page, "Bắt đầu")).toBeVisible()
  const cat = (await saved(page))?.cat
  expect(cat?.match?.practice).toBeUndefined()
  expect(cat?.records).toBeUndefined()
  expect(cat?.house?.rally).toBeUndefined()
})

test("Từ kết quả lượt thi sang trò thứ hai của Hội", async ({ page, start }) => {
  const g = family()
  g.cat!.eventDone = g.day
  g.cat!.match = { ...newMatch("wand", 11), score: 3, round: 3, elapsed: 19300 }
  const state = { ...g, panels: ["games"] }
  await start(state)
  await button(page, "Tiếp tục").tap()
  await button(page, "Trò tiếp").tap()
  await expect(page.locator("section.mode-bubbles")).toBeVisible()
  await expect(button(page, "Bắt đầu")).toBeVisible()
})

test("Nhận lá cờ đầu tiên và xem trong Album của bé", async ({ page, start }) => {
  const g = family()
  g.cat!.eventDone = g.day
  finishEvent(g, "wand", 3)
  g.cat!.match = { ...newMatch("bubbles", 10), score: 2, round: 2, elapsed: 19500 }
  const state = { ...g, panels: ["games"] }
  await start(state)
  await button(page, "Tiếp tục").tap()
  await expect(page.locator(".round-caption")).toContainText("Nắng sớm")
  await button(page, "Đổi trò").tap()
  await button(page, "Xem cờ trong Album").tap()
  await expect(page.getByRole("img", { name: "Bắp và cờ Nắng sớm" })).toBeVisible()
})
