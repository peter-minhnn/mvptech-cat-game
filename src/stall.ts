import { age, canExplore, log, type Game } from "./game.ts"
import { scorched, stallPay, stallReceipt, validStall, type Stall } from "./stallState.ts"
import type { GuestBook, Pair } from "./guestBook.ts"

export { stallPay }
export const cakes = ["cá", "sao", "tim"] as const
export const poured = 480,
  golden = 1650

export function newCards(book: GuestBook, guests: Pair) {
  return guests.filter((job) => book.visits.some((v) => v.job === job && !v.recipe))
}

// Keep the pair chosen from the album even if another photo is taken mid-shift.
export function openStall(g: Game, photo = 0) {
  const cat = g.cat,
    guests = cat?.regulars?.groups?.[photo]?.guests
  if (!cat || !canExplore(cat) || !guests || g.shift || g.stall || g.shifts >= g.limit) return false
  g.stall = {
    guests: [...guests],
    seed: Math.floor(Math.random() * 6),
    served: 0,
    step: "mould",
    heat: 0,
  }
  return true
}

export function order(s: Stall) {
  const round = Math.min(2, s.served)
  const side = (s.seed + round) % 2
  const shape = (s.seed + round * (s.seed < 3 ? 1 : 2)) % 3
  return { side, shape }
}

export function mould(s: Stall, shape: number) {
  if (s.step !== "mould" || order(s).shape !== shape) return false
  s.step = "pour"
  return true
}
export function pour(s: Stall) {
  if (s.step === "pour") s.step = "bake"
}
export function bake(s: Stall, heat: number) {
  if (s.step !== "bake" || !Number.isFinite(heat)) return
  s.heat = Math.max(s.heat, Math.floor(heat))
  if (s.heat >= scorched) {
    s.step = "burnt"
    s.heat = 0
  }
}
export function flip(s: Stall, heat: number) {
  bake(s, heat)
  if (s.step !== "bake" || s.heat < golden) return false
  s.step = "serve"
  s.heat = 0
  return true
}
export function retryCake(s: Stall) {
  if (s.step === "burnt") s.step = "pour"
}
export function deliver(s: Stall, side: number) {
  if (s.step !== "serve" || order(s).side !== side) return false
  s.step = ++s.served === 3 ? "done" : "mould"
  return true
}
export function collectStall(g: Game) {
  if (!g.cat || !canExplore(g.cat) || g.stall?.step !== "done" || !validStall(g, g.stall)) return false
  const book = g.cat.regulars!
  const cards = newCards(book, g.stall.guests)
  for (const v of book.visits) {
    if (cards.includes(v.job)) v.recipe = { day: age(g), step: 0 }
  }
  if (cards.length) book.recipePage = cards[0]
  delete g.stall
  g.shifts++
  g.coins += stallPay
  log(g, stallReceipt(g.cat.name) + (cards.length ? " Nhận " + cards.length + " thẻ cho Sổ bánh." : ""))
  return true
}
