import type { Point } from "./pixels.ts"
import { beat, jump, lead, padAt, showing, stepCount } from "./stepGame.ts"
import { aim, endedMatch, flightTime, launchX, phaseTime, type Match } from "./play.ts"
import { catchY, serveY, type Layout } from "./playLayout.ts"

const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(x, max))

// Pointer samples stay local. Never persist a held pointer across a pause or resize.
export function grabBall(l: Layout, start: Point, time: number) {
  return {
    start,
    last: start,
    time,
    x: l.centre,
    y: serveY,
    speed: 0,
    target: undefined as number | undefined,
    cancel: undefined as { time: number; x: number; y: number } | undefined,
  }
}
export type Grip = ReturnType<typeof grabBall>

export function pullBall(l: Layout, grip: Grip, p: Point, time: number) {
  const dx = p[0] - grip.start[0],
    dy = p[1] - grip.start[1]
  if (grip.target === undefined && Math.hypot(dx, dy) < 2) return
  const dt = Math.max(1, time - grip.time)
  const speed = Math.hypot(p[0] - grip.last[0], p[1] - grip.last[1]) / dt
  // Smooth the last part of a flick so a stationary pointerup doesn't kill its momentum.
  grip.speed = Math.max(clamp(speed / 0.6, 0, 1), grip.speed * Math.exp(-dt / 75))
  grip.time = time
  grip.last = p
  grip.x = clamp(l.centre + dx, 15, l.w - 15)
  grip.y = clamp(serveY + dy, catchY + 7, serveY)
  const end = l.input("ball", p)!
  // Releasing over the cat passes directly, including a swipe begun off the ball.
  grip.target =
    p[1] <= catchY && grip.start[1] > catchY
      ? clamp(end[0], 12, 228)
      : launchX(l.input("ball", grip.start)!, end)
}

export function rollBall(m: Match, l: Layout, p: Point, still: boolean, grip?: Grip) {
  if (m.mode !== "ball" || m.phase !== "ready" || endedMatch(m)) return
  const ready = m.since
  aim(m, [grip?.target ?? l.fieldX(p[0]), 0], still)
  m.roll = {
    x: grip ? l.fieldX(grip.x) : 120,
    y: grip?.y ?? serveY,
    speed: grip?.speed ?? 0,
    ready,
  }
}

// Keep the scoring window unchanged. The flick sets initial speed, friction slows
// the roll, and the paw briefly compresses the yarn before sending it back.
export function ballPose(m: Match, l: Layout, still: boolean, grip?: Grip) {
  const age = phaseTime(m)
  const moving = m.phase === "flight"
  const returning = m.phase === "reveal"
  const elapsed = moving ? age / flightTime(m) : (age - 55) / 425
  const t = still ? 1 : clamp(elapsed, 0, 1)
  const speed = clamp(m.roll?.speed ?? 0, 0, 1)
  const distance = t + (moving ? 0.2 + 0.68 * speed : 0.75) * t * (1 - t)
  const u = moving ? distance : returning ? 1 - distance : 0
  const startX = moving ? l.xAt(m.roll?.x ?? 120) : l.centre
  const startY = moving ? (m.roll?.y ?? serveY) : serveY
  const cancel = grip?.cancel
  const release = cancel ? ease((m.elapsed - cancel.time) / 225) : 0
  const handX = cancel ? cancel.x + (l.centre - cancel.x) * release : grip?.x
  const handY = cancel ? cancel.y + (serveY - cancel.y) * release : grip?.y
  const x = clamp(handX ?? startX + (l.xAt(m.x) - startX) * u, 14, l.w - 15)
  const ground = handY ?? startY + (catchY - startY) * u
  const arc = still
    ? 0
    : moving
      ? 16 * speed * t * (1 - t)
      : returning && m.hit
        ? 8 * Math.abs(Math.sin(t * Math.PI * 2)) * (1 - t)
        : 0
  const lift = still ? 0 : (grip ? 3 * (1 - release) : moving && m.roll ? 3 * (1 - t) : 0) + arc
  const squash =
    still || !m.hit ? 0 : returning ? Math.max(0, 1 - age / 95) : Math.max(0, (t - 0.88) / 0.12)
  const radius = 14 - 3 * clamp((serveY - ground) / (serveY - catchY), 0, 1)
  const angle = still ? 0 : (x - l.centre) / 13
  return { x, y: ground - lift, ground, lift, squash, radius, angle }
}

// Project the same timed route onto each room. No per-frame sprite allocation.
export function cushionHops(xs: number[], floor: number) {
  const centre = xs[1]
  const pose = { x: centre, y: floor, air: 0, press: 0, dir: 1 }
  return (m: Match, still: boolean) => {
    pose.x = centre
    pose.y = floor
    pose.dir = 1
    pose.air = pose.press = 0
    if (still || !showing(m)) return pose

    const elapsed = phaseTime(m) - lead
    const step = Math.max(0, Math.floor(elapsed / beat))
    const ms = elapsed - step * beat
    const from = step ? xs[padAt(m, step - 1)] : centre
    const to = step < stepCount(m) ? xs[padAt(m, step)] : centre
    const t = clamp(ms / jump, 0, 1)
    pose.air = 4 * t * (1 - t)
    // Let the cushion sink just after contact.
    const impact = ms - jump
    pose.press = ease(impact / 55) - ease((impact - 55) / 125)
    pose.dir = to < from ? -1 : 1
    pose.x = from + (to - from) * ease(t)
    pose.y += -28 * pose.air + 3 * pose.press
    return pose
  }
}

export function ease(value: number) {
  const u = clamp(value, 0, 1)
  return u * u * (3 - 2 * u)
}

// Push off, touch the toy at the apex, then absorb the landing. The two
// horizontal arcs meet at zero velocity, including when the toy is near a wall.
export function pounce(progress: number, start: number, contact: number, end: number) {
  const rise = ease((progress - 0.18) / 0.45)
  const land = ease((progress - 0.63) / 0.37)
  return {
    x: start + (contact - start) * ease((progress - 0.06) / 0.57) + (end - contact) * land,
    air: rise - land,
    crouch:
      ease(progress / 0.13) -
      ease((progress - 0.13) / 0.13) +
      0.72 * ease((progress - 0.84) / 0.16),
  }
}

// The ribbon trails a change of direction and oscillates briefly after release.
export function featherSpring() {
  let last: number | undefined
  let offset = 0,
    velocity = 0,
    time = 0,
    held = false
  return (target: number, now: number, holding: boolean) => {
    const dt = clamp(now - time, 0, 64) / 1000
    if (last !== undefined) velocity += clamp((last - target) * 3.8, -135, 135)
    if (held && !holding) velocity += target < 120 ? 72 : -72
    held = holding
    last = target
    time = now
    velocity -= 210 * offset * dt
    velocity *= Math.exp(-9 * dt)
    offset = clamp(offset + velocity * dt, -9, 9)
    return offset
  }
}
