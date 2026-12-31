import { age, canExplore, canMeet, care, log, type Cat, type Flavor, type Game } from "./game.ts"

export const flavors = { tuna: "Cá ngừ", chicken: "Thịt gà" } as const

// Only the invitation needs a finished snack. A shared bowl can wait for another day.
export function canInviteMuc(g: Game) {
  const c = g.cat
  return !!(
    c?.taste?.found &&
    canMeet(g) &&
    !c.lunch?.day &&
    (c.lunch || (c.refill?.food && c.refill.water))
  )
}

export function inviteMuc(g: Game) {
  if (!canInviteMuc(g)) return false
  const c = g.cat!
  c.lunch ??= { flavor: c.taste!.favorite, slide: 0 }
  return true
}

// A quick tap tries the other flavour once, then uses this cat's favourite.
export function flavorFor(c: Cat): Flavor {
  if (c.refill?.flavor) return c.refill.flavor
  if (c.taste?.found) return c.taste.favorite
  return c.taste?.first === "tuna" ? "chicken" : "tuna"
}

export function chooseFlavor(c: Cat, flavor: Flavor) {
  if (!c.refill || c.refill.food || !canExplore(c) || !Object.hasOwn(flavors, flavor)) return false
  c.refill.flavor = flavor
  return true
}

// Commit the food and its memory together. Previewing a bag never counts as a tasting.
export function feedSnack(g: Game, round: number) {
  const c = g.cat
  if (!c?.refill || c.refill.round !== round || c.refill.food || !canExplore(c)) return false
  const flavor = flavorFor(c)
  care(g, "food")
  if (!c.refill.food) return false
  c.refill.flavor = flavor
  const taste = (c.taste ??= { first: flavor, favorite: Math.random() < 0.5 ? "tuna" : "chicken" })
  if (!taste.found && flavor !== taste.first) {
    taste.found = age(g)
    const name = flavors[taste.favorite].toLowerCase()
    log(
      g,
      c.name +
        " đã thử cả hai vị. Vừa nghe túi hạt " +
        name +
        " sột soạt, bé tha tô đến đặt ngay dưới chân mình!",
    )
  }
  return true
}
