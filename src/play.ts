import { afterExercise, age, care, complete, log, remember, type Game } from "./game.ts"
import { duration, endedMatch, type Match } from "./match.ts"
export { duration, endedMatch, newMatch, offerGame, inProgress, type Match } from "./match.ts"
import { canExplore, sky } from "./room.ts"
import type { Point } from "./pixels.ts"
import { learn } from "./houseState.ts"
import { bubbleCount, connected } from "./bubbles.ts"
import { finishEvent } from "./rally.ts"
import { padAt, padIndex, padX, showing, stepCount } from "./stepGame.ts"

export const activities = {
  wand: ["Cần câu mèo", "Kéo lông vũ qua lại cho bé vồ."],
  hide: ["Trốn tìm", "Chạm vào đôi tai đang ló ra."],
  ball: ["Chuyền bóng", "Kéo thả bóng hoặc chạm bé."],
  bubbles: ["Nối bong bóng", "Vuốt từ số 1 theo thứ tự hoặc chạm từng số."],
  boxes: ["Đoán chiếc hộp", "Dõi theo hộp có bé. Chờ trộn xong rồi chọn."],
  fish: ["Vồ cá giấy", "Chạm cá có sọc để bé vồ. Cẩn thận cá chấm bi!"],
  steps: ["Nhảy đệm", "Nhớ thứ tự bé nhảy rồi chạm lại các đệm."],
  lights: ["Bắt đom đóm", "Chạm đom đóm cho bé nhảy bắt."],
} as const
export type Activity = keyof typeof activities
export const games = Object.keys(activities) as Activity[]
export const width = 240
export const hiding: Point[] = [
  [40, 49],
  [121, 39],
  [199, 50],
  [80, 105],
  [164, 106],
]

export function available(mode: Activity, hour: number) {
  return mode !== "lights" || sky(1, hour).light === "night"
}

// A practice attempt is settled on reveal. Moving to the next round needs no second write.
export function saveStep(m: Match) {
  return m.practice ? m.round + Number(m.phase === "reveal") : Math.floor(m.elapsed / 1000)
}

export const phaseTime = (m: Match) => m.elapsed - m.since
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))

// Keep positions deterministic across reloads without storing a list of targets.
function pick(m: Match, n: number, offset = 0) {
  const noise = Math.sin(m.seed * 31 + m.round * 91 + offset * 17 + 5) * 43758.5453
  return Math.floor((noise - Math.floor(noise)) * n)
}
export const hideAt = (m: Match) => hiding[pick(m, hiding.length)]
export const receiver = (m: Match) => (m.round % 2 ? 153 + pick(m, 53) : 35 + pick(m, 53))
export const boxX = (index: number) => 44 + index * 76
export const fishY = 24
const swim = (m: Match) => m.elapsed / Math.max(245, 530 - m.score * 34)
// Keep the same shoal during the leap, even after the score changes.
export function shoal(m: Match, still: boolean) {
  const striped = pick(m, 3, 7)
  const t = still ? 0 : (m.fishPhase ?? swim(m))
  return [0, 1, 2].map((lane) => {
    const phase = t + lane * 2 + m.round
    return {
      x: boxX(lane) + (still ? 0 : 11 * Math.sin(phase)),
      y: fishY + (still ? 0 : 10 * Math.cos(phase * 1.3)),
      warm: lane === (m.seed + m.round) % 3,
      striped: lane === striped,
    }
  })
}
export function firefly(m: Match, still: boolean): Point {
  const level = still ? 0 : Math.min(1, m.score / 6)
  // Accelerate from the current round, never from the beginning of the match.
  const t = still ? 0 : (m.elapsed + 0.65 * level * phaseTime(m)) / 430
  return [
    (m.round % 2 ? 153 : 47) + pick(m, 41) + (17 + level * 6) * Math.sin(t),
    38 + pick(m, 44, 1) + 14 * ((1 - level) * Math.cos(t * 1.4) + level * Math.sin(2 * t)),
  ]
}

