// Exact critically damped spring for a constant target over dt seconds.
// Each joint keeps its own velocity, even if a gesture reverses mid-step.
export class DampedMotion {
  value = 0
  private velocity = 0

  follow(target: number, rate: number, dt: number) {
    if (!dt) {
      this.velocity = 0
      return (this.value = target)
    }
    const offset = this.value - target
    if (!offset && !this.velocity) return target
    const decay = Math.exp(-rate * dt)
    const drift = (this.velocity + rate * offset) * dt
    this.value = target + (offset + drift) * decay
    this.velocity = (this.velocity - rate * drift) * decay
    if (Math.abs(this.value - target) + Math.abs(this.velocity) < 0.0001) {
      this.value = target
      this.velocity = 0
    }
    return this.value
  }
}
