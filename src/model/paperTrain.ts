import type * as T from "three"
import type { Art } from "./art"
import { railVisible, type RailItem, type Railway } from "../railway"

export const railSpots = {
  ticket: { room: 1, x: -0.95, y: 0.17, z: -0.31 },
  carton: { room: 0, x: -4.94, y: 1.26, z: -2.23 },
  fishPin: { room: 2, x: 4.42, y: 0.9, z: -1.32 },
  starPin: { room: 2, x: 5.05, y: 0.9, z: -1.32 },
  train: { room: 1, x: -0.95, y: 0.20, z: -0.41 },
}
export const railItems = Object.keys(railSpots) as RailItem[]
const cream = "#fff0cb", coral = "#ef6051", ink = "#47324a", gold = "#ffbd38", blue = "#35b7bc"

function badge(a: Art, parent: T.Group, fish: boolean) {
  if (fish) {
    a.oval(parent, blue, 0.04, 0, 0, 0.15, 0.118, 0.074)
    for (const s of [-1, 1])
      a.oval(parent, blue, -0.13, s * 0.04, 0, 0.05, 0.085, 0.04).rotation.z = s * 0.6
    a.oval(parent, ink, 0.1, 0.028, 0.067, 0.017, 0.017, 0.012)
    a.oval(parent, cream, -0.006, -0.02, 0.067, 0.05, 0.029, 0.019)
  } else {
    a.oval(parent, gold, 0, 0, 0, 0.114, 0.114, 0.066)
    for (let i = 0; i < 5; i++) {
      const angle = i * Math.PI * 0.4
      a.pot(parent, gold, -Math.sin(angle) * 0.117, Math.cos(angle) * 0.117, 0,
        0.013, 0.077, 0.145).rotation.z = angle
    }
    for (const x of [-0.04, 0.04]) a.oval(parent, ink, x, 0, 0.064, 0.012, 0.021, 0.01)
  }
}

