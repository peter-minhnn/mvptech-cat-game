import {
  afterExercise,
  age,
  canMeet,
  canRest,
  jobs,
  payEntry,
  mealDue,
  newGame,
  origins,
  scheduleMeal,
  serving,
  sync,
  today,
  type Game,
} from "./game.ts"
import type { Railway, Line } from "./railway.ts"
import { postcardFor } from "./postcard.ts"
import { dreamFor } from "./dream.ts"
import { seedsFor } from "./garden.ts"
import { fairGuests, restoreBook } from "./guestBook.ts"
import { validStall, stallReceipt } from "./stallState.ts"
import { canSail, restoreBoat } from "./boatState.ts"
import { restoreHouse } from "./houseState.ts"

const general = ["settings", "work", "tailor", "album", "help", "tomorrow"] as const
const adoption = ["choose", "name", "sign"] as const
const home = [
  "house",
  "coat",
  "promise",
  "shop",
  "decor",
  "book",
  "bellTrail",
  "knocks",
  "journey",
  "regulars",
  "recipes",
  "playdate",
  "outing",
  "fair",
  "heart",
  "trust",
  "vet",
  "floor",
  "rest",
  "sitter",
  "leave",
  "interview",
  "shelter",
  "food",
  "lunch",
  "boat",
  "regatta",
  "lantern",
  "brush",
  "clean",
  "play",
  "games",
  "theatre",
  "theatrePrint",
  "training",
  "rainPaw",
  "sleep",
  "dream",
  "garden",
  "report",
  "story",
  "newday",
  "explore",
  "curtain",
  "photos",
  "recent",
  "friend",
  "neighbors",
  "postcard",
  "trail",
] as const
export type Panel =
  "intro" | (typeof general)[number] | (typeof adoption)[number] | (typeof home)[number]

export const storageKey = "meo-oi-v1"
export const trialKey = "meo-oi-trial-v1"
type Save = Game & { panels?: Panel[] }

export function validRailway(r: Railway) {
  if (!r || !Array.isArray(r.stamps) || r.stamps.length > 2) return false
  const valid = (s: Line) => s === "sea" || s === "sky"
  if (!r.stamps.every(valid) || new Set(r.stamps).size !== r.stamps.length) return false
  switch (r.stage) {
    case "ticket":
    case "carton": return !r.stamps.length && r.line === undefined
    case "choose": return r.stamps.length < 2 && r.line === undefined
    case "depart":
    case "home": return !!r.line && valid(r.line) && !r.stamps.includes(r.line)
    case "done": return !!r.line && r.line === r.stamps.at(-1)
    default: return false
  }
}

