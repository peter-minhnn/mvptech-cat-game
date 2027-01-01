import { coatOf } from "./coats.ts"
import { age, canExplore, log, type Game } from "./game.ts"
import { flagDays } from "./houseState.ts"
import type { Activity } from "./play.ts"

// Every pair of daytime games appears once per cycle. Adjacent days share no game.
const events = ["wand", "bubbles", "ball", "boxes", "fish", "hide", "steps"] as const
const pairs = [
  [0, 1],
  [6, 4],
  [2, 3],
  [4, 5],
  [6, 3],
  [0, 2],
  [1, 4],
  [3, 5],
  [6, 1],
  [0, 4],
  [2, 5],
  [1, 3],
  [6, 2],
  [0, 5],
  [3, 4],
  [6, 5],
  [1, 2],
  [0, 3],
  [1, 5],
  [6, 0],
  [2, 4],
] as const
const goals = { wand: 3, bubbles: 2, ball: 2, boxes: 2, fish: 3, hide: 3, steps: 2 }

// The first 15 pairs retain their order between the new cushion days.
// Map old saves onto the same pair so the two progress bits keep their meaning.
const original = pairs.flatMap(([first], i) => (first === 6 ? [] : [i]))
function slotToday(g: Game) {
  const day = age(g)
  const r = g.cat?.house?.rally
  if (!r) return Math.max(0, day - 1) % pairs.length
  const last =
    r.slot !== undefined && Number.isInteger(r.slot) && pairs[r.slot]
      ? r.slot
      : original[(r.day - 1) % original.length]
  return (last + day - r.day) % pairs.length
}

export function rallyToday(g: Game) {
  const day = age(g)
  const rally = g.cat?.house?.rally
  const done = rally?.day === day ? rally.done : 0
  return pairs[slotToday(g)].map((id, i) => {
    const mode = events[id]
    return { mode, target: goals[mode], done: !!(done & (1 << i)) }
  })
}

// Called only for a finished, timed game. Progress follows the cat, not the calendar.
export function finishEvent(g: Game, mode: Activity, score: number) {
  const c = g.cat
  if (!c || !canExplore(c) || !Number.isSafeInteger(score)) return
  const day = age(g)
  const i = rallyToday(g).findIndex((e) => e.mode === mode && !e.done && score >= e.target)
  if (i < 0 || day < 1) return
  const slot = slotToday(g)
  const h = (c.house ??= {})
  if (!h.rally) h.rally = { day, days: 0, done: 0, flags: [] }
  const r = h.rally
  r.slot = slot
  if (r.day !== day) {
    r.day = day
    r.done = 0
  }
  r.done |= 1 << i
  if (r.done !== 3) return
  r.days++
  const next = r.flags.length
  if (next >= flagDays.length || r.days < flagDays[next]) return
  r.flags.push({ day, coat: coatOf(c), look: h.look })
  const tales = [
    " giẫm lên mảnh vải vàng. Lúc nhấc chân lên, bé để lại một ông mặt trời bé xíu.",
    " chạy dọc hành lang, đuôi vểnh cao. Lá cờ thứ hai bay theo bé như một con diều.",
    " nằm cuộn tròn dưới dây cờ. Mình khâu thêm vầng trăng cho vừa cái ôm của bé.",
  ]
  log(g, c.name + tales[next])
}
