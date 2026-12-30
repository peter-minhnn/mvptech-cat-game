import { age, type Game } from "./game.ts"
import { dreamFor, type Dream } from "./dream.ts"

export const names = {
  star: "Sao vàng",
  cloud: "Mây hồng",
  fish: "Thả cá",
  moon: "Chạm trăng",
  pink: "Chân bé",
  gold: "Chân Mực",
  heart: "Nối hai dấu",
}
export type Target = keyof typeof names
export const pictures: Record<Target, string> = {
  star: "Sao vàng",
  cloud: "Mây hồng",
  fish: "Cá bông",
  moon: "Trăng khuyết",
  pink: "Dấu chân hồng của bé",
  gold: "Dấu chân vàng của Mực",
  heart: "Trái tim",
}

export function options({ ink, step, first }: Dream): Target[] {
  if (step === 3) return []
  if (ink === "blue") return step === 0 ? ["star", "cloud"] : step === 1 ? ["fish"] : ["moon"]
  return step === 0 ? ["pink", "gold"] : step === 1 ? [first === 0 ? "gold" : "pink"] : ["heart"]
}

export function choose(g: Game, step: number, target: Target) {
  const c = g.cat
  if (!c) return false
  const d = dreamFor(c, age(g))
  if (!d || step !== d.step || d.step === 3 || !options(d).includes(target)) return false
  c.dream = {
    night: age(g),
    first: d.first ?? (target === "star" || target === "pink" ? 0 : 1),
    step: d.step === 0 ? 1 : d.step === 1 ? 2 : 3,
  }
  return true
}

export function story({ ink, first, step }: Dream) {
  if (ink === "blue")
    return [
      "Cá bông muốn bơi lên trăng. Ai sẽ dẫn đường?",
      first === 0
        ? "Sao vàng rắc nắng lên vây. Chạm để thả cá lên trời!"
        : "Mây hồng thả một chiếc thang mưa. Chạm cá để bơi lên!",
      "Cá tới rồi! Khẽ chạm trăng để gọi đàn cá nhỏ.",
      first === 0
        ? "Đàn cá đuổi theo một hạt nắng, vòng qua vành trăng."
        : "Đàn cá rủ nhau trốn mưa dưới mái trăng cong.",
    ][step]
  return [
    "Hai dấu chân trên gối bay lên trời. Chạm một dấu để thắp sao.",
    first === 0
      ? "Bé đi trước một bước. Thắp dấu vàng của Mực nhé!"
      : "Mực chờ bé bên kia trời. Thắp dấu hồng của bé nhé!",
    "Một sợi chỉ nối hai bờ trời. Chạm trái tim để thắt nơ.",
    first === 0
      ? "Hai bàn chân, một nhịp tim. Bé khẽ cựa mình trong mơ."
      : "Mực giữ một đầu sợi chỉ. Từ đâu bé cũng tìm được đường về.",
  ][step]
}
