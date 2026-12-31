import { dreamPath } from "./dream.ts"
import type { Cat } from "./game.ts"
import type { Coat } from "./coats.ts"
import { postcardFor } from "./postcard.ts"

export const kinds = { blue: ["sun", "cloud"], red: ["heart", "paw"] } as const
export type Flower = (typeof kinds)[keyof typeof kinds][number]
export type Pot = "peach" | "sea" | "honey"
export type Perch = "head" | "flower"
export type Sill = "bell" | "fish"
export type Visit = { perch: Perch; day: number; photo?: { day: number; coat: Coat } }
export type Plant = {
  pot: Pot
  planted: number
  drops: number
  watered?: number
  bloom?: number
  visit?: Visit
}
export type Garden = {
  plots: Partial<Record<Flower, Plant>>
  shown: Flower
  preview?: Flower
  firstPhoto?: Flower
  sill?: Sill
}
export type Seed = { flower: Flower; day: number }

// One seed per ending, in discovery order, including mornings recorded before the garden existed.
export function seedsFor(c: Cat, day: number): Seed[] {
  const mail = postcardFor(c, day)
  const seeds: Seed[] = []
  if (!mail?.giftDay || !mail.reply) return seeds
  const ink = mail.reply.ink
  for (let i = c.log.length - 1; i >= 0 && seeds.length < 2; i--) {
    const entry = c.log[i]
    if (
      entry?.dream !== true ||
      !Number.isSafeInteger(entry.day) ||
      entry.day <= mail.giftDay ||
      entry.day > day
    )
      continue
    const path = dreamPath(ink, entry)
    if (path === undefined) continue
    const flower = kinds[ink][path]
    if (!seeds.some((s) => s.flower === flower)) seeds.push({ flower, day: entry.day })
  }
  return seeds
}
