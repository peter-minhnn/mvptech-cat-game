// Measure only consecutive, animated room frames. A single shader compile
// or a trip through a dialog must not lower the quality of the scene.
export class Resolution {
  ratio = 1
  private native = 1
  private elapsed = 0
  private slow = 0
  private frames = 0
  private recovered = false

  get reduced() {
    return this.ratio < this.native
  }

  reset(width: number, height: number, density: number) {
    this.ratio = Math.min(density, 1.75, Math.sqrt(1_250_000 / (width * height)))
    this.native = Math.min(1, this.ratio)
    this.recovered = false
    this.pause()
  }

  pause() {
    this.frames = this.slow = this.elapsed = 0
  }

  adapt(delta: number) {
    if (delta <= 0 || !Number.isFinite(delta)) return false
    const reduced = this.reduced
    if (reduced && this.recovered) return false
    const dense = this.ratio > this.native
    this.elapsed += Math.min(delta, 150)
    this.frames++
    if (delta > (dense || reduced ? 20 : 45)) this.slow++
    if (reduced) {
      // Try native quality once after a smooth stretch, never bounce between levels.
      if (delta > 45) this.pause()
      if (this.elapsed < 6000) return false
      this.recovered = this.slow * 20 < this.frames
      this.pause()
      if (this.recovered) this.ratio = this.native
      return this.recovered
    }
    if (this.elapsed < 900 || this.frames < 6) return false
    // At one pixel per CSS pixel (or the area cap), keep 30 fps displays sharp.
    const lower = dense ? this.slow * 4 > this.frames : this.slow * 2 > this.frames
    this.pause()
    if (lower) this.ratio = dense ? Math.max(this.native, this.ratio * 0.76) : this.native * 0.8
    return lower
  }
}
