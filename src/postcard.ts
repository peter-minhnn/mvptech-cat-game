import { age, canMeet, type Cat, type Game } from "./game.ts"
import { delivery } from "./neighbors.ts"

export type PawInk = "red" | "blue"
type Reply = { ink: PawInk; day: number }
export type Postcard = { read: number; reply?: Reply; trail?: { step: number; opened?: number } }

// Like the visits, dates on a postcard count from the day this cat arrived.
export function postcardFor(cat: Cat, day: number) {
  const card = delivery(cat, day)
  if (!card) return
  const record = cat.postcard
  const read =
    record && Number.isSafeInteger(record.read) && record.read >= card.arrived && record.read <= day
      ? record.read
      : undefined
  const mark = record?.reply
  const reply =
    read &&
    mark &&
    Number.isSafeInteger(mark.day) &&
    mark.day >= read &&
    mark.day <= day &&
    (mark.ink === "red" || mark.ink === "blue")
      ? mark
      : undefined
  const trail = record?.trail
  const step =
    reply && trail && Number.isInteger(trail.step) && trail.step >= 1 && trail.step <= 3 ? trail.step : 0
  const opened = trail?.opened
  const giftDay =
    reply &&
    step === 3 &&
    opened !== undefined &&
    Number.isSafeInteger(opened) &&
    opened >= reply.day &&
    opened <= day
      ? opened
      : undefined
  return { ...card, read, reply, step, giftDay }
}

export function mailFor(g: Game) {
  return canMeet(g) ? postcardFor(g.cat!, age(g)) : undefined
}

export type Mail = NonNullable<ReturnType<typeof postcardFor>>
