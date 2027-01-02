import * as T from "three"
import type { Art } from "./art"

// The wings fold about the spine. All geometry belongs to the room's Art.
function butterfly(a: Art, parent: T.Group) {
  const body = a.group(parent)
  const wings = [-1, 1].map(side => {
    const wing = a.group(body)
    a.oval(wing, "#ef6480", side * 0.069, 0.033, 0, 0.067, 0.085, 0.013, 12).rotation.z = -side * 0.72
    a.oval(wing, "#ffaf5a", side * 0.053, -0.047, 0, 0.047, 0.055, 0.014, 12)
    a.oval(wing, "#fff1bd", side * 0.09, 0.056, 0.012, 0.026, 0.029, 0.006, 10)
    a.oval(body, "#684463", side * 0.024, 0.082, 0, 0.006, 0.042, 0.006, 8).rotation.z = -side * 0.52
    return wing
  })
  a.oval(body, "#684463", 0, 0, 0.012, 0.02, 0.069, 0.022, 10)
  return { body, wings }
}

export function pawPlay(a: Art, parent: T.Group, pet: T.Group) {
  let toy: ReturnType<typeof butterfly> | undefined
  let angle = Math.PI / 2, beat = 0, offset = 0
  let side = Math.random() < 0.5 ? -1 : 1
  let low = false, spread = 0.54, strike = 0
  const center = new T.Vector3()
  // Keep the target in front of the kitten even when approached from a side.
  function world(out: T.Vector3, x: number, y: number, z: number) {
    return out.set(x, y, z).applyQuaternion(pet.quaternion).add(pet.position)
  }
  return {
    get side() { return side },
    get low() { return low },
    get gaze() { return offset },
    get strike() { return strike },
    next() {
      side = -side
      angle = Math.cos(angle) > 0 ? Math.PI / 2 : Math.PI * 1.5
    },
    hide() {
      if (toy) toy.body.visible = false
      low = false
    },
    fly(dt: number, still: boolean, hits: number, progress: number, aspect: number) {
      const { body, wings } = toy ??= butterfly(a, parent)
      body.visible = true
      if (!still) {
        beat += dt * 18
        if (!progress) angle += dt * (1.85 + hits * 0.36)
      }
      const wave = still ? side * 0.35 : Math.sin(angle)
      // On contact the toy springs up towards the next pass.
      const leap = progress ? Math.max(0, (progress - 0.38) / 0.62) : 0
      offset = wave + ((Math.cos(angle) > 0 ? 1 : -1) - wave) * leap * leap
      low = !progress && Math.abs(wave) < 0.49
      spread = Math.min(0.54, Math.max(0.24, aspect * 0.68))
      world(body.position, offset * spread, 0.26 + 0.61 * offset * offset, 0.44)
      body.rotation.set(0, pet.rotation.y, offset * -0.35, "YXZ")
      wings[0].rotation.y = 0.5 + 0.44 * Math.sin(beat)
      wings[1].rotation.y = -wings[0].rotation.y
    },
    hit(ray: T.Ray) {
      return toy?.body.visible && ray.distanceSqToPoint(toy.body.position) < 0.22 ** 2
    },
    choose(camera: T.Camera, screenX: number) {
      const mid = world(center, 0, 0.27, 0.35).project(camera).x
      return screenX < mid ? -1 : 1
    },
    aim(point: T.Vector3, five: boolean) {
      strike = five ? side : offset
      world(point, five ? side * 0.28 : offset * spread, five ? 0.31 : 0.26, five ? 0.37 : 0.44)
    },
  }
}
