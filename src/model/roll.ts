// Positions in CSS pixels, time in seconds. Keep the integrator independent of DOM and WebGL.
const floorDrag = 3.75

export class Roll {
  x = 0
  height = 0
  vx = 0
  vy = 0
  angle = 0
  radius = 1
  width = 1
  ceiling = 1
  private left = 0
  private right = 0

  // Cache the footprint of the dish or tray at layout time, in screen pixels.
  reserve(left: number, right: number, margin: number) {
    this.left = left - margin
    this.right = right + margin
  }

  clearSpot() {
    if (this.x <= this.left || this.x >= this.right) return this.x
    if (this.left < this.radius) return this.right
    if (this.right > this.width - this.radius) return this.left
    return this.x - this.left < this.right - this.x ? this.left : this.right
  }

  move(x: number, height: number) {
    const next = Math.max(this.radius, Math.min(this.width - this.radius, x))
    this.angle += (next - this.x) / this.radius
    this.x = next
    this.height = Math.max(0, Math.min(this.ceiling, height))
  }

  // Filter only the velocity on release. The ball itself follows the hand
  // immediately, including the last position reported on pointerup.
  drag(x: number, height: number, seconds: number) {
    const fromX = this.x
    const fromY = this.height
    this.move(x, height)
    const dt = Math.max(0.001, seconds)
    const mix = 1 - Math.exp(-dt / 0.024)
    this.vx += ((this.x - fromX) / dt - this.vx) * mix
    this.vy += ((this.height - fromY) / dt - this.vy) * mix
  }

  release(seconds: number) {
    const decay = Math.exp(-seconds / 0.03)
    this.vx = Math.max(-950, Math.min(950, this.vx * decay))
    this.vy = Math.max(-950, Math.min(950, this.vy * decay))
    if (Math.abs(this.vx) < 48) this.vx = this.x > this.width / 2 ? -48 : 48
  }

  kick(direction: number, speed: number) {
    this.vx = direction * Math.min(740, this.radius * 14 + Math.abs(speed) * 0.72)
    this.vy = Math.min(250, this.radius * 7)
  }

  // A deliberate pass stays on the floor. With exponential friction the
  // stopping distance is approximately the starting speed divided by drag.
  pass(origin: number) {
    const centre = this.width / 2
    const reach = origin - centre
    if (reach <= 0 || Math.abs(origin - this.x) > this.radius * 2) return false
    const space = Math.max(0, reach - this.radius * 2.6 - 4)
    this.vx = (centre - Math.min(reach * 0.44, space) - this.x) * floorDrag
    this.vy = 0
    return true
  }

  step(seconds: number) {
    // Integrate in short substeps so impacts don't depend on display refresh.
    for (let left = Math.min(seconds, 0.08); left > 0;) {
      const dt = Math.min(left, 1 / 120)
      left -= dt
      let x = this.x + this.vx * dt
      this.vy -= 2350 * dt
      const h = this.height + this.vy * dt
      if (h < this.radius && x > this.left && x < this.right) {
        if (this.x <= this.left || this.x >= this.right) {
          // A rolling ball bounces off the rim. A drop from above slides off it.
          x = this.x <= this.left ? this.left : this.right
          this.vx *= -0.38
        } else {
          const gap = this.clearSpot() - this.x
          this.vx += (Math.sign(gap) * 42 + gap * 7 - this.vx) * dt * 14
        }
      }
      this.move(x, h)
      if (x !== this.x) this.vx *= -0.54
      if (h >= this.ceiling) this.vy = -Math.abs(this.vy) * 0.35
      if (h <= 0) this.vy = this.vy < -115 ? -this.vy * 0.36 : 0
      this.vx *= Math.exp(-(this.height ? 0.95 : floorDrag) * dt)
      if (!this.height && Math.abs(this.vx) < 9 && this.clearSpot() === this.x) this.vx = 0
    }
    return !!(this.vx || this.vy || this.height)
  }
}

// Only the room's renderer knows the projected locations of the paws.
export const kickYarn = new WeakMap<Element, (side: number, speed: number) => void>()
