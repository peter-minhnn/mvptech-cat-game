import { coats, type Coat } from "./coats.ts"
import { age, canMeet, type Game, type Cat } from "./game.ts"

export type Drawing = "star" | "fish"
export type Wish = "home" | "travel"
export type Boat = {
  distance: number
  read?: boolean
  reply?: Drawing
  strokes: number[]
  best?: number
  photo?: { day: number; coat: Coat; wish: Wish }
  // Days on which the three follow-up letters were answered. Choices live in the journal.
  letters?: number[]
}
export function fishName(c: Cat) {
  const first = c.boat?.letters?.[0]
  if (first) return c.choices?.[first] === 0 ? "Bọt" : "Vây"
}
export const laps = 5
export function canSail(g: Game) {
  return !!g.cat?.lunch?.day && age(g) > g.cat.lunch.day && canMeet(g)
}

export function boatPage(c: Cat) {
  if (!c.boat?.reply) return "boat"
  return c.boat.strokes.length === laps ? "lantern" : "regatta"
}

// Discard only the invalid part of a trip. Its letter and photo live with the cat.
export function restoreBoat(c: Cat, day: number) {
  const b = c.boat,
    lunch = c.lunch?.day
  if (b === undefined) return
  if (
    !b ||
    !lunch ||
    lunch >= day ||
    !Number.isInteger(b.distance) ||
    b.distance < 1 ||
    b.distance > 100
  ) {
    delete c.boat
    return
  }
  if (b.distance !== 100 || b.read !== true) delete b.read
  if (!b.read || (b.reply !== "fish" && b.reply !== "star")) delete b.reply
  if (
    !b.reply ||
    !Array.isArray(b.strokes) ||
    b.strokes.length > laps ||
    b.strokes.some((x) => ![1, 2, 3].includes(x))
  )
    b.strokes = []
  if (!b.reply || !Number.isInteger(b.best) || b.best! < laps || b.best! > 3 * laps) delete b.best
  if (b.strokes.length === laps)
    b.best = Math.max(
      b.best ?? 0,
      b.strokes.reduce((total, n) => total + n, 0),
    )
  const p = b.photo
  if (
    !p ||
    !b.best ||
    !Number.isSafeInteger(p.day) ||
    p.day <= lunch ||
    p.day > day ||
    !coats.includes(p.coat) ||
    (p.wish !== "home" && p.wish !== "travel")
  )
    delete b.photo
  if (b.letters !== undefined) {
    const days = b.letters
    if (
      !b.photo ||
      !Array.isArray(days) ||
      days.length > 3 ||
      days.some(
        (d, i) =>
          !Number.isSafeInteger(d) ||
          d <= (days[i - 1] ?? p!.day) ||
          d > day ||
          ![0, 1].includes(c.choices?.[d] ?? -1),
      )
    )
      delete b.letters
  }
}
