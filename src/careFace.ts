import type { Cat, Game } from "./game.ts"

export function pendingFloor(c: Cat) {
  return c.floor && c.floor.step !== "done" ? c.floor : undefined
}

export function serving(c: Cat) {
  return c.refill ?? { round: 1, food: c.tasks.includes("food"), water: c.tasks.includes("water") }
}

export const urgentWait = 15_000
export const fullTrayWait = 60_000

// Zero means no risk. No clock in the save, so time away cannot create a mess.
export function spillDelay(g: Game): number {
  const c = g.cat
  if (
    !c?.signed ||
    c.asleep ||
    c.deadline ||
    c.floor ||
    c.greeted !== g.day ||
    (c.sitterFrom <= g.day && g.day <= c.sitterUntil) ||
    c.tasks.includes("litter")
  )
    return 0
  if (c.missed >= 2) return (g.day + c.arrival + c.origin) % 3 === 1 ? urgentWait : 0
  const { food, water } = serving(c)
  return food && water && clumps(c) === 3 ? fullTrayWait : 0
}

// Only the urgent case interrupts roaming. A healthy cat still leads us to the tray.
export function floorWarning(g: Game) {
  return spillDelay(g) === urgentWait
}

export function clumps(c: Cat) {
  return c.tasks.includes("litter") ? 0 : Math.max(0, 3 - (c.scooped?.length ?? 0))
}

// Dust belongs to the coat, even when a gesture replaces the facial expression.
export function dirtyCoat(c: Cat, left = clumps(c)) {
  return c.signed && !c.deadline && left > 0 && !c.tasks.includes("brush")
}

export function hygieneAlert(g: Game) {
  const c = g.cat
  if (!c?.signed || c.deadline || c.asleep) return
  const floor = pendingFloor(c)
  if (floor) {
    const label =
      floor.step === "bag"
        ? "Bỏ túi"
        : floor.step === "fresh" && floor.kind === "poop"
          ? "Hốt!"
          : "Lau!"
    const mess = floor.kind === "pee" ? "Vũng tè" : "Phân"
    const place = floor.spot === "drawer" ? "cạnh chân tủ" : "cạnh thảm"
    return { label, hint: mess + " " + place + ". Dọn sàn", route: "floor" } as const
  }
  const delay = spillDelay(g)
  if (delay === urgentWait && c.missed >= 3)
    return { label: "Gấp!", hint: "Bé ốm, cần đi vệ sinh. Đi khám ngay", route: "vet" } as const
  if (delay)
    return { label: "Gấp!", hint: "Bé sắp đi ngoài khay. Dọn cát ngay", route: "clean" } as const
  if (clumps(c) === 3)
    return { label: "Đầy!", hint: "Khay cát đầy. Dọn cát", route: "clean" } as const
  if (c.tasks.includes("litter") && c.floor?.prints?.length)
    return { label: "Lau", hint: "Còn dấu chân trên sàn. Lau dấu chân", route: "floor" } as const
}

// Two gentle taps, then look back. Both renderers sample time since arrival.
export function trayPaw(seconds: number) {
  const t = seconds - 0.25
  if (t <= 0 || t >= 1.5) return 0
  const lift = Math.sin((t * Math.PI) / 0.75)
  return lift * lift
}

export function trayLook(seconds: number) {
  return Math.max(0, Math.min(1, (2.25 - seconds) * 2))
}

export type Concern = "hungry" | "thirsty" | "urge" | "blocked" | "accident" | "dust"
export type Face = Concern | "full"
export type FaceSigns = { dusty: boolean; tired: boolean; concern?: Face; full?: boolean }

// In the cleaning panel the cat reacts to each scoop, even with motion disabled.
export function traySigns(signs: FaceSigns | undefined): FaceSigns | undefined {
  if (!signs || signs.concern === "blocked" || signs.concern === "accident") return signs
  if (signs.full) return { ...signs, concern: signs.concern === "urge" ? "blocked" : "full" }
  if (signs.concern === "urge") return signs
  return { ...signs, concern: signs.dusty ? "dust" : undefined }
}

export function needsTray(c: Cat, left: number, water: boolean) {
  return left > 0 && water && !c.floor
}

// Facial cues can appear before the tray is full enough for an accident.
export function concernFor(
  g: Game,
  food: boolean,
  water: boolean,
  left: number,
): Concern | undefined {
  const c = g.cat!
  if (pendingFloor(c)) return "accident"
  if (floorWarning(g)) return "blocked"
  if (c.missed >= 2) return
  if (!food) return "hungry"
  if (needsTray(c, left, water)) return "urge"
  if (!water) return "thirsty"
  if (left && !c.tasks.includes("brush")) return "dust"
}

// One shared clock for both painters. Show the secondary cue briefly, then return
// to the primary request. At reduced motion (time zero) keep the primary face.
export function faceAt(
  concern: Face | undefined,
  full: boolean,
  seconds: number,
  dusty = false,
): Face | undefined {
  if (!concern || concern === "blocked" || concern === "accident") return concern
  if (seconds % 8 >= 6) {
    if (full) return concern === "urge" ? "blocked" : "full"
    if (dusty) return "dust"
  }
  return concern
}
