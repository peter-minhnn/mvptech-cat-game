import { complete, type Cat } from "./game.ts"
import { postcardFor, type PawInk } from "./postcard.ts"

export type Night = { night: number; first: 0 | 1; step: 1 | 2 | 3 }
export type Dream = { ink: PawInk; first?: 0 | 1; step: 0 | 1 | 2 | 3 }

export const dreamLabel = (d: Dream) =>
  d.step === 3 ? "Xem giấc mơ" : d.step ? "Mơ tiếp" : "Mơ cùng bé"

// Postcards use the cat's age. Mail in the daytime is unavailable once the cat falls asleep.
export function dreamFor(c: Cat, day: number): Dream | undefined {
  return c.asleep ? nightStory(c, day) : undefined
}

function nightStory(c: Cat, day: number): Dream | undefined {
  if (!c.signed || c.deadline || !complete(c)) return
  const card = postcardFor(c, day)
  if (!card?.giftDay || !card.reply) return
  const ink = card.reply.ink
  const d = c.dream
  if (
    d?.night === day &&
    (d.first === 0 || d.first === 1) &&
    (d.step === 1 || d.step === 2 || d.step === 3)
  )
    return { ink, first: d.first, step: d.step }
  return { ink, step: 0 }
}

const mornings = {
  blue: [
    "Cá bông bơi theo sao vàng lên tận trăng. Sáng ra, bé lật đuôi cá tìm hạt nắng còn mắc trong đường chỉ.",
    "Đám mây hồng chở cá bông qua một cơn mưa sao. Sáng ra, bé rúc mũi vào cá. Vẫn còn mùi mưa!",
  ],
  red: [
    "Bé đặt chân lên trời trước. Mực bước theo, nối hai dấu chân thành trái tim. Sáng ra, bé đặt chân lên tay bạn.",
    "Mực thắp một dấu chân vàng để bé tìm đường về. Sáng ra, bé kéo gối ra cửa sổ, chừa nửa chiếc cho Mực.",
  ],
}

export function dreamPath(ink: PawInk, entry: Cat["log"][number]) {
  if (entry.path === 0 || entry.path === 1) return entry.path
  // v1.9 kept only the text of completed dreams.
  if (entry.path === undefined) {
    for (const i of [0, 1] as const) if (entry.text === "Đêm qua • " + mornings[ink][i]) return i
  }
}

export function endDream(c: Cat, morning: number) {
  const d = nightStory(c, morning - 1)
  delete c.dream
  if (d?.step === 3 && d.first !== undefined)
    c.log.unshift({
      day: morning,
      dream: true,
      path: d.first,
      text: "Đêm qua • " + mornings[d.ink][d.first],
    })
}
