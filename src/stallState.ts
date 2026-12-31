import type { Game } from "./game.ts"
import type { Pair } from "./guestBook.ts"

export const scorched = 3800
export const stallPay = 50
export const stallReceipt = (name: string) =>
  "Quầy bánh chợ đêm • +" + stallPay + " xu. " + name + " giao đủ ba chiếc bánh còn nóng."

export type Stall = {
  guests: Pair
  seed: number
  served: number
  step: "mould" | "pour" | "bake" | "burnt" | "serve" | "done"
  heat: number
}

export function validStall(g: Game, s: Stall) {
  return (
    !g.shift &&
    g.shifts < g.limit &&
    Array.isArray(s.guests) &&
    s.guests.length === 2 &&
    !!g.cat?.regulars?.groups?.some(
      ({ guests }) => guests[0] === s.guests[0] && guests[1] === s.guests[1],
    ) &&
    Number.isInteger(s.seed) &&
    s.seed >= 0 &&
    s.seed < 6 &&
    Number.isInteger(s.served) &&
    s.served >= 0 &&
    (s.step === "done"
      ? s.served === 3
      : s.served < 3 && ["mould", "pour", "bake", "burnt", "serve"].includes(s.step)) &&
    (s.step === "bake" ? Number.isInteger(s.heat) && s.heat >= 0 && s.heat < scorched : s.heat === 0)
  )
}
