import type { Cat, Game } from "./game.ts"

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

export function clumps(c: Cat) {
  return c.tasks.includes("litter") ? 0 : Math.max(0, 3 - (c.scooped?.length ?? 0))
}

export type Concern = "hungry" | "thirsty" | "urge" | "blocked" | "accident" | "dust"
export type Face = Concern | "full"
export type FaceSigns = { dusty: boolean; tired: boolean; concern?: Face; full?: boolean }

// In the cleaning panel the cat reacts to each scoop, even with motion disabled.
export function traySigns(signs: FaceSigns | undefined): FaceSigns | undefined {
  if (!signs || signs.concern === "blocked" || signs.concern === "accident") return signs
  if (signs.full) return { ...signs, concern: signs.concern === "urge" ? "blocked" : "full" }
  if (signs.concern === "urge") return signs
  return { ...signs, concern: signs.dusty ? "dust" : undefined }
}

export function needsTray(c: Cat, left: number, water: boolean) {
  return left > 0 && water && !c.floor
}

// Only the existing floor warning starts a countdown. Normal requests are just cues.
export function concernFor(
  g: Game,
  food: boolean,
  water: boolean,
  left: number,
): Concern | undefined {
  const c = g.cat!
  if (pendingFloor(c)) return "accident"
  if (floorWarning(g)) return "blocked"
  if (c.missed >= 2) return
  if (!food) return "hungry"
  if (needsTray(c, left, water)) return "urge"
  if (!water) return "thirsty"
  if (left && !c.tasks.includes("brush")) return "dust"
}

// One shared clock for both painters. Show the secondary cue briefly, then return
// to the primary request. At reduced motion (time zero) keep the primary face.
export function faceAt(
  concern: Face | undefined,
  full: boolean,
  seconds: number,
  dusty = false,
): Face | undefined {
  if (!concern || concern === "blocked" || concern === "accident") return concern
  if (seconds % 8 >= 6) {
    if (full) return concern === "urge" ? "blocked" : "full"
    if (dusty) return "dust"
  }
  return concern
}
