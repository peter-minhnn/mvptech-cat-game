import { age, canExplore, log, type Game } from "./game.ts"
import { petZones, rubCheek, type PetZone } from "./houseState.ts"

export type ContactKind = PetZone | "call" | "knead"
export type ContactAction = (kind: "stroke" | "call" | "cheek" | "chin") => void
export const strokes = {
  ear: "Gãi tai",
  cheek: "Xoa má",
  chin: "Gãi cằm",
} as const
export const reactions = {
  ear: "Tai bé khẽ giật, rồi nghiêng về phía tay bạn.",
  cheek: "Rừ rừ… Bé dụi má vào tay bạn.",
  chin: "Bé ngửa cằm, mắt lim dim…",
  knead: "Bé đạp sữa rồi! Hai chân bé cứ nhịp nhàng như thế.",
} as const

// Coordinates are relative to the pet canvas, including the space for the tail.
// A narrow dead band prevents switching back and forth near a boundary.
export function zoneAt(x: number, y: number, previous?: PetZone): PetZone | undefined {
  if (!(x >= 0.06 && x <= 0.85 && y >= 0 && y <= 0.56)) return
  if (y < (previous === "ear" ? 0.25 : 0.22)) return "ear"
  if (y > (previous === "chin" ? 0.43 : 0.46) && Math.abs(x - 0.44) < 0.21) return "chin"
  return "cheek"
}

export function strokedToday(g: Game, zone: PetZone) {
  const visit = g.cat?.house?.cuddles
  return visit?.day === age(g) && visit.zones.includes(zone)
}

export function nextStroke(g: Game): PetZone {
  return petZones.find((zone) => !strokedToday(g, zone)) ?? "cheek"
}

// The room is free play. Only the existing play panel can grant a care task.
export function finishStroke(g: Game, zone: PetZone, side = 0) {
  const cat = g.cat
  if (!cat || !canExplore(cat) || !petZones.includes(zone)) return false
  if (zone === "cheek" && side) rubCheek(cat, side)
  const house = (cat.house ??= {})
  const day = age(g)
  if (house.cuddles?.day !== day) house.cuddles = { day, zones: [], days: house.cuddles?.days ?? 0 }
  const visit = house.cuddles
  if (visit.zones.includes(zone)) return false
  visit.zones.push(zone)
  if (visit.zones.length < petZones.length) return false
  visit.days++
  if (visit.days === 1)
    log(g, cat.name + " đặt hai chân lên tay mình. Lần đầu mình thấy bé đạp sữa.")
  else if (visit.days === 3)
    log(g, "Mình vừa ngồi xuống, " + cat.name + " đã tự tìm đến lòng bàn tay cũ.")
  else if (visit.days === 7)
    log(g, "Vừa đạp sữa vừa ngủ gật, " + cat.name + " vẫn để một chân nhỏ trên cổ tay mình.")
  return true
}
