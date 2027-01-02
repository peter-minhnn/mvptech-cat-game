import { log, type Game } from "./game.ts"

export function wind(g: Game, completed: number) {
  const c = g.cat
  if (!c?.signed || c.deadline || c.asleep || c.missed >= 3) return
  const current = c.wool ?? 0
  if (current !== completed || (!current && !c.tasks.includes("brush"))) return
  c.wool = current === 0 ? 1 : current === 1 ? 2 : "coat"
  if (c.wool === "coat")
    log(g, "Mình cuộn một quả bóng len cùng màu lông " + c.name + ". Bé ôm chặt bóng, liếm cho nó một cái.")
}

export function swapYarn(g: Game) {
  const c = g.cat
  if (!c?.signed || c.deadline || c.asleep || c.missed >= 3) return
  if (c.wool === "coat") c.wool = "purple"
  else if (c.wool === "purple") c.wool = "coat"
}
