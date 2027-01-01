import { SphereGeometry, type Object3D } from "three"
import type { Art } from "./art"
import { stepsPerTurn } from "./turn.ts"

const tau = 2 * Math.PI
const support = 0.57
export const cycleLength = 30

// During support the foot stays on the floor and travels backwards in
// body space at the speed of the torso. The toes clear the floor on return.
export function footstep(phase: number, offset: number, foot: { z: number; lift: number }) {
  const t = (phase / tau + offset) % 1
  if (t < support) {
    foot.z = (support / 2 - t) * cycleLength
    foot.lift = 0
  } else {
    const u = (t - support) / (1 - support)
    // Match ground velocity at both ends of the swing. The paw follows
    // through just after lift-off and is already travelling back at contact.
    foot.z = cycleLength * (u * u * (3 - 2 * u) - (1 - support) * u - support / 2)
    foot.lift = 7 * Math.sin(Math.PI * u) ** 2
  }
}

// Deform a single tapered sleeve along the joint curve. Rings share a smooth
// normal at the seam, so bending the knee never exposes a ball joint.
export function leg(
  a: Art,
  body: Object3D,
  side: number,
  front: boolean,
  fur: string,
  sock: string,
  feet?: Object3D[],
) {
  const shape = a.shape("leg" + side + front, () => new SphereGeometry(1, 16, 12))
  const limb = a.solid(body, shape, fur, 0, 0, 0, 1, 1, 1)
  limb.frustumCulled = false
  const { position, normal } = shape.attributes
  const ring = Array.from({ length: 17 }, (_, i) => [
    -Math.cos((i * Math.PI) / 8),
    Math.sin((i * Math.PI) / 8),
  ])
  const profile = Array.from({ length: 13 }, (_, j) => {
    const t = j / 12
    return { t, round: Math.sqrt(Math.max(0, 1 - Math.max(0, 1 - Math.min(t * 4, (1 - t) * 6)) ** 2)) }
  })
  const radii = new Float32Array(13),
    centers = new Float32Array(13)
  let lastHeight = 0,
    lastSide = 0,
    lastCurve = 0,
    lastReach = 0,
    lastWidth = 0
  const paw = a.group(body)
  feet?.push(paw)
  a.oval(paw, sock, 0, 0, 0.5, 6.1, 4.65, 7.1, 24)
  for (const i of [-1, 0, 1])
    a.oval(paw, sock, i * 3.05, -0.72, 4.5 - Math.abs(i) * 0.65, 2.82, 3.73, 3.62, 16)
  const foot = { z: 0, lift: 0 }
  const offset = (side > 0 ? 0.5 : 0) + (front ? 0.75 : 0)
  return (
    phase: number,
    stand: number,
    bob: number,
    gesture = 0,
    stretch = 0,
    pivot = 0,
    tuck = 0,
    span = 1,
  ) => {
    footstep(phase, offset, foot)
    const seat = 1 - stand
    // Slide the wrists under the chin and fold the hind feet inside the haunch.
    const x =
      side * ((front ? 11 : 16) * seat + 9.5 * stand) + tuck * (front ? -9 - side * 4.5 : 13 - side * 9)
    const shoulderZ = front ? 7 + 10 * stand : -4 - 16 * stand
    const shoulderY = (front ? 30 : 15 + 14 * stand) + bob + (pivot ? 0 : foot.lift * stand * 0.18)
    // Counter-rotate each planted paw around the body instead of sliding it forward.
    const reach = front ? 18 : -20
    const arc = (foot.z * tau * pivot) / (cycleLength * stepsPerTurn)
    const dx = pivot ? (Math.cos(arc) * x + Math.sin(arc) * reach - x) * stand : side * gesture * 11
    const step = pivot ? Math.cos(arc) * reach - Math.sin(arc) * x : reach + foot.z * span
    const z =
      (front ? 16 : 5) * seat +
      step * stand +
      gesture * 13 +
      stretch * 10 +
      tuck * (front ? 18 - side : -7)
    const y = 5 + foot.lift * stand + gesture * 16 + (front ? 0 : 2 * tuck)
    paw.position.set(x + dx, y, z)
    paw.rotation.y = arc * stand
    // Flex the wrist during recovery. Stay flat throughout the planted part.
    paw.rotation.x = -gesture * 0.95 - stand * foot.lift * foot.z * (front ? 0.006 : 0.004)
    const bend = front ? -3.8 : 5.8
    const top = shoulderY + (front ? 6 - 12 * tuck : 9)
    const height = top - y + 2
    limb.position.set(x, top, 0)
    const curve = bend * stand * (0.57 + foot.lift * 0.085) - gesture * 3
    const width = front ? 6.8 : 10.8 - stand * 2.5
    if (
      height === lastHeight &&
      curve === lastCurve &&
      z === lastReach &&
      width === lastWidth &&
      dx === lastSide
    )
      return
    lastSide = dx
    lastHeight = height
    lastCurve = curve
    lastReach = z
    lastWidth = width
    for (let j = 0; j < 13; j++) {
      const { t, round } = profile[j]
      radii[j] = round * (4.55 + (width - 4.55) * (1 - t * t))
      centers[j] = shoulderZ + (z - shoulderZ) * t + 4 * t * (1 - t) * curve
    }
    for (let j = 0; j < 13; j++) {
      const prev = Math.max(0, j - 1),
        next = Math.min(12, j + 1)
      const dy = (height * (next - prev)) / 12
      const dr = (radii[next] - radii[prev]) / dy,
        dz = (centers[next] - centers[prev]) / dy
      for (let i = 0; i < 17; i++) {
        const u = ring[i][0],
          v = ring[i][1],
          k = 17 * j + i
        position.setXYZ(
          k,
          radii[j] * u + dx * profile[j].t,
          -height * profile[j].t,
          centers[j] + radii[j] * v,
        )
        const slope = dr + dz * v + (dx / height) * u
        const inv = 1 / Math.sqrt(1 + slope * slope)
        normal.setXYZ(k, u * inv, slope * inv, v * inv)
      }
    }
    position.needsUpdate = normal.needsUpdate = true
  }
}