// Pick lanes and depth independently of the cat. Never undo the previous swap immediately.
const lanes = [
  [0, 1],
  [1, 2],
  [0, 2],
]
export function boxTiming(m: Match, still: boolean) {
  // The point is already credited when we reveal the answer.
  const score = m.score - Number(m.hit)
  const swaps = still ? 0 : score < 2 ? 3 : score < 4 ? 4 : 5
  const interval = swaps === 3 ? 500 : swaps === 4 ? 380 : 310
  const t = phaseTime(m)
  const ready = m.phase === "reveal" || t >= (still ? 1500 : 920 + swaps * interval)
  return { swaps, interval, ready, peek: m.phase === "reveal" || t < 780 }
}
export function boxes(m: Match, still: boolean) {
  const initial = pick(m, 3)
  const order = [0, 1, 2]
  const { swaps, interval, ready, peek } = boxTiming(m, still)
  const t = phaseTime(m)
  const positions = order.map(boxX)
  const lift = [0, 0, 0]
  let pair = pick(m, 3, 1)
  for (let i = 0; i < swaps; i++) {
    if (i) pair = (pair + 1 + pick(m, 2, 1 + i)) % 3
    const [a, b] = lanes[pair]
    const p = ready ? 1 : clamp((t - 920 - i * interval) / (interval - 35), 0, 1)
    const delta = ((boxX(b) - boxX(a)) * (1 - Math.cos(p * Math.PI))) / 2
    positions[order[a]] = boxX(a) + delta
    positions[order[b]] = boxX(b) - delta
    if (p < 1) {
      // Separate the arcs even when both boxes cross the middle lane.
      const arc = Math.sin(p * Math.PI)
      const leftBehind = pick(m, 2, 9 + i)
      lift[order[a]] = arc * (leftBehind ? 42 : -22)
      lift[order[b]] = arc * (leftBehind ? -22 : 42)
      break
    }
    const temp = order[a]
    order[a] = order[b]
    order[b] = temp
  }
  return { initial, positions, lift, swaps, ready, peek }
}
export function launchX(from: Point, to: Point) {
  const dy = from[1] - to[1]
  return clamp(dy > 8 ? 120 + (68 * (to[0] - from[0])) / dy : to[0], 12, 228)
}
const transition = (m: Match, phase: Match["phase"]) => {
  m.phase = phase
  m.since = m.elapsed
}
function reveal(m: Match, hit: boolean) {
  m.hit = hit
  m.streak = hit ? (m.streak ?? 0) + 1 : 0
  m.bestStreak = Math.max(m.bestStreak ?? 0, m.streak)
  if (hit) m.score++
  transition(m, "reveal")
}
export function connectBubbles(m: Match, count: number) {
  if (
    m.mode !== "bubbles" ||
    m.phase !== "ready" ||
    endedMatch(m) ||
    !Number.isInteger(count) ||
    count <= connected(m) ||
    count > bubbleCount(m)
  )
    return false
  if (count === bubbleCount(m)) {
    delete m.connected
    reveal(m, true)
  } else m.connected = count
  return true
}

export function replaySteps(m: Match) {
  if (m.mode !== "steps" || endedMatch(m) || m.phase !== "ready" || showing(m)) return false
  m.since = m.elapsed
  delete m.stepAt
  return true
}

export function wandTarget([x, y]: Point): Point {
  return [clamp(x, 26, 214), clamp(y, 32, 82)]
}

