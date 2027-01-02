import type { Object3D } from "three"
import type { Art } from "./art"

// One transparent portrait per fill level. Reuse it in the room and during a warning.
export function sandTray(a: Art, parent: Object3D, count: number, floor = false) {
  const tray = floor ? a.group(parent, 0, 14, 0) : a.group(parent, 56, 37, 0)
  tray.rotation.x = floor ? 0 : 0.49
  tray.scale.z = 0.65
  a.pot(tray, "#348584", 0, -1, 0, 49, 42, 26)
  a.pot(tray, "#6bc9bb", 0, 4, 0, 50, 45, 15)
  a.pot(tray, "#a2e7d7", 0, 12, 0, 52, 52, 5)
  a.pot(tray, "#286576", 0, 14.6, 0, 47, 47, 0.6)
  a.pot(tray, "#ffd697", 0, 15, 0, 43, 43, 0.8)
  for (const x of [-29, -12, 5, 28]) a.oval(tray, "#d09a62", x, 15.4, 20 - (x % 13), 2, 0.8, 2, 10)
  const piles = []
  for (let i = 0; i < count; i++) {
    const x = i === 0 ? -22 : i === 1 ? 22 : 0
    const z = i === 2 ? -22 : 4
    const pile = a.group(tray, x, 16, z)
    piles.push(pile)
    a.oval(pile, "#995434", 0, 0, 0, 11, 9, 12)
    a.oval(pile, "#ce8052", -3, 5, 0, 7, 6, 8)
  }
  a.oval(tray, "#fff1d0", 0, -4, 46, 5, 3.5, 2)
  for (const s of [-1, 0, 1]) a.oval(tray, "#fff1d0", 5.3 * s, s ? 2 : 4, 48, 2, 2.5, 2)
  return piles
}
