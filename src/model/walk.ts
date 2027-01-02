// Metres, Y up. The two doorways share a clear path across the house.
export const bay = 5.3
export const passage = 1.35
export const rooms = ["Nhà bếp", "Phòng khách", "Phòng ngủ"]
export const eyeHeight = 1.25
export const petPitch = -0.39
export const entry = { x: 0, z: 4.25, yaw: 0, pitch: -0.15 }
export type Viewpoint = typeof entry
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

// Walls include shoulder clearance. Test each axis separately to slide along a jamb.
export function walkable(x: number, z: number) {
  const ax = Math.abs(x)
  if (ax > 7.52 || z < -1.34 || z > 5.02) return false
  if (z > 3.03) return ax < 0.96
  if (Math.abs(ax - bay / 2) < 0.36 && (z < 0.47 || z > 2.23)) return false
  if (ax < 1.1 && z < 0.77) return false // rug and kitten
  if (ax > 3 && z < -0.36) return false // feeding station and bed
  return true
}

// Accumulate all pointer samples between frames. Integrating the residual
// keeps the total turn independent of both mouse polling rate and refresh rate.
export class LookMotion {
  private yaw = 0
  private pitch = 0
  add(yaw: number, pitch: number) {
    this.yaw += yaw
    this.pitch += pitch
  }
  clear() {
    this.yaw = this.pitch = 0
  }
  step(player: Walker, dt: number, instant: boolean) {
    if (!this.yaw && !this.pitch) return
    const done = instant || Math.abs(this.yaw) + Math.abs(this.pitch) < 0.0001
    const amount = done ? 1 : 1 - Math.exp(-42 * dt)
    player.look(this.yaw * amount, this.pitch * amount)
    this.yaw *= 1 - amount
    this.pitch *= 1 - amount
  }
}

export class Walker {
  x = entry.x
  z = entry.z
  yaw = entry.yaw
  pitch = entry.pitch
  private finalYaw = 0
  private finalPitch = petPitch
  private ground = false
  private speed = 0
  private route: { x: number; z: number }[] = []
  get room() {
    return Math.round(this.x / bay) + 1
  }
  get touring() {
    return this.route.length > 0
  }
  get nearby() {
    return this.room === 1 && Math.hypot(this.x, this.z + 0.4) < 2.24 &&
      Math.abs(Math.atan2(Math.sin(this.yaw - this.towardCat), Math.cos(this.yaw - this.towardCat))) < 0.59
  }
  get towardCat() {
    return Math.atan2(this.x, this.z + 0.4)
  }
  stop() {
    this.route.length = 0
    this.ground = false
    this.speed = 0
  }
  look(dx: number, dy: number) {
    this.stop()
    this.yaw += dx
    this.pitch = clamp(this.pitch + dy, -1.12, 0.76)
  }
  move(right: number, forward: number, dt: number) {
    this.stop()
    const k = 2.55 * Math.min(dt, 0.05) / Math.max(1, Math.hypot(right, forward))
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw)
    const x = this.x + (right * c - forward * s) * k
    const z = this.z - (forward * c + right * s) * k
    if (walkable(x, this.z)) this.x = x
    if (walkable(this.x, z)) this.z = z
  }
  // Follow a tapped floor point only as far as there is clear space.
  goTo(x: number, z: number, instant: boolean) {
    const dx = x - this.x, dz = z - this.z
    const distance = Math.hypot(dx, dz)
    if (!Number.isFinite(distance) || distance < 0.08) return
    this.stop()
    const steps = Math.ceil(distance / 0.05)
    let end = 0
    while (end < steps) {
      const f = (end + 1) / steps
      if (!walkable(this.x + dx * f, this.z + dz * f)) break
      end++
    }
    if (!end) return
    const point = { x: this.x + dx * (end / steps), z: this.z + dz * (end / steps) }
    if (instant) Object.assign(this, point)
    else {
      this.ground = true
      this.route.push(point)
    }
  }
  visit(room: number, instant: boolean, focus?: { x: number; y: number; z: number }, standX?: number) {
    this.stop()
    const x = standX ?? ((room - 1) * bay + (room === 2 ? 0.64 : 0))
    this.finalYaw = focus ? Math.atan2(x - focus.x, passage - focus.z) : 0
    this.finalPitch = focus ? Math.atan2(focus.y - eyeHeight, Math.hypot(x - focus.x, passage - focus.z))
      : room === 1 ? petPitch : -0.35
    if (instant) {
      this.x = x
      this.z = passage
      this.yaw = this.finalYaw
      this.pitch = this.finalPitch
      return
    }
    if (Math.abs(this.z - passage) > 0.01) this.route.push({ x: this.x, z: passage })
    this.route.push({ x, z: passage })
  }
  step(dt: number) {
    const target = this.route[0]
    if (!target) return
    const dx = target.x - this.x, dz = target.z - this.z
    const distance = Math.hypot(dx, dz)
    const remaining = Math.hypot(this.route[this.route.length - 1].x - this.x, dz)
    this.speed = Math.min(this.speed + dt * 12, this.ground ? 2.45 : 3.3, remaining * 4 + 0.25)
    const fraction = distance ? Math.min(1, dt * this.speed / distance) : 1
    const x = this.x + dx * fraction, z = this.z + dz * fraction
    if (!walkable(x, z)) return this.stop()
    this.x = x
    this.z = z
    if (this.ground) {
      if (fraction === 1) this.stop()
      return
    }
    // Look through the doorway before rounding the corner. Ease back to
    // the object of interest rather than snapping 90° at the destination.
    const aim = (this.route[this.route.length - 1].x - this.x) * clamp(1 - Math.abs(dz), 0, 1)
    const turn = clamp(remaining / 1.7, 0, 1)
    const yaw = Math.atan2(-aim, Math.max(1.35, -dz)) * turn + this.finalYaw * (1 - turn)
    const ease = 1 - Math.exp(-dt * 6)
    const delta = Math.atan2(Math.sin(yaw - this.yaw), Math.cos(yaw - this.yaw))
    this.yaw += delta * ease
    const pitch = -0.15 + (this.finalPitch + 0.15) * clamp(1 - remaining / 2.8, 0, 1)
    this.pitch += (pitch - this.pitch) * ease
    if (fraction === 1 && (this.route.length > 1 ||
      (Math.abs(delta) < 0.015 && Math.abs(pitch - this.pitch) < 0.01))) this.route.shift()
  }
}
