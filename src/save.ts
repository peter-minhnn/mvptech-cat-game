import { age, canMeet, jobs, newGame, origins, sync, today, type Game } from "./game.ts"
import { postcardFor } from "./postcard.ts"
import { dreamFor } from "./dream.ts"
import { seedsFor } from "./garden.ts"

const general = ["settings", "work", "album", "help", "tomorrow"] as const
const adoption = ["choose", "name", "sign"] as const
const home = [
  "coat",
  "promise",
  "shop",
  "decor",
  "book",
  "journey",
  "heart",
  "trust",
  "vet",
  "sitter",
  "leave",
  "interview",
  "shelter",
  "food",
  "brush",
  "clean",
  "play",
  "games",
  "training",
  "rainPaw",
  "sleep",
  "dream",
  "garden",
  "report",
  "story",
  "newday",
  "explore",
  "photos",
  "recent",
  "friend",
  "neighbors",
  "postcard",
  "trail",
] as const
export type Panel =
  | "intro"
  | (typeof general)[number]
  | (typeof adoption)[number]
  | (typeof home)[number]

export const storageKey = "meo-oi-v1"
export const trialKey = "meo-oi-trial-v1"
type Save = Game & { panels?: Panel[] }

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
  const sameDay = trial || g.date >= now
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

  // A new calendar day may have changed the cat's needs or even its home.
  const allowed = new Set<Panel>(sameDay ? general : [])
  if (!trial) allowed.delete("tomorrow")
  if (sameDay && g.cat?.signed && !g.cat.deadline) home.forEach((p) => allowed.add(p))
  if (!g.cat?.reports?.length) allowed.delete("report")
  if (allowed.has("dream") && !dreamFor(g.cat!, age(g))) allowed.delete("dream")
  if (!g.cat?.encounter || g.cat.asleep || g.cat.missed >= 2) allowed.delete("trust")
  if (!g.cat?.room?.visit || g.cat.asleep || g.cat.missed >= 2) allowed.delete("explore")
  if (g.cat?.asleep || (g.cat?.missed ?? 0) >= 2) {
    allowed.delete("games")
    allowed.delete("decor")
    allowed.delete("training")
    allowed.delete("rainPaw")
  }
  if (!g.cat?.lessons?.rain) allowed.delete("rainPaw")
  if (g.cat?.asleep || (g.cat?.missed ?? 0) >= 2) allowed.delete("story")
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

function readTrial(store: Storage) {
  const raw = store.getItem(trialKey)
  if (!raw) return
  try {
    return restore(raw, today(), true)
  } catch {
    // An unreadable trial must not hide a valid main game.
    return
  }
}

export function loadGame(store?: Storage) {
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

export function saveGame(g: Game, panels: Panel[], store?: Storage) {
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
export function switchTrial(g: Game, now = today(), store?: Storage): Game | undefined {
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
