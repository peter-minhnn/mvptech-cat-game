import type { Cat } from "./game.ts"
import { coats, type Coat } from "./coats.ts"

export const rooms = ["hall", "kitchen", "bed", "bath", "balcony", "garden"] as const
export type RoomId = (typeof rooms)[number]
export const seasonForDay = (day: number) => Math.floor((day - 1) / 7) % 4
const everydayPages = ["daily", "pair", "layout", "key", "shop"] as const
const porchPages = ["porch", "groom", "street", "celebrate", "workshop", "chime"] as const
export const pages = [
  "rooms",
  "prank",
  "va",
  "tent",
  "family",
  "clothes",
  "walk",
  "party",
  "album",
  ...everydayPages,
  ...porchPages,
] as const
export type Page = (typeof pages)[number]
export type PorchPage = (typeof porchPages)[number]
export type EverydayPage = (typeof everydayPages)[number]
export const isPorch = (p: Page): p is PorchPage => porchPages.some((v) => p === v)
export const isEveryday = (p: Page): p is EverydayPage => everydayPages.some((v) => p === v)
export const looks = ["bow", "flower", "leaf", "star"] as const
export type Look = (typeof looks)[number]
export type Habit = "stroke" | "ball" | "treat" | "clinic"
export type Friend = { id: number; needs: number; days: number; look?: Look }
export const toys = ["Bóng len", "Tay áo", "Lá bay"]
export function keeps(h: House) {
  const recent = h.toys ?? []
  return recent.reduce(
    (best, id) =>
      recent.filter((v) => v === id).length >= recent.filter((v) => v === best).length ? id : best,
    0,
  )
}
export const growth = (day: number) => (day >= 120 ? 2 : day >= 30 ? 1 : 0)
export type Chapter = { days: number[]; choices: number[]; found?: boolean }
export type Snapshot = { day: number; look?: Look }
export type Sewing = { turn: number; color: number; stitch: number }
export function freshCloth(seed: number): Sewing {
  return { stitch: 0, color: seed % 3, turn: 1 + (seed % 3) }
}
export type RugPhoto = Snapshot & { coat: Coat; spot: 0 | 1; color: number }
// 0–5 alternate between aiming and revealing three puppets. 6 is the
// chosen ending. 7 and 8 are the optional performance with Vá.
export type StagePrint = Snapshot & { coat: Coat; scene: number; lamp: 0 | 1; star?: true }
export type Theatre = { cue: number; lamp?: 0 | 1; star?: true; cards?: StagePrint[] }
export type Visitor = {
  step: number
  corner?: 0 | 1
  distance?: 0 | 1
  cloth?: Sewing
  photo?: RugPhoto
}
export type SoiPhoto = Snapshot & { coat: Coat }
export const flagDays = [1, 3, 5] as const
export type Rally = {
  day: number
  done: number // two bits, in today's schedule order
  slot?: number // index of this pair in the expanded schedule
  days: number
  flags: (Snapshot & { coat: Coat })[]
}
export const petZones = ["cheek", "ear", "chin"] as const
export type PetZone = (typeof petZones)[number]
export type House = {
  rally?: Rally
  cuddles?: { day: number; zones: PetZone[]; days: number }
  theatre?: Theatre
  va?: Visitor
  mend?: Sewing
  bellTrail?: { path: string; day: number }
  knocks?: { day: number; round: number; photos: SoiPhoto[] }
  cheeks?: number[]
  toy?: number
  toys?: number[]
  playedOn?: number
  groomed?: number
  scales?: { day: number; grams: number }[]
  wet?: boolean
  mess?: boolean
  district?: number
  stops?: { visits: number; step: number; last: number }[]
  parties?: Snapshot[]
  chime?: Chapter
  // Each room item uses the same percentage coordinates in the editor and living room.
  furnishing?: { wall: number; pieces: Partial<Record<Piece, Point>>; sniff?: Piece }
  temperament?: Nature[]
  morning?: boolean
  comfort?: { kind: number; step: number }
  pair?: { partner: number; step: number; played: number }
  closeness?: number[]
  key?: Chapter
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
export const pieces = ["basket", "plant", "ball", "pillow", "rope"] as const
export type Piece = (typeof pieces)[number]
export type Point = [number, number]
export const natures = ["cuddle", "food", "clumsy", "curious", "picky"] as const
export type Nature = (typeof natures)[number]

export function imprint(c: Cat, n: Nature) {
  const h = (c.house ??= {})
  h.temperament = [...(h.temperament ?? []).slice(-7), n]
}
export const fits = (x: number, y: number) => x >= 10 && x <= 90 && y >= 64 && y <= 87
export function freeSpot(pieces: Partial<Record<Piece, Point>>, item: Piece, x: number, y: number) {
  return (
    fits(x, y) &&
    Object.entries(pieces).every(
      ([name, [u, v]]) => name === item || Math.hypot(x - u, (y - v) * 0.6) >= 14,
    )
  )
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
  delete h.comfort
  delete h.morning
  delete h.groomed
  delete h.mess
  delete h.wet
  delete h.mend
  delete h.pair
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
export function rubCheek(c: Cat, side: number) {
  if ((side !== 1 && side !== -1) || !c.signed || c.asleep || c.deadline || c.missed >= 2) return
  const house = (c.house ??= {})
  house.cheeks = [...(house.cheeks ?? []).slice(-4), side]
}

export function favoriteCheek(c: Cat) {
  const touches = c.house?.cheeks ?? []
  if (touches.length < 3) return 0
  const sum = touches.reduce((a, b) => a + b, 0)
  return Math.abs(sum) + touches.length >= 6 ? Math.sign(sum) : 0
}

export function learn(c: Cat, action: Habit) {
  if (action !== "clinic")
    imprint(c, action === "treat" ? "food" : action === "stroke" ? "cuddle" : "curious")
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
  if (Array.isArray(h.cheeks)) h.cheeks = h.cheeks.slice(-5).filter((v) => v === -1 || v === 1)
  else delete h.cheeks
  const rally = h.rally
  if (
    !rally ||
    !index(rally.day, day) ||
    !rally.day ||
    !index(rally.done, 3) ||
    !rally.done ||
    !index(rally.days, rally.day) ||
    (rally.done === 3 ? !rally.days : rally.days === rally.day)
  )
    delete h.rally
  else {
    const flags: Rally["flags"] = []
    if (Array.isArray(rally.flags)) {
      for (const flag of rally.flags) {
        if (flags.length >= flagDays.length || flagDays[flags.length] > rally.days) break
        const last = flags.at(-1)?.day
        if (
          !flag ||
          !index(flag.day, rally.day - Number(rally.done !== 3)) ||
          flag.day < (last ? last + 2 : 1) ||
          !coats.includes(flag.coat)
        )
          break
        flags.push({
          day: flag.day,
          coat: flag.coat,
          look: looks.includes(flag.look!) ? flag.look : undefined,
        })
      }
    }
    rally.flags = flags
  }
  const cuddles = h.cuddles
  if (
    !cuddles ||
    !index(cuddles.day, day) ||
    !cuddles.day ||
    !Array.isArray(cuddles.zones) ||
    !index(cuddles.days, cuddles.day)
  )
    delete h.cuddles
  else {
    cuddles.zones = petZones.filter((zone) => cuddles.zones.includes(zone))
    const done = cuddles.zones.length === petZones.length
    if (!cuddles.zones.length || (done ? !cuddles.days : cuddles.days === cuddles.day))
      delete h.cuddles
  }
  const bell = h.bellTrail
  if (
    !bell ||
    typeof bell.path !== "string" ||
    !/^[01]{1,3}$/.test(bell.path) ||
    !index(bell.day, day) ||
    bell.day < 1
  )
    delete h.bellTrail
  const knocks = h.knocks
  if (
    h.bellTrail?.path.length !== 3 ||
    !knocks ||
    !index(knocks.day, day) ||
    knocks.day < h.bellTrail.day ||
    !index(knocks.round, 3) ||
    !knocks.round
  ) {
    delete h.knocks
  } else {
    const saved: SoiPhoto[] = []
    if (Array.isArray(knocks.photos)) {
      for (const pic of knocks.photos) {
        if (saved.length === 3) break
        if (
          !pic || !index(pic.day, knocks.day) ||
          pic.day < h.bellTrail.day || pic.day <= (saved.at(-1)?.day ?? 0) ||
          !coats.includes(pic.coat)
        ) continue
        saved.push({ day: pic.day, coat: pic.coat, look: looks.includes(pic.look!) ? pic.look : undefined })
      }
    }
    knocks.photos = saved
  }
  if (!rooms.includes(h.room!)) delete h.room
  if (!pages.includes(h.page!)) delete h.page
  if (!looks.includes(h.look!)) delete h.look
  for (const [key, max] of [
    ["marks", 7],
    ["festivals", 15],
    ["route", 2],
    ["focus", 2],
    ["toy", 2],
    ["playedOn", day],
    ["groomed", 15],
    ["district", 2],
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
  if (Array.isArray(h.temperament))
    h.temperament = h.temperament.filter((n) => natures.includes(n)).slice(-8)
  else delete h.temperament
  if (h.morning !== true) delete h.morning
  const f = h.furnishing
  if (f && record(f) && record(f.pieces)) {
    const clean: Partial<Record<Piece, Point>> = {}
    for (const name of pieces) {
      const p = f.pieces[name]
      if (Array.isArray(p) && index(p[0], 100) && index(p[1], 100) && freeSpot(clean, name, p[0], p[1]))
        clean[name] = [p[0], p[1]]
    }
    f.pieces = clean
    if (!index(f.wall, 3)) f.wall = 0
    if (!pieces.includes(f.sniff!) || !clean[f.sniff!]) delete f.sniff
  } else delete h.furnishing
  if (!index(h.comfort?.kind, 4) || !index(h.comfort?.step, 2)) delete h.comfort
  const pair = h.pair
  if (
    !pair ||
    !index(pair.partner, h.friends?.length ?? 0) ||
    !index(pair.step, 5) ||
    !index(pair.played, 7)
  )
    delete h.pair
  if (
    !Array.isArray(h.closeness) ||
    h.closeness.length !== 4 ||
    !h.closeness.every((n) => index(n, 999))
  )
    delete h.closeness
  if (h.wet !== true) delete h.wet
  if (h.mess !== true) delete h.mess
  if (Array.isArray(h.toys)) h.toys = h.toys.filter((i) => index(i, 2)).slice(-6)
  else delete h.toys
  if (
    !Array.isArray(h.stops) ||
    h.stops.length !== 3 ||
    !h.stops.every((s) => s && index(s.last, day) && index(s.step, 1) && index(s.visits, day))
  )
    delete h.stops
  if (Array.isArray(h.scales))
    h.scales = h.scales
      .filter((v) => v && index(v.day, day) && v.day > 0 && index(v.grams, 9000) && v.grams > 0)
      .slice(0, 7)
  else delete h.scales
  if (Array.isArray(h.parties)) {
    const dates = new Set<number>()
    h.parties = h.parties.filter((v) => {
      if (!v || !index(v.day, day) || v.day === 0 || dates.has(v.day)) return false
      if (v.day !== 1 && v.day !== 7 && v.day % 15 !== 0) return false
      dates.add(v.day)
      if (!looks.includes(v.look!)) delete v.look
      return true
    })
  } else delete h.parties
  function validCloth(a?: Sewing) {
    return (
      !!a && index(a.stitch, 3) && index(a.color, 2) && index(a.turn, 3) && (!a.stitch || a.turn === 0)
    )
  }
  if (!validCloth(h.mend)) delete h.mend
  const show = h.theatre
  if (show && record(show) && index(show.cue, 8)) {
    if (!index(show.lamp, 1)) {
      delete show.lamp
      delete show.star
      if (show.cue >= 6) show.cue = 5
    }
    if (show.star !== true) delete show.star
    if (show.cue === 8 && !show.star) show.cue = 7
    if (Array.isArray(show.cards)) {
      const seen = new Set<number>()
      show.cards = show.cards.filter((pic) => {
        if (
          !record(pic) ||
          !index(pic.scene, 3) ||
          seen.has(pic.scene) ||
          !index(pic.day, day) ||
          pic.day === 0 ||
          !index(pic.lamp, 1) ||
          !coats.includes(pic.coat) ||
          (pic.scene === 3 && pic.star !== true)
        )
          return false
        if (!looks.includes(pic.look!)) delete pic.look
        if (pic.star !== true) delete pic.star
        seen.add(pic.scene)
        return true
      })
    } else delete show.cards
  } else delete h.theatre
  const t = h.camp
  if (!t) {
    delete h.va
    delete h.key
    delete h.chime
    clearGuest(h)
    return
  }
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
  function valid(k: Chapter | undefined, start: number | undefined, length: number) {
    if (
      start === undefined ||
      !k ||
      !Array.isArray(k.days) ||
      !Array.isArray(k.choices) ||
      k.days.length !== k.choices.length ||
      k.days.length > length ||
      !k.choices.every((n) => index(n, 1)) ||
      k.days.some((d, i) => !index(d, day) || d < start || d < 1 || d <= (k.days[i - 1] ?? 0))
    )
      return false
    if (k.found !== true || k.days.length === length) delete k.found
    return true
  }
  if (!valid(h.key, h.camp?.days[7], 4)) delete h.key
  if (!valid(h.chime, h.key?.days[3], 5)) delete h.chime
  const v = h.va
  if (h.chime?.choices.length !== 5 || !v || !index(v.step, 6)) delete h.va
  else {
    if (v.step < 3 || !index(v.corner, 1)) {
      v.step = Math.min(v.step, 2)
      delete v.corner
    }
    if (v.step < 4 || !index(v.distance, 1)) {
      v.step = Math.min(v.step, 3)
      delete v.distance
    }
    if (v.step !== 6) delete v.cloth
    else if (!validCloth(v.cloth)) v.cloth = freshCloth(0)
    const pic = v.photo
    if (
      !pic ||
      v.cloth?.stitch !== 3 ||
      pic.color !== v.cloth.color ||
      !index(pic.spot, 1) ||
      !index(pic.day, day) ||
      pic.day < h.chime.days[4] ||
      !coats.includes(pic.coat)
    )
      delete v.photo
    else if (!looks.includes(pic.look!)) delete pic.look
  }
  if (!h.va?.photo) clearGuest(h)
}

function clearGuest(h: House) {
  if (h.theatre) {
    delete h.theatre.star
    if (h.theatre.cue > 6) h.theatre.cue = 6
  }
}
