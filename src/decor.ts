import { canExplore, log, remainingCare, type Game } from "./game.ts"
import type { Gesture, Pose } from "./pixels.ts"

export const baskets = ["wicker", "berry", "whale", "moon"] as const
export const rugs = ["blue", "daisy", "koi", "stars"] as const
export type Basket = (typeof baskets)[number]
export type Rug = (typeof rugs)[number]
export type Item = Basket | Rug
export type Decor = { basket: Basket; rug: Rug; owned: Item[] }

type Design = { name: string; cost: number; pose: Pose; reaction?: { gesture: Gesture }; line: string }
export const designs: Record<Item, Design> = {
  wicker: { name: "Giỏ mây", cost: 0, pose: "sleeping", line: "Cuộn tròn trong chiếc chăn quen." },
  berry: {
    name: "Giỏ dâu",
    cost: 60,
    pose: "lying",
    reaction: { gesture: "sniff" },
    line: "Khịt khịt… có mùi dâu thật không ta?",
  },
  whale: {
    name: "Giỏ cá voi",
    cost: 90,
    pose: "lying",
    reaction: { gesture: "bell" },
    line: "Tai vểnh lên nghe bong bóng vỡ.",
  },
  moon: { name: "Giỏ trăng non", cost: 120, pose: "sleeping", line: "Bé mơ thấy mình ngủ trên mây." },
  blue: { name: "Thảm xanh", cost: 0, pose: "happy", line: "Bé ngồi chờ bạn vuốt ve." },
  daisy: { name: "Thảm cúc", cost: 60, pose: "belly", line: "Lăn một vòng, bụng nở đầy hoa!" },
  koi: {
    name: "Thảm cá koi",
    cost: 90,
    pose: "bat",
    reaction: { gesture: "left" },
    line: "Khều mãi, sao cá chẳng bơi đi nhỉ?",
  },
  stars: {
    name: "Thảm sao băng",
    cost: 120,
    pose: "pounce",
    reaction: { gesture: "right" },
    line: "Bé giơ chân đón một ngôi sao.",
  },
}

export function isBasket(id: Item): id is Basket {
  return (baskets as readonly Item[]).includes(id)
}

// Furniture belongs to this home. Older saves start with both original pieces.
export function furnishings(g: Game): Decor {
  const d = g.decor
  const owned = Array.isArray(d?.owned) ? d.owned : []
  return {
    owned,
    basket: d && baskets.includes(d.basket) && owned.includes(d.basket) ? d.basket : "wicker",
    rug: d && rugs.includes(d.rug) && owned.includes(d.rug) ? d.rug : "blue",
  }
}

export function offer(g: Game, id: Item) {
  const { basket, rug, owned } = furnishings(g)
  const price = owned.includes(id) ? 0 : designs[id].cost
  const reserve = remainingCare(g)
  const short = price ? Math.max(0, price + reserve - g.coins) : 0
  return { placed: id === basket || id === rug, price, reserve, short }
}

export function place(g: Game, id: Item) {
  if (!g.cat || !canExplore(g.cat) || !Object.hasOwn(designs, id)) return false
  const { placed, price, short } = offer(g, id)
  if (placed || short) return false
  const d = furnishings(g)
  if (price) {
    g.coins -= price
    d.owned.push(id)
    log(g, "Mua " + designs[id].name.toLowerCase() + " • " + price + " xu.")
  }
  if (isBasket(id)) d.basket = id
  else d.rug = id
  g.decor = d
  return true
}