export function aim(m: Match, point: Point | null, still: boolean) {
  if (!point || endedMatch(m) || m.phase === "reveal") return
  const [x, y] = point
  if (m.phase === "flight") {
    // The feather follows the drag until the paws leave the ground.
    if (m.mode === "wand" && phaseTime(m) < Math.min(0.38 * flightTime(m), flightTime(m) - 260)) {
      ;[m.x, m.y] = wandTarget(point)
    }
    return
  }
  switch (m.mode) {
    case "steps": {
      const pad = padIndex(x, y)
      if (showing(m) || pad < 0) return
      const step = m.steps ?? 0
      m.x = padX(pad)
      m.stepAt = m.elapsed
      if (pad !== padAt(m, step)) reveal(m, false)
      else {
        m.steps = step + 1
        if (m.steps === stepCount(m)) reveal(m, true)
      }
      break
    }
    case "wand":
      ;[m.x, m.y] = wandTarget(point)
      if (Math.abs(m.x - m.cat) > 30) {
        // Redirect the leap without changing its clock under a moving finger.
        m.leapMs = 280 + Math.abs(m.x - m.cat) * 3
        transition(m, "flight")
      }
      break
    case "ball":
      m.x = clamp(x, 12, 228)
      m.hit = Math.abs(m.x - receiver(m)) <= 29
      transition(m, "flight")
      break
    case "lights": {
      const [a, b] = firefly(m, still)
      if (Math.hypot(x - a, y - b) > 21) return
      m.x = a
      m.y = b
      transition(m, "flight")
      break
    }
    case "fish": {
      const target = shoal(m, still).find((f) => Math.abs(x - f.x) <= 26 && Math.abs(y - f.y) <= 23)
      if (!target) return
      m.fishPhase = still ? 0 : swim(m)
      m.x = target.x
      m.y = target.y
      m.hit = target.striped
      transition(m, "flight")
      break
    }
    case "hide": {
      if (!hiding.some(([a, b]) => Math.hypot(x - a, y - b) < 35)) return
      const [a, b] = hideAt(m)
      m.x = x
      m.y = y
      reveal(m, Math.hypot(x - a, y - b) < 35)
      break
    }
    case "boxes": {
      const row = boxes(m, still)
      if (!row.ready) return
      m.x = boxX(clamp(Math.round((x - 44) / 76), 0, 2))
      reveal(m, m.x === row.positions[row.initial])
    }
  }
}
export function flightTime(m: Match) {
  if (m.mode === "wand" && m.leapMs) return m.leapMs
  if (m.mode === "fish") return 350 + Math.abs(m.x - m.cat)
  return m.mode === "ball" ? 460 : m.mode === "lights" ? 320 : 280 + Math.abs(m.x - m.cat) * 3
}
export function tick(m: Match, ms: number) {
  m.elapsed += Math.max(0, ms)
  if (!m.practice) m.elapsed = Math.min(duration, m.elapsed)
  if (m.phase === "flight" && phaseTime(m) >= flightTime(m)) {
    const success =
      m.mode === "ball" || m.mode === "fish"
        ? m.hit
        : m.mode !== "wand" || Math.abs(m.cat - m.x) > 30
    if (m.mode !== "ball") m.cat = m.x
    reveal(m, success)
  } else if (m.phase === "reveal" && phaseTime(m) >= (m.mode === "lights" ? 260 : 520)) {
    m.round++
    delete m.roll
    delete m.fishPhase
    delete m.leapMs
    if (m.mode === "steps") {
      delete m.steps
      delete m.stepAt
    }
    m.hit = false
    transition(m, "ready")
  }
}

export function checkpoint(g: Game, m: Match) {
  const c = g.cat,
    old = c?.match
  if (
    !c ||
    !canExplore(c) ||
    !old ||
    old.seed !== m.seed ||
    old.mode !== m.mode ||
    old.practice !== m.practice ||
    endedMatch(old) ||
    m.elapsed < old.elapsed
  )
    return
  const saved = (c.match = { ...m })
  if (!endedMatch(saved) || !saved.score) return
  finishEvent(g, saved.mode, saved.score)
  const records = (c.records ??= {})
  const best = records[m.mode] ?? 0
  saved.record = saved.score > best
  if (m.mode === "bubbles" && best < 5 && saved.score >= 5)
    log(g, "Quả bong bóng thứ tư vỡ trên chóp mũi " + c.name + ". Bé ngồi chờ một lúc rồi hắt xì!")
  if (m.mode === "steps" && best < 3 && saved.score >= 3)
    log(g, c.name + " nhảy đúng ba lượt rồi quay lại đệm giữa. Hóa ra bé đã chọn chỗ ngủ trưa.")
  if (saved.record) records[m.mode] = saved.score
  const wasDone = complete(c)
  if (m.mode === "ball") learn(c, "ball")
  if (c.tasks.includes("play")) remember(c, "playful")
  saved.prize = care(g, "play", true)
  afterExercise(c)
  saved.report = !wasDone && complete(c) && age(g) % 30 === 0
}
