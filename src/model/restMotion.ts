// Blend from a tight curl onto one cheek and back. The feet stay planted.
export function sideRest(seconds: number) {
  const phase = seconds % 19
  const t = Math.max(0, Math.min(1, (phase - 4) / 2, (16 - phase) / 2))
  return t * t * (3 - 2 * t)
}

export function earFlick(seconds: number) {
  const u = seconds % 7.3
  if (u < 2 || u > 2.55) return 0
  const t = (u - 2) / 0.55
  return Math.sin(Math.PI * t) ** 2 * Math.sin(2 * Math.PI * t)
}

// A quick lick, then a pause with the paw held up.
export function grooming(seconds: number) {
  return Math.max(0, Math.sin(seconds * 7.4)) ** 2
}
