import { age, log, type Game } from "./game.ts"
import { mailFor, type PawInk } from "./postcard.ts"

export const clues = {
  window: {
    label: "Cửa sổ",
    riddle: "Tìm nơi bé ngồi đếm hạt mưa.",
    found: "Có vệt mũi bé xíu trên kính!",
  },
  shelf: {
    label: "Kệ sách",
    riddle: "Năm cuốn sách đứng cạnh một chậu cây.",
    found: "Một sợi chỉ thò ra giữa hai trang sách!",
  },
  drawer: {
    label: "Tủ gỗ",
    riddle: "Hai ngăn kéo, một cuốn sách nằm trên.",
    found: "Một mẩu giấy gói kẹt trong ngăn kéo!",
  },
  basket: {
    label: "Giỏ ngủ",
    riddle: "Bé cuộn tròn ngủ trưa ở đâu nhỉ?",
    found: "Có chiếc nơ lẫn trong chăn!",
  },
} as const
export type Hideout = keyof typeof clues
export const spots = Object.keys(clues) as Hideout[]
export const routes = {
  red: ["drawer", "shelf", "window"],
  blue: ["basket", "window", "shelf"],
} as const satisfies Record<PawInk, readonly Hideout[]>
export const colors = { red: "Đỏ son", blue: "Xanh biển" }
export const gifts = {
  red: { name: "Gối trái tim", note: "Mực khâu hai dấu chân lên gối. Một của bé, một của Mực." },
  blue: { name: "Cá bông", note: "Chú cá vẽ từ dấu chân xanh giờ đã bơi vào lòng bé!" },
}

// A second matching print is a decoy. The riddle also works without color.
export function printInk(place: Hideout, route: readonly Hideout[], step: number, ink: PawInk) {
  const match = route[step]
  const decoy = route[step + 1] ?? spots.find((s) => !route.includes(s))
  return place === match || place === decoy ? ink : ink === "red" ? "blue" : "red"
}

export function findPrint(g: Game, step: number, place: Hideout) {
  const mail = mailFor(g)
  if (!mail?.reply || mail.step !== step || step >= 3 || routes[mail.reply.ink][step] !== place)
    return false
  g.cat!.postcard!.trail = { step: step + 1 }
  return true
}

export function unwrap(g: Game) {
  const mail = mailFor(g)
  if (!mail?.reply || mail.step !== 3 || mail.giftDay) return false
  g.cat!.postcard!.trail = { step: 3, opened: age(g) }
  const { name, note } = gifts[mail.reply.ink]
  log(g, "Quà của Mực • " + name + ". " + note)
  return true
}
