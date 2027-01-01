import type { Match } from "./match.ts"

// The route belongs to the score, not the attempt. A miss repeats the same route.
function level(m: Match) {
  return m.score - Number(m.phase === "reveal" && m.hit)
}
export const stepCount = (m: Match) => Math.min(5, 2 + level(m))
export const beat = 720
export const jump = 355
export const lead = 240
export const padY = 103
export const padX = (i: number) => 44 + 76 * i

export function padIndex(x: number, y: number) {
  const i = Math.round((x - padX(0)) / 76)
  return i >= 0 && i <= 2 && Math.abs(y - padY) <= 19 && Math.abs(x - padX(i)) <= 36 ? i : -1
}

export function padAt(m: Match, index: number) {
  const n = level(m)
  // Rotate the first landing, then choose between the other two pads at each step.
  let pad = (m.seed + n) % 3
  const bits = Math.imul(m.seed + 1 + n * 37, 0x45d9f3b) >>> 17
  for (let i = 0; i < Math.min(index, 4); i++) pad = (pad + 1 + ((bits >>> i) & 1)) % 3
  return pad
}

export function showing(m: Match) {
  return m.phase === "ready" && m.elapsed - m.since < lead + stepCount(m) * beat + jump
}

// -1 is the short lead-in or the return hop. The caption changes on landing.
export function landing(m: Match) {
  const age = m.elapsed - m.since - lead
  if (age < jump || age >= stepCount(m) * beat) return -1
  return Math.floor((age - jump) / beat)
}

export function stepHint(m: Match) {
  if (m.phase === "reveal")
    return m.hit
      ? "Đúng cả chuỗi! Giỏi quá!"
      : "Đệm " + (padAt(m, m.steps ?? 0) + 1) + " cơ! Xem bé làm lại nhé."
  if (!showing(m)) return "Đến lượt bạn · " + (m.steps ?? 0) + "/" + stepCount(m) + " bước"
  const i = landing(m)
  return i < 0 ? "Nhìn chân bé nhé!" : "Bước " + (i + 1) + " · Đệm " + (padAt(m, i) + 1)
}
