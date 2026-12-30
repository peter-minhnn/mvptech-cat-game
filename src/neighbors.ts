import { age, canMeet, type Cat, type Game } from "./game.ts"
import type { Coat } from "./coats.ts"

export type Answer = 0 | 1
export type Visit = { day: number; answer: Answer }
export const neighbors = [
  { name: "Mây", coat: "grey" },
  { name: "Tép", coat: "ginger" },
  { name: "Nếp", coat: "white" },
] as const satisfies readonly { name: string; coat: Coat }[]
export const finale = neighbors.length * 2
export const mailDelay = 3

// Each neighbor comes back once. Missing a day never skips a chapter.
export function visits(c: Cat) {
  const result: Visit[] = []
  if (Array.isArray(c.neighbors)) {
    for (const v of c.neighbors) {
      if (
        result.length > finale ||
        !Number.isSafeInteger(v?.day) ||
        v.day <= (result.at(-1)?.day ?? 6) ||
        (v.answer !== 0 && v.answer !== 1)
      )
        break
      result.push(v)
    }
  }
  return result
}

export function invitation(g: Game) {
  if (!canMeet(g)) return
  const past = visits(g.cat!)
  if (past.length <= finale && age(g) > (past.at(-1)?.day ?? 0)) return past.length
}

export function festival(c: Cat) {
  return visits(c)[finale]?.answer
}

export function delivery(c: Cat, day: number) {
  const past = visits(c)
  const night = past[finale]
  if (!night || day < night.day + mailDelay) return
  return { past, arrived: night.day + mailDelay, light: night.answer }
}
