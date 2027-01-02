import { log, type Game } from "./game.ts"
import { spillDelay, urgentWait } from "./careFace.ts"
export { floorWarning, pendingFloor } from "./careFace.ts"

export type Floor = {
  day: number
  kind: "pee" | "poop"
  spot: "rug" | "drawer"
  step: "fresh" | "bag" | "wipe" | "done"
  // Optional tracks disappear with today's completed floor. Older saves have none.
  prints?: number[]
}

export function spill(g: Game, day: number, waited = urgentWait) {
  const delay = spillDelay(g)
  if (g.day !== day || !delay || waited < delay) return
  const c = g.cat!
  c.floor = {
    day,
    kind: day % 2 ? "poop" : "pee",
    spot: day % 4 < 2 ? "drawer" : "rug",
    step: "fresh",
  }
}

export function cleanFloor(g: Game, expected: Floor) {
  const c = g.cat,
    f = c?.floor
  if (
    !c?.signed ||
    c.deadline ||
    c.asleep ||
    !f ||
    f.day !== expected.day ||
    f.kind !== expected.kind ||
    f.spot !== expected.spot ||
    f.step !== expected.step ||
    f.step === "done"
  )
    return
  if (f.step !== "wipe") {
    f.step = f.step === "fresh" && f.kind === "poop" ? "bag" : "wipe"
    return
  }
  f.step = "done"
  f.day = g.day
  f.prints = [0, 1, 2]
  if (!c.firstCleanup) {
    c.firstCleanup = true
    log(g, "Lần đầu bé lỡ đi ngoài khay. Mình lau sạch sàn rồi ngồi yên bên bé một lúc.")
  }
}

export function wipePrint(g: Game, day: number, index: number) {
  const c = g.cat
  const f = c?.floor
  if (
    !c?.signed || c.asleep || c.deadline || day !== g.day ||
    f?.step !== "done" || f.day !== day || !f.prints?.includes(index)
  ) return
  f.prints = f.prints.filter((i) => i !== index)
  if (!f.prints.length)
    log(g, f.spot === "drawer"
      ? "Ba dấu chân từ chân tủ dẫn tới thảm. Lau xong dấu cuối, mình thấy bé đang giữ góc khăn."
      : "Mình lau ba dấu chân cạnh thảm. Bé nhấc chân lên cho mình xem đệm thịt đã khô.")
}
