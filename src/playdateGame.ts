import { afterExercise, age, canExplore, log, type Game } from "./game.ts"
import { coatOf } from "./coats.ts"
import { favorites, type Activity } from "./guestBook.ts"
import { patrons } from "./regulars.ts"

export const activities = { ball: "Bóng len", chase: "Cần câu", nap: "Gối êm" } satisfies Record<
  Activity,
  string
>

export const preferences = [
  {
    hint: "Tớ muốn vồ lông vũ!",
    memory: "Sữa vồ hụt chiếc lông vũ. Cái đuôi quét trúng chuông cửa. Cả hai lại chạy ra đón khách.",
  },
  {
    hint: "Cậu còn giữ cuộn len tớ để dưới gối chứ? Lăn sang đây nào!",
    memory: "Đậu lăn cuộn len về phía bạn. Sợi len móc vào chân ghế, hai đứa mất cả chiều gỡ hộ nhau.",
  },
  {
    hint: "Cho tớ nằm ké gối nhé!",
    memory: "Bông nhường nửa chiếc gối cho bạn, rồi kê cằm lên vai bạn ngủ luôn.",
  },
  {
    hint: "Thử vung cần câu lên cao đi! Tớ muốn có một tấm ảnh đang bay.",
    memory: "Mít nhảy theo chiếc lông vũ. Lần này cả bốn chiếc tai cùng lọt vào hình.",
  },
  {
    hint: "Tớ giao cuộn len nhé!",
    memory: "Cốm giao cuộn len đến tận chân bạn. Chưa kịp quay lưng thì món hàng đã lăn về.",
  },
  {
    hint: "Ở nhà tớ, giờ này nắng vừa tới gối. Mình nằm một lát nhé?",
    memory: "Tép ngủ say, chiếc vòng khẽ chạm vào má bạn. Dưới nắng, hai chữ “Về nhà” sáng lên.",
  },
].map((story, job) => ({ ...story, favorite: favorites[job] }))

export function invite(g: Game, job: number) {
  const cat = g.cat
  const book = cat?.regulars
  const visit = book?.visits.find((v) => v.job === job)
  if (!cat || !canExplore(cat) || !book || !visit?.read || !visit.reunion) return false
  book.invited = job
  return true
}

export function finishPlaydate(g: Game, activity: Activity) {
  const cat = g.cat
  const book = cat?.regulars
  const visit = book?.visits.find((v) => v.job === book.invited)
  if (
    !cat ||
    !canExplore(cat) ||
    !visit?.read ||
    !visit.reunion ||
    visit.photo ||
    favorites[visit.job] !== activity
  )
    return false
  visit.photo = { day: age(g), coat: coatOf(cat), activity }
  if (activity !== "nap") afterExercise(cat)
  log(g, "Ảnh đôi với " + patrons[visit.job].name + " • " + preferences[visit.job].memory)
  return true
}
