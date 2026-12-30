// Stable identifiers belong to the cat. The route still controls fees and arrival.
export const coats = [
  "ginger",
  "grey",
  "white",
  "calico",
  "tuxedo",
  "siamese",
  "blue",
  "black",
  "persian",
] as const
export type Coat = (typeof coats)[number]
export const defaultCoat = (origin: number): Coat => coats[origin] ?? "ginger"

export function coatOf(c: { origin: number; coat?: Coat }): Coat {
  return c.coat && coats.includes(c.coat) ? c.coat : defaultCoat(c.origin)
}