export function restore(raw: string, now = today(), trial = false) {
  const { panels, ...g } = JSON.parse(raw) as Save
  if (
    !Array.isArray(g.album) ||
    !Number.isSafeInteger(g.day) ||
    !Number.isSafeInteger(g.date) ||
    !(
      g.cat === null ||
      (Array.isArray(g.cat?.tasks) && Array.isArray(g.cat.log) && origins[g.cat.origin])
    )
  )
    throw Error("Bản lưu không hợp lệ")
  // Older saves had a fast-forward flag but no separate copy. Their progress is the main game.
  g.quick = trial
  if (!g.career && g.cat?.signed) {
    // Before the counter existed we only retained receipts in the current diary.
    const paid = new Set(jobs.map((_, i) => payEntry(i)))
    const receipt = stallReceipt(g.cat.name)
    const shifts = g.cat.log.filter(
      (entry) =>
        paid.has(entry?.text) || (typeof entry?.text === "string" && entry.text.startsWith(receipt)),
    ).length
    if (shifts) g.career = { shifts, served: 0 }
  }
  const job = g.career
  if (
    !job ||
    ![job.shifts, job.served].every((v) => Number.isSafeInteger(v) && v >= 0) ||
    job.served > g.day ||
    job.served > job.shifts
  )
    delete g.career
  else {
    if (job.shifts < 3 || job.opened !== true) delete job.opened
    if (!job.opened || ![1, 2].includes(job.level!) || job.served < (job.level === 2 ? 3 : 1))
      delete job.level
    if (!job.level || ![1, 2].includes(job.display!)) delete job.display
    if (job.level !== 2 || job.assistant !== g.day) delete job.assistant
    if (
      !Array.isArray(job.clients) ||
      job.clients.length !== 4 ||
      !job.clients.every((n) => Number.isSafeInteger(n) && n >= 0 && n <= job.served)
    )
      delete job.clients
    if (!job.opened || job.order?.day !== g.day || ![1, 2, 3].includes(job.order.step)) delete job.order
  }
  for (const m of g.album) {
    if (
      m?.cat?.house?.parties !== undefined ||
      m?.cat?.house?.va !== undefined ||
      m?.cat?.house?.theatre !== undefined ||
      m?.cat?.house?.rally !== undefined ||
      m?.cat?.house?.cuddles !== undefined ||
      m?.cat?.house?.knocks !== undefined
    )
      restoreHouse(m.cat, m.left - m.cat.arrival + 1)
    if (m?.cat?.boat !== undefined) restoreBoat(m.cat, m.left - m.cat.arrival + 1)
  }
  const sameDay = trial || g.date >= now
  // Validate before sync can turn last night's choice into a journal entry.
  const c = g.cat
  if (c) {
    if (c.recovering !== true || !c.tasks.includes("health") || c.missed >= 3) delete c.recovering
    if (c.wool !== 1 && c.wool !== 2 && c.wool !== "coat" && c.wool !== "purple") delete c.wool
    const validFlavor = (v: unknown) => v === "tuna" || v === "chicken"
    const taste = c.taste
    if (
      taste !== undefined &&
      (!taste ||
        !validFlavor(taste.first) ||
        !validFlavor(taste.favorite) ||
        (taste.found !== undefined &&
          (!Number.isSafeInteger(taste.found) || taste.found < 1 || taste.found > age(g))))
    )
      delete c.taste
    const lunch = c.lunch
    if (
      lunch !== undefined &&
      (!lunch ||
        !c.taste?.found ||
        age(g) < 7 ||
        !validFlavor(lunch.flavor) ||
        !Number.isInteger(lunch.slide) ||
        lunch.slide < 0 ||
        lunch.slide > 100 ||
        (lunch.slide === 100
          ? !Number.isSafeInteger(lunch.day) ||
            lunch.day! < Math.max(7, c.taste.found) ||
            lunch.day! > age(g)
          : lunch.day !== undefined))
    )
      delete c.lunch
    restoreBoat(c, age(g))
    restoreHouse(c, age(g))
    // Only zero, one or two distinct scoops can precede the final litter action.
    if (c.scooped !== undefined) {
      if (c.tasks.includes("litter") || !Array.isArray(c.scooped)) delete c.scooped
      else c.scooped = [...new Set(c.scooped.filter((i) => i === 0 || i === 1 || i === 2))].slice(0, 2)
    }
    const extra = c.refill
    if (
      extra !== undefined &&
      (!extra ||
        !c.tasks.includes("food") ||
        !c.tasks.includes("water") ||
        (extra.round !== 2 && extra.round !== 3) ||
        typeof extra.food !== "boolean" ||
        typeof extra.water !== "boolean")
    )
      delete c.refill
    if (c.refill && !validFlavor(c.refill.flavor)) delete c.refill.flavor
    const bowls = serving(c)
    if (c.caredAt !== undefined) {
      const times = c.caredAt
      c.caredAt = {}
      for (const task of ["litter", "health", "play"] as const) {
        const value = times?.[task]
        if (value && Number.isSafeInteger(value) && value > 0 && c.tasks.includes(task))
          c.caredAt[task] = value
      }
    }
    if (!bowls.food || !bowls.water || bowls.round === 3) delete c.nextMealAt
    else if (!Number.isSafeInteger(c.nextMealAt) || c.nextMealAt! <= 0) {
      // A legacy save has no timestamp. Start the wait without taking away a full bowl.
      scheduleMeal(c)
    }
    if (sameDay && mealDue(c)) afterExercise(c)
    if (c.pawPlay !== undefined) {
      const rounds = c.pawPlay
      delete c.pawPlay
      for (const key of ["five", "flutter"] as const) {
        const n = rounds?.[key]
        if (n === 1 || n === 2) (c.pawPlay ??= {})[key] = n
      }
    }
    if (c.railway !== undefined && !validRailway(c.railway)) delete c.railway
    if (c.room?.woolPhoto !== undefined) {
      const day = c.room.woolPhoto
      if (
        (c.wool !== "coat" && c.wool !== "purple") ||
        !Number.isSafeInteger(day) || !c.room.photos?.ball ||
        day < c.room.photos.ball || day > age(g)
      ) delete c.room.woolPhoto
    }
    const shade = c.room?.shade
    if (
      shade !== undefined &&
      (!shade ||
        !Number.isInteger(shade.open) ||
        shade.open < 0 ||
        shade.open > 100 ||
        typeof shade.rain !== "boolean")
    )
      delete c.room!.shade
  }
  if (
    c &&
    c.rest !== undefined &&
    (!c.signed ||
      c.deadline ||
      c.missed >= 2 ||
      (c.rest !== "ready" && c.rest !== "blanket" && c.rest !== "pillow") ||
      !(c.tasks.includes("health") || c.tasks.includes("treat")))
  )
    delete c.rest
  if (c && c.nap !== "blanket" && c.nap !== "pillow") delete c.nap
  if (!trial) sync(g, now)
  if (g.draft && (g.cat || !origins[g.draft.origin] || typeof g.draft.name !== "string")) delete g.draft
  const shift = g.shift
  if (
    shift &&
    (!Number.isInteger(shift.job) ||
      !jobs[shift.job] ||
      g.shifts >= g.limit ||
      typeof shift.started !== "boolean" ||
      ![shift.remaining, shift.round, shift.score, shift.seed].every(
        (n) => Number.isInteger(n) && n >= 0,
      ) ||
      shift.remaining > 30000 ||
      shift.seed >= 12)
  )
    delete g.shift

  restoreBook(g)
  const floor = g.cat?.floor
  if (
    g.cat &&
    (!floor ||
      !Number.isSafeInteger(floor.day) ||
      floor.day < g.cat.arrival ||
      floor.day > g.day ||
      !["rug", "drawer"].includes(floor.spot) ||
      !["pee", "poop"].includes(floor.kind) ||
      !(
        floor.step === "fresh" ||
        floor.step === "wipe" ||
        (floor.step === "bag" && floor.kind === "poop") ||
        (floor.step === "done" && floor.day === g.day)
      ))
  )
    delete g.cat.floor
  else if (floor && floor.prints !== undefined) {
    if (floor.step !== "done" || !Array.isArray(floor.prints)) delete floor.prints
    else floor.prints = [0, 1, 2].filter((i) => floor.prints!.includes(i))
  }
  if (g.stall && !validStall(g, g.stall)) delete g.stall

  // A new calendar day may have changed the cat's needs or even its home.
  const allowed = new Set<Panel>(sameDay ? general : [])
  if (!trial) allowed.delete("tomorrow")
  if (
    !g.cat?.house?.mend ||
    g.cat.asleep ||
    g.cat.missed >= 2 ||
    g.cat.deadline ||
    !g.cat.signed ||
    g.shift ||
    g.stall ||
    g.shifts >= g.limit
  )
    allowed.delete("tailor")
  if (sameDay && g.cat?.signed && !g.cat.deadline) home.forEach((p) => allowed.add(p))
  if (g.cat?.asleep || (g.cat?.missed ?? 0) >= 2) allowed.delete("house")
  if (!g.cat?.floor || g.cat.asleep) allowed.delete("floor")
  if (!g.cat?.lunch || !canMeet(g)) allowed.delete("lunch")
  if (!canSail(g)) allowed.delete("boat")
  if (!allowed.has("boat") || !g.cat?.boat?.reply) allowed.delete("regatta")
  if (!allowed.has("regatta") || !g.cat?.boat?.best) allowed.delete("lantern")
  if (!canRest(g)) allowed.delete("rest")
  if (!g.cat?.reports?.length) allowed.delete("report")
  if (allowed.has("dream") && !dreamFor(g.cat!, age(g))) allowed.delete("dream")
  if (!g.cat?.encounter || g.cat.asleep || g.cat.missed >= 2) allowed.delete("trust")
  if (!g.cat?.room?.visit || g.cat.asleep || g.cat.missed >= 2) allowed.delete("explore")
  if (!allowed.has("explore") || g.cat?.room?.visit?.place !== "window") allowed.delete("curtain")
  const book = g.cat?.regulars
  if (!book?.visits.some((v) => v.recipe)) allowed.delete("recipes")
  if (g.cat?.asleep || (g.cat?.missed ?? 0) >= 2 || fairGuests(book).length < 2) allowed.delete("fair")
  if (!book?.visits.some((v) => v.job === book.invited && v.photo)) allowed.delete("outing")
  if (g.cat?.regulars?.invited === undefined || g.cat.asleep || g.cat.missed >= 2) {
    allowed.delete("playdate")
    allowed.delete("outing")
  }
  if (g.cat?.asleep || (g.cat?.missed ?? 0) >= 2) {
    allowed.delete("games")
    allowed.delete("theatre")
    allowed.delete("decor")
    allowed.delete("training")
    allowed.delete("rainPaw")
  }
  if (!allowed.has("theatre") || ![6, 8].includes(g.cat?.house?.theatre?.cue ?? 0))
    allowed.delete("theatrePrint")
  if (!g.cat?.lessons?.rain) allowed.delete("rainPaw")
  if (g.cat?.asleep || (g.cat?.missed ?? 0) >= 2) {
    allowed.delete("story")
    allowed.delete("bellTrail")
  }
  if (!allowed.has("bellTrail") || g.cat?.house?.bellTrail?.path.length !== 3)
    allowed.delete("knocks")
  if (!canMeet(g)) {
    allowed.delete("friend")
    allowed.delete("neighbors")
    allowed.delete("postcard")
    allowed.delete("trail")
    allowed.delete("garden")
  } else if (Array.isArray(panels) && (panels.includes("postcard") || panels.includes("trail"))) {
    const mail = postcardFor(g.cat!, age(g))
    if (!mail) allowed.delete("postcard")
    if (!mail?.reply) allowed.delete("trail")
  }
  if (
    allowed.has("garden") &&
    Array.isArray(panels) &&
    panels.includes("garden") &&
    !seedsFor(g.cat!, age(g)).length
  )
    allowed.delete("garden")
  if (!g.cat && g.next <= g.day) adoption.forEach((p) => allowed.add(p))
  const history = Array.isArray(panels) && panels.every((p) => allowed.has(p)) ? panels : []
  return { g, history }
}

