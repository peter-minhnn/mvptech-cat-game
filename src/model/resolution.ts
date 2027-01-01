// Avoid reallocating the drawing buffer on isolated hitches. Keep a lower
// resolution until the next resize rather than oscillating between levels.
export class Resolution {
  ratio = 1
  private elapsed = 0
  private slow = 0
  private frames = 0

  reset(width: number, height: number, density: number) {
    this.ratio = Math.min(density, 1.75, Math.sqrt(1_250_000 / (width * height)))
    this.clear()
  }

  private clear() {
    this.frames = this.slow = this.elapsed = 0
  }

  adapt(delta: number) {
    if (this.ratio <= 1 || delta <= 0) return false
    this.elapsed += delta
    this.frames++
    if (delta > 20) this.slow++
    if (this.elapsed < 900 || this.frames < 12) return false
    const lower = this.slow * 4 > this.frames
    this.clear()
    if (lower) this.ratio = Math.max(1, this.ratio * 0.76)
    return lower
  }
}
