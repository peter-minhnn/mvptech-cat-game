// Sample by elapsed time. The same phase drives both the pivot and the feet.
const ease = (v: number) => {
  const t = Math.max(0, Math.min(1, v))
  return t * t * (3 - 2 * t)
}
export const stepsPerTurn = 5

export class Turn {
  weight = 0
  phase = 0
  angle = 0
  lead = 0
  pivot = 0

  sample(rank: number, ms: number, direction = 1) {
    const t = ms / (rank === 3 ? 1500 : 1050)
    const travel = ease((t - 0.12) / 0.76)
    this.weight = ease(t / 0.17) * ease((1 - t) / 0.17)
    this.pivot = rank === 1 ? 0 : direction
    this.angle = travel * Math.PI * (rank - 1) * direction
    this.phase = rank === 1 ? travel * Math.PI * 3 : Math.abs(this.angle) * stepsPerTurn
    this.lead = this.pivot * 0.33 * Math.sin(Math.PI * travel)
    return this
  }
}
