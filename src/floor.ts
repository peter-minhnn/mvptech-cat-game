import { log, type Cat, type Game } from "./game.ts"

export type Floor = {
  day: number
  kind: "pee" | "poop"
  spot: "rug" | "drawer"
  step: "fresh" | "bag" | "wipe" | "done"
}

export function pendingFloor(c: Cat) {
  return c.floor && c.floor.step !== "done" ? c.floor : undefined
}

// Derive the warning from the game day. Reloading can't roll another outcome.
// No clock in the save: absence and advancing the calendar never create a mess.
export function floorWarning(g: Game) {
  const c = g.cat
  return !!(
    c?.signed &&
    !c.asleep &&
    !c.deadline &&
    c.missed >= 2 &&
    c.greeted === g.day &&
    !c.tasks.includes("litter") &&
    !(c.sitterFrom <= g.day && g.day <= c.sitterUntil) &&
    !c.floor &&
    (g.day + c.arrival + c.origin) % 3 === 1
  )
}

export function spill(g: Game, day: number) {
  if (g.day !== day || !floorWarning(g)) return
  const c = g.cat!
  c.floor = {
    day,
    kind: day % 2 ? "poop" : "pee",
    spot: day % 4 < 2 ? "drawer" : "rug",
    step: "fresh",
  }
}

export function cleanFloor(g: Game, expected: Floor) {
  const c = g.cat,
    f = c?.floor
  if (
    !c?.signed ||
    c.deadline ||
    c.asleep ||
    !f ||
    f.day !== expected.day ||
    f.kind !== expected.kind ||
    f.spot !== expected.spot ||
    f.step !== expected.step ||
    f.step === "done"
  )
    return
  if (f.step !== "wipe") {
    f.step = f.step === "fresh" && f.kind === "poop" ? "bag" : "wipe"
    return
  }
  f.step = "done"
  f.day = g.day
  if (!c.firstCleanup) {
    c.firstCleanup = true
    log(g, "Lần đầu bé lỡ đi ngoài khay. Mình lau sạch sàn rồi ngồi yên bên bé một lúc.")
  }
}
