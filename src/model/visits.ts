import type { Object3D } from "three"
import type { Trip } from "../room"
import { furniture } from "../furniture"
import { postBase, postToy } from "./interior"
import type { Art } from "./art"

// Position the moving pieces in the same 270-unit room as the static furniture.
// Geometries belong to the room Art and are released with it.
export function visitProps(a: Art, parent: Object3D) {
  const set = a.group(parent)
  const drape = a.group(set)
  for (let i = 0; i < 4; i++) {
    const fold = a.oval(drape, i % 2 ? "#f18d78" : "#d86460", i * 3, -25, i, 3.2, 27, 3)
    fold.rotation.z = (i - 2) * 0.045
  }
  a.box(drape, "#ffca6e", 4, -33, 6, 14, 3, 2)
  const box = a.group(set)
  a.box(box, "#c97e44", 0, 8, 0, 36, 16, 2)
  a.box(box, "#f3bc76", 0, 16, 1, 38, 2, 2)
  a.box(box, "#f8cd8e", 0, 2, 2, 6, 5, 1)
  for (const side of [-1, 1]) {
    a.box(box, "#e9a660", side * 20, 13, 1, 9, 2, 2).rotation.z = -side * 0.63
    a.oval(box, "#985135", side * 1.45, 9, 2, 2, 3.4, 1).rotation.z = -side * 0.66
  }
  const seat = a.group(set)
  a.shadow(seat, 0, -26, -10, 69, 10)
  for (const side of [-1, 1]) {
    a.pot(seat, "#9f593a", side * 19, -15, 0, 3, 2, 22).rotation.z = side * 0.12
    a.oval(seat, "#dc7061", side * 11, 6, -7, 15, 15, 6)
  }
  a.box(seat, "#ae5a40", 0, -5, 0, 48, 6, 16)
  const pad = a.oval(seat, "#ffaf87", 0, -1, 4, 26, 5, 13)
  let post: Object3D | undefined
  let toy: Object3D | undefined
  return {
    // Bake the base and rope coils into the background. Only the pendant swings.
    furnish(parts: Art, room: Object3D) {
      if (!post?.visible) return
      const base = parts.group(room)
      base.position.copy(post.position)
      base.scale.copy(post.scale)
      postBase(parts, base)
    },
    layout(width: number, height: number, hasPost: boolean) {
      const w = (width * 270) / height
      const { win, windowY, drawer, compact, scale } = furniture(Math.round(w))
      set.scale.setScalar(height / 270)
      drape.position.set(win + 2, -windowY, -50)
      seat.position.set(0.72 * w, -157, -90)
      box.position.set(drawer + 25 * scale, -173 + 25 * scale, 170)
      box.scale.setScalar(Math.min(1, scale * 1.25))
      if (hasPost && !post) {
        post = a.group(set)
        toy = postToy(a, post, 1)
        post.scale.setScalar(0.36)
      }
      if (post) {
        post.visible = hasPost
        post.position.set(compact ? 16 : win + 31, compact ? -214 : -184, -70)
      }
    },
    pose(trip: Trip | undefined, staying: boolean, paw: number, down: number) {
      seat.visible = trip === "bench"
      pad.scale.y = staying ? 4 : 5
      box.visible = trip === "ambush" && staying
      drape.rotation.z = trip === "window" ? paw * 0.13 : 0
      if (toy) toy.rotation.z = trip === "scratch" ? down * 0.78 : 0
    },
  }
}
