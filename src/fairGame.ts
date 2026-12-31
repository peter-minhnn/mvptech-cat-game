import { coatOf } from "./coats.ts"
import { age, canExplore, log, type Game } from "./game.ts"
import { fairGuests, photographed, type GuestBook, type Pair, type Gift } from "./guestBook.ts"
import { patrons } from "./regulars.ts"

export function newGroups(book: GuestBook) {
  const jobs = fairGuests(book)
  const pairs: Pair[] = []
  for (let i = 0; i < jobs.length; i++) {
    for (const b of jobs.slice(i + 1)) {
      const pair: Pair = [jobs[i], b]
      if (!photographed(book, pair)) pairs.push(pair)
    }
  }
  return pairs
}

export function keepsake(book: GuestBook, job: number) {
  return book.visits.find((v) => v.job === job)?.trip?.gift
}

const promises: Record<Gift, string[]> = {
  fish: [
    "Tớ cho cá giấy trông cửa quán. Khách nào vào cũng chào nó!",
    "Ông làm cho cá giấy một chiếc thuyền bằng trang sách cũ.",
    "Vịt con cứ đòi rủ cá giấy xuống chậu tắm. May tớ cản kịp!",
    "Cá giấy lên ảnh cứ như đang bơi giữa trời ấy!",
    "Cá giấy ngồi giỏ xe của bố, đi giao hàng cùng tớ đấy.",
    "Tớ hong cá giấy bên cửa sổ. Gió thổi là đuôi nó vẫy!",
  ],
  flower: [
    "Khách tưởng hoa vải là hoa thật, suýt tưới cả ấm trà!",
    "Ông khâu hoa vải lên góc chăn để tớ dễ tìm hơn.",
    "Vịt con ngủ trong cánh hoa vải. Để tớ gọi bạn dậy nhé!",
    "Cài hoa vải lên tai nào. Lần này tớ nhớ mở mắt rồi!",
    "Bố cài hoa vải lên chuông xe. Rung một cái, hoa múa ngay!",
    "Hoa vải trên chiếc vòng đỏ của tớ vẫn thơm mùi nhà cậu.",
  ],
  star: [
    "Tớ treo sao gỗ cạnh chuông cửa. Giờ quán có đến hai tiếng chào!",
    "Ông bảo sao gỗ là đèn ngủ. Tớ ôm nó trong chăn mỗi tối.",
    "Đàn vịt con cứ đi theo sao gỗ. Chắc tưởng là vịt đầu đàn!",
    "Nhìn vào sao gỗ nhé. Mẹo để cả bọn cùng nhìn máy ảnh đấy!",
    "Bố gắn sao gỗ lên xe. Từ xa tớ đã biết bố về!",
    "Tớ giấu sao gỗ dưới gối. Tối qua mơ thấy cả bầu trời.",
  ],
}
export function greeting(book: GuestBook, job: number) {
  return patrons[job].name + " • " + promises[keepsake(book, job)!][job]
}

export function stringFlags(g: Game, guests: Pair) {
  const c = g.cat,
    book = c?.regulars
  if (
    !c ||
    !canExplore(c) ||
    !book ||
    book.fair ||
    !newGroups(book).some(([a, b]) => a === guests[0] && b === guests[1])
  )
    return false
  book.fair = { guests, step: 1, firstRight: false }
  return true
}

export function hangGift(g: Game, job: number, right: boolean) {
  const c = g.cat,
    fair = c?.regulars?.fair
  if (!c || !canExplore(c) || !fair || fair.step === 3 || job !== fair.guests[fair.step - 1])
    return false
  if (fair.step === 1) {
    fair.firstRight = right
    fair.step = 2
  } else {
    if (right === fair.firstRight) return false
    fair.step = 3
  }
  return true
}

export function swapGifts(g: Game) {
  const c = g.cat,
    fair = c?.regulars?.fair
  if (!c || !canExplore(c) || fair?.step !== 3) return false
  fair.firstRight = !fair.firstRight
  return true
}

export function takeGroupPhoto(g: Game, wave?: number) {
  const cat = g.cat,
    book = cat?.regulars,
    fair = book?.fair
  if (!cat || !canExplore(cat) || !book || fair?.step !== 3 || photographed(book, fair.guests))
    return false
  const [a, b] = fair.guests
  if (wave !== undefined && wave !== -1 && wave !== a && wave !== b) return false
  const guests: Pair = fair.firstRight ? [b, a] : [a, b]
  book.groups ??= []
  book.groups.unshift({ guests, day: age(g), coat: coatOf(cat), ...(wave !== undefined && { wave }) })
  delete book.fair
  log(
    g,
    "Ngày hội khu phố • " +
      patrons[guests[0]].name +
      " và " +
      patrons[guests[1]].name +
      " rủ bé chụp ảnh dưới dây cờ.",
  )
  return true
}
