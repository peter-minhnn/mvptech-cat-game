import { age, canExplore, log, type Game } from "./game.ts"
import { coatOf } from "./coats.ts"

export const panes = ["Trái", "Giữa", "Phải"]

// A daily route tied to the player's ending. No two consecutive knocks
// share a window, so the cat is never hidden behind the previous cue.
export function knockOrder(path: string, day: number, round: number) {
  const route = parseInt(path, 2)
  let seed = (day * 97 + route * 43 + round * 71) >>> 0
  const result = [(day + route + round) % 3]
  for (let i = 1; i < 3 + round; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    result.push((result[i - 1] + 1 + (seed >>> 31)) % 3)
  }
  return result
}

export function knockRound(g: Game) {
  const state = g.cat?.house?.knocks
  if (!state || (state.round === 3 && state.day !== age(g))) return 0
  return state.round
}

// Only commit a complete answer. A replay, stale gesture or interrupted
// demonstration cannot spend a turn or grant a second photo.
export function finishKnocks(g: Game, day: number, round: number, answer: number[]) {
  const c = g.cat
  const h = c?.house
  const path = h?.bellTrail?.path
  if (
    !c ||
    !canExplore(c) ||
    !h ||
    path?.length !== 3 ||
    age(g) !== day ||
    round !== knockRound(g) ||
    round >= 3
  )
    return false
  const expected = knockOrder(path, day, round)
  if (answer.length !== expected.length || expected.some((p, i) => answer[i] !== p)) return false
  const photos = h.knocks?.photos ?? []
  h.knocks = { day, round: round + 1, photos }
  if (round === 2 && photos.length < 3 && photos.at(-1)?.day !== day) {
    photos.push({ day, coat: coatOf(c), look: h.look })
    log(
      g,
      [
        "Sỏi và " + c.name + " đổi mật hiệu trên mái ngói. Tấm ảnh đầu tiên còn dính một sợi ria.",
        "Hai đứa rình một giọt mưa thi trượt xuống kính. Sỏi thắng sát nút!",
        "Đèn lồng vừa lên, hai chiếc đuôi đã quấn lấy nhau. Đủ bộ ba tấm ảnh với Sỏi rồi.",
      ][photos.length - 1],
    )
  }
  return true
}

// Pointer coordinates are always relative to the whole stage, including
// the narrow gutters where a release should return the kitten safely.
export function paneAt(x: number, y: number) {
  if (!(y >= 0.08 && y <= 0.655)) return
  for (let i = 0; i < 3; i++) {
    if (Math.abs(x - (0.2 + 0.3 * i)) <= 0.135) return i
  }
}
