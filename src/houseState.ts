import type { Cat } from "./game.ts"

export const rooms = ["hall", "kitchen", "bed", "bath", "balcony", "garden"] as const
export type RoomId = (typeof rooms)[number]
export const pages = ["rooms", "prank", "tent", "family", "clothes", "walk", "party", "album"] as const
export type Page = (typeof pages)[number]
export const looks = ["bow", "flower", "leaf", "star"] as const
export type Look = (typeof looks)[number]
export type Habit = "stroke" | "ball" | "treat" | "clinic"
export type Friend = { id: number; needs: number; days: number; look?: Look }
export type House = {
  room?: RoomId
  page?: Page
  look?: Look
  memories?: Partial<Record<Habit, number>>
  away?: number
  friends?: Friend[]
  focus?: number
  marks?: number
  festivals?: number
  // One entry per completed chapter. Days are relative to adoption, not wall-clock dates.
  camp?: { days: number[]; step: number; choices: number[] }
  route?: number
  progress?: Partial<Record<RoomId | "party" | "walk", number>>
  prank?: number
  antics?: number
  recipe?: number
}

export function changeDay(c: Cat, away: number) {
  if (away > 1 && c.signed) c.house ??= {}
  const h = c.house
  if (!h) return
  delete h.page
  delete h.progress
  delete h.antics
  delete h.prank
  delete h.recipe
  if (away > 1) h.away = away
  else delete h.away
  h.friends?.forEach((f) => {
    f.needs = 0
  })
}
export function prankIndex(c: Cat, day: number) {
  for (let i = 0; i < 7; i++) {
    const n = (day - 1 + c.origin + i) % 7
    if (!((c.house?.antics ?? 0) & (1 << n))) return n
  }
  return -1
}
export function learn(c: Cat, action: Habit) {
  const h = (c.house ??= {})
  const m = (h.memories ??= {})
  m[action] = Math.min(99, (m[action] ?? 0) + 1)
}

function index(v: unknown, max: number): v is number {
  return typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max
}
function record(v: unknown) {
  return !!v && typeof v === "object" && !Array.isArray(v)
}
export function restoreHouse(c: Cat, day: number) {
  const h = c.house
  if (!h || !record(h)) {
    delete c.house
    return
  }
  if (!rooms.includes(h.room!)) delete h.room
  if (!pages.includes(h.page!)) delete h.page
  if (!looks.includes(h.look!)) delete h.look
  for (const [key, max] of [
    ["marks", 7],
    ["festivals", 15],
    ["route", 2],
    ["focus", 2],
    ["prank", 6],
    ["antics", 127],
    ["recipe", 1],
  ] as const)
    if (!index(h[key], max)) delete h[key]
  if (!index(h.away, day)) delete h.away
  if (!record(h.memories)) delete h.memories
  else
    for (const id of ["stroke", "treat", "ball", "clinic"] as const)
      if (!index(h.memories![id], 99)) delete h.memories![id]
  if (!record(h.progress)) delete h.progress
  else
    for (const id of [...rooms, "party", "walk"] as const)
      if (!index(h.progress![id], id === "bath" || id === "walk" ? 3 : 2)) delete h.progress![id]
  const seen = new Set<number>()
  if (!Array.isArray(h.friends)) delete h.friends
  else
    h.friends = h.friends
      .filter((f) => {
        if (!f || !index(f.id, 2) || seen.has(f.id)) return false
        seen.add(f.id)
        if (!index(f.needs, 31)) f.needs = 0
        if (!index(f.days, day)) f.days = 0
        if (!looks.includes(f.look!)) delete f.look
        return true
      })
      .slice(0, 2)
  if ((h.focus ?? 0) > (h.friends?.length ?? 0)) delete h.focus
  const t = h.camp
  if (!t) return
  if (
    !record(t) ||
    !Array.isArray(t.days) ||
    !Array.isArray(t.choices) ||
    t.days.length > 8 ||
    t.choices.length !== t.days.length ||
    t.days.some((d, i) => !index(d, day) || d <= (t.days[i - 1] ?? 0)) ||
    t.choices.some((v) => !index(v, 1))
  )
    delete h.camp
  else if (!index(t.step, t.days.length === 1 ? 1 : 0)) t.step = 0
}
