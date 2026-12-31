import { afterExercise, age, canMeet, log, type Cat, type Game, type Trait } from "./game.ts"
import { personality } from "./room.ts"

export const gamesWithMuc = {
  playful: {
    title: "Cuộn len đi lạc",
    prompts: [
      "Chạm cuộn len để chuyền cho Mực.",
      "Mực đỡ được rồi! Chuyền về nào.",
      "Len lăn ra giữa thảm. Chạm để hai bé cùng vồ!",
    ],
    slots: [0, 2, 1],
    ending: "Cuộn len tuột mất. Hai đứa vẫn giữ tay nhau.",
  },
  timid: {
    title: "Chiếc hộp biết meo",
    prompts: [
      "Tìm đôi tai của Mực sau một chiếc hộp.",
      "Đổi vai rồi! Đôi tai nào vừa ló lên?",
      "Suỵt… tìm chiếc hộp giấu cả hai bé.",
    ],
    slots: [2, 0, 1],
    ending: "Hai đứa rúc vào chung một hộp. Đuôi thì quên giấu.",
  },
  close: {
    title: "Mật hiệu ngủ ngon",
    prompts: [
      "Chạm Mực bên phải để gửi một cái chớp mắt.",
      "Chạm bé bên trái để đáp lại.",
      "Chạm trái tim giữa hai bé để gửi lời chào.",
    ],
    slots: [2, 0, 1],
    ending: "Chớp mắt một cái, hai đứa đã ngủ khì trên thảm.",
  },
  foodie: {
    title: "Bữa tiệc tí hon",
    prompts: [
      "Tìm đĩa có một chiếc bánh cá.",
      "Mực ngửi thấy hai chiếc bánh. Chúng ở đĩa nào?",
      "Đĩa có ba chiếc bánh là phần để chia cho nhau.",
    ],
    slots: [1, 2, 0],
    ending: "Mực chìa chân giữ chiếc bánh cuối cùng. Chia đôi nhé!",
  },
} as const
export const pairSteps = 3

export function pairPhotos(c: Cat) {
  const dates = c.pairPhotos ?? {}
  return (Object.keys(gamesWithMuc) as Trait[])
    .filter((id) => dates[id])
    .sort((a, b) => dates[a]! - dates[b]!)
}

export function pairRound(c: Cat) {
  const saved = c.pairGame
  return saved &&
    Object.hasOwn(gamesWithMuc, saved.trait) &&
    Number.isInteger(saved.step) &&
    saved.step >= 0 &&
    saved.step <= pairSteps
    ? saved
    : { trait: personality(c), step: 0 }
}

// This keepsake belongs to the cat. A replay can't award today's care or change the first photo date.
export function playWithMuc(g: Game, slot: number) {
  if (!canMeet(g)) return false
  const c = g.cat!
  const { trait, step } = pairRound(c)
  const scene = gamesWithMuc[trait]
  if (step >= pairSteps || scene.slots[step] !== slot) return false
  c.pairGame = { trait, step: step + 1 }
  if (step + 1 === pairSteps && (trait === "playful" || trait === "timid")) afterExercise(c)
  if (step + 1 === pairSteps && !c.pairPhotos?.[trait]) {
    ;(c.pairPhotos ??= {})[trait] = age(g)
    log(g, "Ảnh đôi cùng Mực • " + scene.title + ". " + scene.ending)
  }
  return true
}
