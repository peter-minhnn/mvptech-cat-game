import type { Trip } from "../room"
import type { Object3D } from "three"
import { kickYarn } from "./roll.ts"
import { trayLook, trayPaw } from "../careFace.ts"

// Keep the route in viewport units like other walks. Stop short of the ball
// so a forepaw, not the middle of the torso, arrives at the target.
export function approach(width: number, size: number, ballX: number) {
  const gap = ballX - width / 2
  if (!Number.isFinite(gap) || !(size > 0 && width > 0) || Math.abs(gap) < size * 0.27) return
  const travel = Math.min(Math.abs(gap) - size * 0.15, width / 2 - size * 0.4, size * 1.35)
  if (travel < size * 0.1 || Math.abs(gap) - travel > size * 0.3) return
  return (Math.sign(gap) * travel * 100) / width
}

// Sample once when a walk starts. Never retarget a moving or held toy.
export function yarnRoute(pet: HTMLElement | null) {
  const room = pet?.parentElement
  const yarn = room?.querySelector<HTMLButtonElement>(".floor-toy:enabled:not(:active)")
  if (!pet || !room || !yarn || !kickYarn.has(yarn) || !room.querySelector(".modeled")) return
  if (yarn.hasAttribute("data-air") || yarn.hasAttribute("data-nudge")) return
  const rect = yarn.getBoundingClientRect()
  return approach(room.clientWidth, pet.offsetWidth, rect.left + rect.width / 2)
}

export function touchesYarn(feet: Object3D[], size: number, x: number, y: number, radius: number) {
  const reach = radius + size * 0.059
  for (const foot of feet) {
    const m = foot.matrixWorld.elements
    if (Math.hypot(m[12] - x, m[13] + y) <= reach) return true
  }
  return false
}

function ease(t: number) {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}

// Pose offsets for the existing rig. The room clock pauses with the renderer.
export class Curiosity {
  weakness = 0
  crouch = 0
  flick = 0
  paw = 0
  gaze = 0
  down = 0
  nuzzle = 0
  bask = 0
  private elapsed = 0
  private subject?: Trip | "yarn"

  sample(subject: Trip | "yarn" | undefined, dt: number, rain: boolean, close = false) {
    if (this.subject !== subject) {
      this.subject = subject
      this.elapsed = 0
    }
    this.elapsed += dt
    const t = this.elapsed
    this.gaze = this.down = this.paw = 0
    this.nuzzle = this.bask = 0
    let low = 0
    let tail = 0
    if (subject === "yarn") {
      // Sink into the rug, twitch twice, then release into the first step.
      low = 0.78 * ease(t / 0.32) * (1 - ease((t - 0.52) / 0.38))
      tail = low * Math.sin(t * 18) * 0.48
    } else if (subject === "nuzzle") {
      // Press a cheek against the hand, pull back, then lean in once more.
      const first = ease(t / 0.62) * (1 - ease((t - 0.94) / 0.64))
      const second = close ? ease((t - 1.55) / 0.55) * (1 - ease((t - 2.5) / 0.65)) : 0
      this.nuzzle = first + second
      this.down = -0.64 * this.nuzzle
      tail = this.nuzzle * 0.28
    } else if (subject === "sunbath" && !rain) {
      // Let the paws settle first. Look up again before the return walk.
      this.bask = ease((t - 0.42) / 0.85) * (1 - ease((t - 4.75) / 0.95))
      this.down = -0.82 * this.bask
      this.gaze = -0.55 * this.bask
      tail = this.bask * (0.11 + 0.09 * Math.sin(t * 2.6))
    } else if (subject === "tray" && dt > 0) {
      const look = trayLook(t)
      this.paw = 0.86 * trayPaw(t)
      this.gaze = -0.92 * look
      this.down = 1.2 * look - 0.2
      low = 0.18 * look
      tail = -this.paw * 0.32
    } else if (subject === "window") {
      // Follow a drop down the pane, or watch something cross the skyline.
      this.gaze = Math.sin(t * 2.6) * (rain ? 0.38 : 0.94)
      this.down = rain ? -Math.cos(t * 3.4) * 0.86 : -0.62
      this.paw = ease((t - 0.72) / 0.35) * (1 - ease((t - 1.22) / 0.46))
    } else if (subject === "scratch") {
      const reach = Math.sin(t * 10)
      this.gaze = -0.9
      this.down = 0.45 * reach
      this.paw = 0.62 + reach * 0.48
      low = 0.22 - 0.18 * reach
    } else if (subject === "knock" || subject === "drawer") {
      this.paw = ease(t / 0.32) * (1 - ease((t - 0.5) / 0.22))
      this.gaze = -0.68
      this.down = ease((t - 0.5) / 0.56)
    } else if (subject === "ambush") {
      low = ease(t / 0.72) * (1 - ease((t - 2.4) / 0.57))
      this.gaze = 0.83 * Math.sin(t * 4)
    } else if (subject === "plant" || subject === "sniff") {
      const sniff = Math.sin(t * 8)
      this.gaze = 0.6 * Math.sin(t * 2)
      this.down = 0.55 + sniff * 0.32
      low = 0.24 + sniff * 0.13
    }
    const blend = dt ? 1 - Math.exp(-dt * 23) : 1
    this.crouch += (low - this.crouch) * blend
    this.flick += (tail - this.flick) * blend
  }
}
