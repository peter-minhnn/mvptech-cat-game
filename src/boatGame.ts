import { coatOf } from "./coats.ts"
import { age, log, type Cat, type Game } from "./game.ts"
import { canSail, laps, type Drawing, type Wish } from "./boatState.ts"

export const drawings = { fish: "Cá vàng", star: "Ngôi sao" }
export const wishes = { home: "Luôn có bạn ăn cùng", travel: "Cùng đi thật xa" }

export function letter(c: Cat) {
  return c.lunch?.flavor === c.taste?.favorite
    ? "Trán cậu còn đau không? Tớ tìm thấy hạt cuối cùng rồi. Nó mắc trên nơ tớ! Mình đua thuyền nhé? — Mực"
    : "Tớ rửa tô xanh rồi. Thử thả xuống nước, nó nổi như thuyền ấy! Cậu vẽ cờ cho thuyền mình nhé? — Mực"
}

// A release is one move. Store the destination before the boat coasts to it.
export function launchBoat(g: Game) {
  if (!canSail(g) || g.cat!.boat) return false
  g.cat!.boat = { distance: 1, strokes: [] }
  return true
}
export function wave(g: Game, push: number) {
  const b = g.cat?.boat
  if (!b || !canSail(g) || b.distance === 100 || !Number.isFinite(push) || push <= 0) return false
  b.distance = Math.min(100, b.distance + Math.max(18, Math.min(50, Math.round(push))))
  return true
}
export function readBoat(g: Game) {
  const b = g.cat?.boat
  if (!canSail(g) || b?.distance !== 100 || b.read) return false
  b.read = true
  return true
}
export function sendDrawing(g: Game, reply: Drawing) {
  const b = g.cat?.boat
  if (!canSail(g) || !b?.read || b.reply || !Object.hasOwn(drawings, reply)) return false
  b.reply = reply
  log(
    g,
    "Chiếc thuyền giấy của Mực • Bé gửi lại hình " +
      drawings[reply].toLowerCase() +
      ". Mực cắt ngay một lá cờ cho thuyền của bé.",
  )
  return true
}
export const score = (strokes: number[]) => strokes.reduce((sum, n) => sum + n, 0)
export function paddle(g: Game, turn: number, points: number) {
  const b = g.cat?.boat
  if (
    !canSail(g) ||
    !b?.reply ||
    b.strokes.length !== turn ||
    turn >= laps ||
    ![1, 2, 3].includes(points)
  )
    return false
  b.strokes.push(points)
  if (b.strokes.length === laps) {
    if (!b.best) log(g, "Đua thuyền cùng Mực • Hai lá cờ về đích. Mực rủ bé tối nay ra bờ nước thả đèn.")
    b.best = Math.max(b.best ?? 0, score(b.strokes))
  }
  return true
}
export function restartRace(g: Game) {
  const b = g.cat?.boat
  if (!canSail(g) || !b?.reply || b.strokes.length !== laps) return false
  b.strokes = []
  return true
}
export function lightLantern(g: Game, wish: Wish) {
  const c = g.cat,
    b = c?.boat
  if (!c || !canSail(g) || !b?.best || b.photo || !Object.hasOwn(wishes, wish)) return false
  b.photo = { day: age(g), coat: coatOf(c), wish }
  log(g, "Đêm hoa đăng • “" + wishes[wish] + ".” Hai chiếc đèn chạm nhau rồi trôi thành một đôi.")
  return true
}
