import { age, log, type Game } from "./game.ts"
import { mailFor, type PawInk, type Mail } from "./postcard.ts"

export function readPostcard(g: Game) {
  const card = mailFor(g)
  if (!card || card.read) return false
  g.cat!.postcard = { read: age(g) }
  return true
}

export function stampPostcard(g: Game, ink: PawInk) {
  const card = mailFor(g)
  if (!card?.read || card.reply || (ink !== "red" && ink !== "blue")) return false
  g.cat!.postcard = { read: card.read, reply: { day: age(g), ink } }
  log(
    g,
    "Bưu thiếp từ khu phố • " +
      g.cat!.name +
      " gửi Mực một dấu chân " +
      (ink === "red" ? "đỏ son." : "xanh biển."),
  )
  return true
}

export function messageFor({ past, light }: Mail) {
  const paper = past[1].answer ? "chiếc lá" : "ngôi sao"
  const knot = past[3].answer ? "chiếc nơ" : "quả len"
  const lantern = past[5].answer ? "trăng giấy" : "cá giấy"
  const sky = light ? "Cả phố hóa thành biển!" : "Tối rồi mà mái nhà vẫn có nắng!"
  return ["Tớ nhận ra " + paper + ", " + knot + " và " + lantern + " của tụi mình.", sky]
}

export const lightNames = ["Nắng mật", "Biển đêm"] as const
