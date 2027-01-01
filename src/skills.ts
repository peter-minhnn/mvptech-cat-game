import { age, canExplore, log, remember, type Cat, type Game } from "./game.ts"
import { sky } from "./room.ts"

export const tricks = ["five", "turn", "down", "pretend"] as const
export type Trick = (typeof tricks)[number]
export const names = { five: "Đập tay", turn: "Xoay vòng", down: "Nằm xuống", pretend: "Giả vờ ngủ" }
export const goal = 3

export type Lessons = {
  choice: Trick
  marks: Partial<Record<Trick, number>>
  rain?: 1 | 2 | 3
  keepsake?: number
}

export function levelOf(c: Cat, trick: Trick) {
  return c.lessons?.marks[trick] ?? 0
}
export function learned(c: Cat) {
  return tricks.filter((t) => levelOf(c, t) === goal)
}

export function showOff(c: Cat, turn: number) {
  if (!canExplore(c) || !c.tasks.includes("food") || turn % 5 !== 0) return
  const ready = learned(c)
  if (ready.length) return ready[(turn / 5) % ready.length]
}

function book(c: Cat) {
  return (c.lessons ??= { choice: "five", marks: {} })
}

export function selectTrick(c: Cat, trick: Trick) {
  if (canExplore(c)) book(c).choice = trick
}

function master(g: Game, trick: Trick) {
  const c = g.cat!
  if (levelOf(c, trick) === goal) return
  book(c).marks[trick] = goal
  log(g, c.name + " đã tự làm được trò " + names[trick].toLowerCase() + "!")
}

// One mark per cue. A performance never awards extra stamps, coins or habit votes.
export function practice(g: Game, trick: Trick) {
  const c = g.cat
  if (!c || !canExplore(c)) return
  const lessons = book(c)
  lessons.choice = trick
  const n = levelOf(c, trick)
  if (n === goal) return goal
  if (n + 1 === goal) master(g, trick)
  else lessons.marks[trick] = n + 1
  remember(c, trick === "turn" || trick === "pretend" ? "playful" : "close")
  return n + 1
}

// A started story can continue after the rain stops. It never consumes a daily letter.
export function rainyInvitation(g: Game) {
  const c = g.cat
  return !!(
    c &&
    canExplore(c) &&
    !c.lessons?.keepsake &&
    (c.lessons?.rain || (levelOf(c, "five") > 0 && sky(age(g), 12).rain))
  )
}

export function startRain(g: Game) {
  const c = g.cat
  if (!c || !canExplore(c) || (!c.lessons?.keepsake && !rainyInvitation(g))) return
  const lessons = book(c)
  if (!lessons.rain || lessons.rain === 3) lessons.rain = 1
}

export function nextRain(g: Game) {
  const c = g.cat
  if (!c || !canExplore(c) || !c.lessons?.rain) return
  const lessons = c.lessons
  if (lessons.rain === 1) lessons.rain = 2
  else if (lessons.rain === 2) {
    lessons.rain = 3
    if (lessons.keepsake) return
    lessons.keepsake = age(g)
    master(g, "five")
    log(
      g,
      "Bí mật ngày mưa • " +
        c.name +
        " đã lén tập đập tay trên ô cửa. Một dấu chân nhỏ còn in trên kính.",
    )
  }
}

// Coordinates are in the stage's pixel grid, independent of device size.
export function cueMatches(trick: Trick, points: [number, number][], ms: number) {
  if (!points.length) return false
  if (trick === "five") return true
  if (trick === "pretend") return ms >= 600
  const [x, y] = points[0]
  const [u, v] = points[points.length - 1]
  if (trick === "down") return v - y >= 24 && v - y > Math.abs(u - x)
  return Math.abs(cueRotation(points)) >= 1.5 * Math.PI
}

// Clockwise is positive on the screen. Ignore shortcuts through the centre.
export function cueRotation(points: [number, number][]) {
  let rotation = 0,
    previous: number | undefined
  for (const [px, py] of points) {
    if (Math.hypot(px - 112, py - 64) < 12) {
      previous = undefined
      continue
    }
    const a = Math.atan2(py - 64, px - 112)
    if (previous !== undefined) {
      const d = a - previous
      rotation += Math.atan2(Math.sin(d), Math.cos(d))
    }
    previous = a
  }
  return rotation
}
