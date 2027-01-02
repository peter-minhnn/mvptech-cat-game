import { test as base, expect, type Locator, type Page } from "@playwright/test"
import { adopt, advance, care, newGame, type Game } from "../../src/game"
import { storageKey, trialKey, type Panel } from "../../src/save"

import { stampJob, readLetter } from "../../src/regulars"
import { invite, finishPlaydate, preferences } from "../../src/playdateGame"
import { discover, packGift, visits } from "../../src/visitGame"

export { expect }

export const test = base.extend<{ start: (game?: Game) => Promise<void> }>({
  start: async ({ page, baseURL }, use) => {
    const errors: string[] = []
    page.on("pageerror", (error) => errors.push(error.message))
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text())
    })
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.status() + " " + response.url())
    })
    page.on("requestfailed", (request) => {
      const reason = request.failure()?.errorText ?? "Request failed"
      // Navigating away can cancel an in-flight sound or lazy import.
      if (!/ERR_ABORTED|cancelled|canceled/i.test(reason)) errors.push(reason + " " + request.url())
    })

    await use(async (game) => {
      // Seed the isolated origin once. Reloads must read the app's own writes.
      if (game) {
        await page.context().setStorageState({
          cookies: [],
          origins: [
            {
              origin: baseURL!,
              localStorage: [{ name: storageKey, value: JSON.stringify(game) }],
            },
          ],
        })
      }
      await page.goto("/")
      await page.locator(".game").waitFor()
    })
    expect(errors).toEqual([])
  },
})

export function button(scope: Page | Locator, name: string | RegExp) {
  return scope.getByRole("button", { name, exact: typeof name === "string" })
}

export async function saved(page: Page, trial = false): Promise<(Game & { panels: Panel[] }) | null> {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "null"),
    trial ? trialKey : storageKey,
  )
}

// Fast-forward the setup through the real care rules, without storing a snapshot on disk.
export function family(days = 0) {
  const g = newGame()
  adopt(g, 0, "Bắp")
  g.cat!.coat = "calico"
  g.mute = true
  g.motion = false
  if (days > 1) g.coins = days * 30
  for (let day = 1; day <= days; day++) {
    if (day > 1) advance(g, 1)
    for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
  }
  g.cat!.greeted = g.day
  return g
}

export function friends(count = 2) {
  const g = family(3)
  for (const i of [1, 3, 5].slice(0, count)) {
    stampJob(g, i)
    stampJob(g, 0, i)
    readLetter(g, i)
    invite(g, i)
    finishPlaydate(g, preferences[i].favorite)
    packGift(g, i === 1 ? "star" : "flower")
    for (const [spot] of visits[i].clues) discover(g, spot)
  }
  return g
}

export function withGift(ink: "red" | "blue" = "blue") {
  const g = family(17)
  g.cat!.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: 7 + i, answer }))
  g.cat!.postcard = { read: 16, reply: { day: 17, ink }, trail: { step: 3, opened: 17 } }
  return g
}

export async function expectPng(
  page: Page,
  action: string,
  name: string,
  width: number,
  height: number,
) {
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    button(page.getByRole("dialog"), action).tap(),
  ])
  expect(file.suggestedFilename().normalize("NFC")).toBe(name)
  const chunks: Buffer[] = []
  for await (const chunk of await file.createReadStream()) chunks.push(chunk)
  const png = Buffer.concat(chunks)
  expect(png.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  // Decode the actual download. A PNG header alone can pass even for a blank or truncated export.
  const image = await page.evaluate(async (data) => {
    const img = new Image()
    img.src = "data:image/png;base64," + data
    await img.decode()
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 32
    const ctx = canvas.getContext("2d")!
    ctx.drawImage(img, 0, 0, 32, 32)
    const pixels = new Uint32Array(ctx.getImageData(0, 0, 32, 32).data.buffer)
    return {
      width: img.naturalWidth,
      height: img.naturalHeight,
      blank: pixels.every((p) => p === pixels[0]),
    }
  }, png.toString("base64"))
  expect(image).toEqual({ width, height, blank: false })
}