// Built only as each clue appears. All meshes share the room's geometry and material cache.
export function paperTrain(a: Art, parent: T.Group) {
  const models: Partial<Record<RailItem, T.Group>> = {}
  const wheels: T.Group[] = []
  const emblems: T.Group[] = []
  let elapsed = 0, moving = false
  let flying: T.Group | undefined
  let sea = false
  let current: Railway | undefined
  function make(item: RailItem) {
    const p = railSpots[item]
    const m = a.group(parent, p.x, p.y, p.z)
    models[item] = m
    if (item === "ticket") {
      m.rotation.set(-0.48, 0.36, -0.08)
      a.box(m, cream, 0, 0, 0, 0.46, 0.26, 0.018)
      a.box(m, coral, 0.17, 0, 0, 0.104, 0.26, 0.019)
      a.oval(m, coral, -0.055, -0.034, 0.012, 0.06, 0.043, 0.009)
      for (let i = -1; i <= 1; i++)
        a.oval(m, coral, -0.055 + i * 0.056, i ? 0.031 : 0.056, 0.012, 0.021, 0.026, 0.009)
    } else if (item === "carton") {
      a.box(m, cream, 0, -0.024, 0, 0.264, 0.37, 0.26)
      a.box(m, blue, 0, -0.156, 0, 0.266, 0.104, 0.262)
      for (const s of [-1, 1]) a.box(m, blue, 0, 0.211, s * 0.066, 0.264, 0.018, 0.17).rotation.x = s * 0.9
      a.box(m, cream, 0, 0.28, 0, 0.264, 0.05, 0.018)
      const label = a.group(m, 0, 0.025, 0.13)
      label.scale.setScalar(0.54)
      badge(a, label, true)
    } else if (item === "train") {
      a.shadow(m, 0, -0.153, 0, 0.85, 0.47).rotation.x = -Math.PI / 2
      a.box(m, coral, 0, -0.04, 0, 0.54, 0.09, 0.26)
      a.box(m, cream, -0.13, 0.093, 0, 0.23, 0.21, 0.245)
      a.box(m, ink, -0.13, 0.216, 0, 0.28, 0.042, 0.29)
      a.pot(m, blue, 0.106, 0.06, 0, 0.102, 0.102, 0.266).rotation.z = Math.PI / 2
      a.pot(m, ink, 0.16, 0.178, 0, 0.054, 0.034, 0.088)
      a.oval(m, gold, 0.245, 0.065, 0, 0.029, 0.048, 0.048)
      for (const fish of [true, false]) {
        const sign = a.group(m, -0.13, 0.094, 0.125)
        sign.scale.setScalar(0.48)
        badge(a, sign, fish)
        emblems.push(sign)
      }
      for (const side of [-1, 1]) for (const x of [-0.16, 0.16]) {
        const wheel = a.group(m, x, -0.082, side * 0.137)
        wheels.push(wheel)
        a.pot(wheel, ink, 0, 0, 0, 0.071, 0.071, 0.043).rotation.x = Math.PI / 2
        a.box(wheel, gold, 0, 0, side * 0.022, 0.106, 0.021, 0.008)
      }
    } else {
      m.rotation.y = 0.4
      badge(a, m, item === "fishPin")
    }
    return m
  }
  function park(m: T.Group) {
    const p = railSpots.train
    m.position.set(p.x, p.y, p.z)
    m.rotation.y = 0
    moving = false
    if (flying) {
      display(sea ? "fishPin" : "starPin", !!current?.stamps.includes(sea ? "sea" : "sky"))
      flying = undefined
    }
  }
  // Reuse the bedroom badges for the flight and the keepsakes in the living room.
  function display(item: "fishPin" | "starPin", stamped: boolean) {
    const m = models[item] ?? make(item)
    if (m === flying && moving) return
    m.visible = stamped
    if (stamped) {
      m.position.set(item === "fishPin" ? -0.71 : 0.71, 1.25, -2.43)
      m.rotation.set(0, 0, 0)
      m.scale.setScalar(0.86)
    }
  }
  return {
    sync(r?: Railway) {
      if (r?.stage === current?.stage && r?.line === current?.line && r?.stamps.length === current?.stamps.length) return
      current = r
      for (const item of railItems) {
        const show = !!r && railVisible(r, item)
        const m = models[item] ?? (show && make(item))
        if (!m) continue
        m.visible = show
        if (item === "train") {
          if (!show && moving) park(m)
          sea = r?.line === "sea"
          emblems[0].visible = sea
          emblems[1].visible = r?.line === "sky"
        }
      }
      if (r?.line === "sea" || r?.stamps.includes("sea")) display("fishPin", r.stamps.includes("sea"))
      if (r?.line === "sky" || r?.stamps.includes("sky")) display("starPin", r.stamps.includes("sky"))
    },
    get moving() { return moving },
    get gaze() { return moving ? models.train!.position.x : 0 },
    ride() {
      if (!models.train?.visible || moving) return
      elapsed = 0
      flying = sea ? models.fishPin : models.starPin
      moving = true
    },
    step(dt: number, still: boolean) {
      if (!moving) return
      const m = models.train!
      elapsed += dt
      if (still || elapsed >= 5) return park(m)
      if (flying) {
        const t = (elapsed - 1) / 1.35
        flying.visible = t > 0 && t < 1
        if (flying.visible) {
          const arc = 4 * t * (1 - t)
          flying.position.set(0.65 * (2 * t - 1), 0.32 + (sea ? arc * 0.43 : (1 - t) * 0.8), 0.39)
          flying.rotation.set(0, 0, sea ? 1 - 2 * t : t * Math.PI * 2)
          flying.scale.setScalar(0.53 * arc)
        }
      }
      // Pivot at the station, then ease into one lap. Integrate wheel travel in metres.
      const u = Math.min(1, Math.max(0, (elapsed - 0.45) / 4.1))
      const angle = Math.PI * 2 * u * u * (3 - 2 * u)
      const x = -0.14 - 0.81 * Math.cos(angle), z = -0.41 + 0.74 * Math.sin(angle)
      const spin = Math.hypot(x - m.position.x, z - m.position.z) / 0.071
      for (const wheel of wheels) wheel.rotation.z -= spin
      m.position.set(x, 0.2, z)
      m.rotation.y = -Math.atan2(0.74 * Math.cos(angle), 0.81 * Math.sin(angle))
        * Math.min(1, elapsed / 0.45, (5 - elapsed) / 0.45)
    },
  }
}
