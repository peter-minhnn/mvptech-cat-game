import { cycleLength } from "./legs.ts"
import { DampedMotion } from "./damped.ts"
// The same controller follows both CSS travel and the player's drag.
// Distances are normalized by body size, so zooming away from the rug
// advances the feet even when the cat is walking straight up the room.
export class Stride {
  x = 0
  y = 0
  size = 0
  phase = 0
  span = 1
  private rise = new DampedMotion()
  private heading = new DampedMotion()

  get weight() {
    return this.rise.value
  }
  get turn() {
    return this.heading.value
  }

  follow(x: number, y: number, size: number, dt: number, walking: boolean, facing: number) {
    if (!dt || !this.size || !size) {
      this.x = x
      this.y = y
      this.size = size
      this.span = 1
      this.phase = 0
      this.balance(0, 0, 0)
      return
    }
    const blend = 1 - Math.exp(-dt * 31)
    const dx = (x - this.x) * blend
    const dy = (y - this.y) * blend
    const dz = (size - this.size) * blend
    this.x += dx
    this.y += dy
    this.size += dz
    const distance = Math.hypot(dx, dy, dz * 0.6) / this.size
    // A slow walk still needs four legs. Avoid repeatedly sitting down on
    // shallow curves, or standing up for an idle pose with no travel.
    const speed = distance / dt
    const load = Math.min(1, speed * (walking ? 10 : 5))
    const side = Math.abs(dx) > this.size * dt * 0.035 ? Math.sign(dx) : walking ? facing : 0
    this.balance(load, side, dt)
    this.advance(distance * 100, dt)
  }

  // Short steps for strolling. Reach farther on a dash before increasing
  // cadence. Use the same span for the swing and ground contact.
  advance(distance: number, dt: number) {
    if (!dt) return
    const target = Math.max(1, Math.min(1.55, distance / (dt * 2 * cycleLength)))
    this.span += (target - this.span) * (1 - Math.exp(-dt * 14))
    this.phase += Math.min(distance * ((2 * Math.PI) / (cycleLength * this.span)), 21 * dt)
  }

  // Turn into the step before shifting weight onto the paws.
  balance(load: number, side: number, dt: number) {
    this.rise.follow(load, 10, dt)
    this.heading.follow(side * load, 12, dt)
  }
}