export type GameStore = Pick<Storage, "getItem" | "setItem" | "removeItem">
function readTrial(store: GameStore) {
  const raw = store.getItem(trialKey)
  if (!raw) return
  try {
    return restore(raw, today(), true)
  } catch {
    // An unreadable trial must not hide a valid main game.
    return
  }
}

export function loadGame(store?: GameStore) {
  try {
    // Resolve the default inside try. Access to localStorage itself can throw.
    const data = store ?? localStorage
    const trial = readTrial(data)
    if (trial) return { ...trial, failed: false }
    const raw = data.getItem(storageKey)
    if (raw) return { ...restore(raw), failed: false }
  } catch {
    // Keep an unreadable save intact. A reload after storage access returns can recover it.
    return { g: newGame(), history: [], failed: true }
  }
  return { g: newGame(), history: [], failed: false }
}

export function saveGame(g: Game, panels: Panel[], store?: GameStore) {
  // One atomic record keeps a reward and the panel that granted it in sync.
  try {
    // An old tab must not resurrect a trial that was ended in another tab.
    const data = store ?? localStorage
    if (g.quick && !data.getItem(trialKey)) return false
    data.setItem(g.quick ? trialKey : storageKey, JSON.stringify({ ...g, panels }))
    return true
  } catch {
    return false
  }
}

// Only enter after persisting the copy. Only discard it after validating the original.
export function switchTrial(g: Game, now = today(), store?: GameStore): Game | undefined {
  try {
    const data = store ?? localStorage
    const raw = data.getItem(storageKey)
    if (!raw) return
    const main = restore(raw, now).g
    if (g.quick) {
      data.removeItem(trialKey)
      return main
    }
    if (readTrial(data)) return
    const copy = { ...structuredClone(g), quick: true }
    data.setItem(trialKey, JSON.stringify({ ...copy, panels: ["settings"] }))
    return copy
  } catch {
    return
  }
}
