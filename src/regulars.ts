import { age, jobs, type Cat, type Game } from "./game.ts"
import type { Coat } from "./coats.ts"

export const orderNames = ["Cà phê", "Bánh kem", "Trà sữa"] as const

// Job indices are also the stable stamp IDs in a save.
export const patrons = [
  {
    name: "Sữa",
    coat: "white",
    gift: "Tách cá",
    order: 2,
    letter:
      "Tớ canh cửa quán giỏi lắm. Có điều cái chuông cứ kêu mỗi lần tớ quẫy đuôi. Tớ gửi cậu chiếc tách có con cá trốn dưới đáy nhé!",
    reunion: "Sữa ngồi im phăng phắc. Đến lúc bạn đặt ly xuống, cái đuôi lại gõ chuông leng keng.",
  },
  {
    name: "Đậu",
    coat: "blue",
    gift: "Cuộn len",
    order: 0,
    letter:
      "Hôm cậu sang trông nhà, tớ giả vờ ngủ để được đắp chăn thêm lần nữa. Cuộn len dưới gối là của cậu đấy.",
    reunion: "Đậu dắt ông sang quán. Từ túi áo ông thò ra một góc chăn quen quen.",
  },
  {
    name: "Bông",
    coat: "grey",
    gift: "Vịt bông",
    order: 2,
    letter:
      "Tắm xong, tớ đếm lại thì thấy có tới hai con vịt. Một con nổi trong bồn, một con mẹ khâu cho cậu. Cậu đoán xem tớ gửi con nào?",
    reunion: "Bông mang theo chú vịt đi tắm. Hai đứa ngồi ngắm bọt sữa tan dần sau thành ly.",
  },
  {
    name: "Mít",
    coat: "calico",
    gift: "Máy ảnh",
    order: 1,
    letter:
      "Tớ ở sau tấm rèm hôm cậu chụp ảnh. Trong tấm cuối có một cái tai thò ra. Lần sau cho tớ đứng hẳn vào khung với nhé!",
    reunion: "Mít nhón chân ghé sát chiếc bánh. Lần này ảnh chụp được cả hai tai.",
  },
  {
    name: "Cốm",
    coat: "tuxedo",
    gift: "Xe giao hàng",
    order: 0,
    letter:
      "Tớ nhận được hộp pate khô ráo dù ngoài ngõ toàn vũng nước. Tớ với bố vừa làm xong chiếc xe bé xíu này từ cái hộp rỗng.",
    reunion: "Cốm tới đón bố tan ca. Trên yên xe có thêm một cái giỏ vừa khít một chú mèo.",
  },
  {
    name: "Tép",
    coat: "ginger",
    gift: "Nhà của Tép",
    order: 1,
    letter:
      "Tớ có nhà rồi! Chị kê chiếc ổ sát cửa sổ, y như góc cậu dọn cho tớ ở trạm. Tớ dẫn chị tới quán ăn mừng nhé!",
    reunion: "Chị vừa cắt bánh, Tép đã trèo vào lòng chị. Chiếc vòng mới khắc hai chữ “Về nhà”.",
  },
] as const satisfies readonly {
  name: string
  coat: Coat
  gift: string
  order: number
  letter: string
  reunion: string
}[]

export function stamps(c: Cat) {
  return c.regulars?.visits.map((v) => v.job) ?? []
}

export function readLetter(g: Game, job: number) {
  const visit = g.cat?.regulars?.visits.find((v) => v.job === job)
  if (!visit || visit.read) return false
  visit.read = true
  return true
}

export function showGift(g: Game, job?: number) {
  const book = g.cat?.regulars
  if (!book || book.display === job) return false
  if (job === undefined) delete book.display
  else if (book.visits.some((v) => v.job === job)) book.display = job
  else return false
  return true
}

// Finish outstanding stories first. The next cafe shift is never blocked by an unread letter.
export function nextGuest(g: Game) {
  const visits = g.cat?.regulars?.visits
  if (!visits?.length) return
  const waiting = visits.find((v) => v.job !== 0 && !v.reunion) ?? visits.find((v) => !v.reunion)
  return (waiting ?? visits[(g.day + g.shifts) % visits.length]).job
}

export function stampJob(g: Game, job: number, guest?: number) {
  const cat = g.cat
  if (!cat || !Number.isInteger(job) || !jobs[job]) return
  cat.regulars ??= { visits: [] }
  const book = cat.regulars
  const day = Math.max(1, age(g))
  const visitor = job === 0 && book.visits.find((v) => v.job === guest)
  if (visitor && !visitor.reunion) {
    visitor.reunion = day
    delete visitor.read
  }
  if (!book.visits.some((v) => v.job === job)) book.visits.push({ job, day })
}
