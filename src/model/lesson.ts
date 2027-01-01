import type { Trick } from "../skills.ts"

function ease(ms: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (ms - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

// One sampler per rig. The mat and the living room share the timing of each cue.
export class Lesson {
  paw = 0
  lie = 0
  shut = 0
  tilt = 0
  sample(trick: Trick, rank: number, ms: number) {
    this.paw = this.lie = this.shut = this.tilt = 0
    if (rank === 1) {
      this.tilt = 0.31 * ease(ms, 20, 420)
      this.paw = 0.21 * ease(ms, 270, 580)
    } else if (trick === "five") {
      const reach = ease(ms, 140, 565)
      const tap = ease(ms, 480, 620) - ease(ms, 620, 860)
      this.paw = (rank === 2 ? 0.56 : 1.19) * reach + 0.14 * tap
      this.tilt = -0.11 * reach
      this.shut = rank === 3 ? tap : 0
    } else if (trick === "down" || trick === "pretend") {
      this.lie = ease(ms, 95, 765) * (trick === "down" && rank === 2 ? 0.65 : 1)
      this.tilt = this.lie * 0.13
      if (trick === "pretend") {
        this.shut = ease(ms, 500, 820) - (rank === 2 ? ease(ms, 940, 1150) : 0)
      }
    }
    return this
  }
}
