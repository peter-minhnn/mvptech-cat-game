import { coatOf } from "./coats.ts"
import { age, canExplore, log, type Game } from "./game.ts"
import { gifts, type Gift } from "./guestBook.ts"
import { patrons } from "./regulars.ts"

export const giftNames = { fish: "Cá giấy", flower: "Hoa vải", star: "Sao gỗ" } satisfies Record<
  Gift,
  string
>
export const thanks = {
  fish: "khều nhẹ, cá giấy lướt trên thảm.",
  flower: "cài hoa lên tai, nghiêng đầu khoe bé.",
  star: "gõ chân lên ngôi sao. Cốc, cốc, cốc!",
}

// Spots are always listed from left to right. The clue order follows each story.
type Visit = {
  letter: string
  spots: [string, string, string]
  clues: [number, string][]
  ending: string
}
export const visits: Visit[] = [
  {
    letter: "Chuông cửa quán tớ bỗng im bặt. Đuôi tớ vẫn quẫy mà! Cậu ghé xem giúp nhé?",
    spots: ["Tách cá", "Cửa sổ", "Chuông cửa"],
    clues: [
      [0, "Có một mẩu ruy băng vắt qua miệng tách. Nhìn thử nào."],
      [1, "Ruy băng lay lay. Gió lùa vào từ đâu nhỉ?"],
      [2, "Đầu kia vướng trên cao. Buộc lại dây cho chuông nào!"],
    ],
    ending:
      "Leng keng! Sữa mở cửa đón vị khách đầu tiên. Lần này chính cái đuôi làm nhiệm vụ rung chuông.",
  },
  {
    letter: "Chiếc chăn ông đắp cho tớ biến mất rồi. Chỉ còn một sợi len tím. Sang tìm cùng tớ nhé!",
    spots: ["Cuộn len", "Ghế bành", "Giỏ mây"],
    clues: [
      [0, "Sợi tím tuột ra từ đâu nhỉ? Chạm vào đó nhé."],
      [2, "Sợi len luồn qua mấy nan mây. Mở giỏ ra xem!"],
      [1, "Một góc chăn thò ra dưới chỗ ông ngồi đọc sách."],
    ],
    ending:
      "Đậu kéo chăn ra khỏi gầm ghế. Ông vừa mở sách, hai đứa đã cuộn tròn dưới cùng một tấm chăn.",
  },
  {
    letter: "Tớ đếm đi đếm lại vẫn thiếu một bạn vịt con. Cậu sang giúp tớ gọi cả đàn về ăn nhé!",
    spots: ["Chậu nước", "Kệ khăn", "Vịt bông"],
    clues: [
      [1, "Chiếc khăn vừa gấp bỗng nhúc nhích. Xem trên kệ nào."],
      [0, "Dấu chân ướt dẫn đến chỗ có bọt xà phòng."],
      [2, "Có tiếng chíp chíp sau lưng bạn vịt to!"],
    ],
    ending:
      "Vịt con ngủ quên sau lưng vịt bông. Bông rón rén mang cả hai về ổ, rồi nằm canh cho bạn ngủ.",
  },
  {
    letter: "Tớ hẹn giờ chụp ảnh mà cứ thiếu một chiếc tai. Sang nhà làm mẫu với tớ nhé?",
    spots: ["Rèm cửa", "Máy ảnh", "Chậu cây"],
    clues: [
      [2, "Có chiếc lá che mất một góc ảnh. Tìm chậu cây nhé."],
      [0, "Vẫn hơi tối. Kéo hoặc chạm vào rèm để đón nắng nhé."],
      [1, "Đủ bốn tai rồi! Bấm nút trên máy ảnh thôi."],
    ],
    ending:
      "Tách! Mít nhắm tịt mắt, còn bé thè lưỡi. Tấm ảnh ngộ nghĩnh nhất được treo ngay cạnh cửa sổ.",
  },
  {
    letter: "Tớ có một chuyến giao hàng bí mật cho bố. Sang giúp tớ chuẩn bị trước khi bố về nhé!",
    spots: ["Xe đạp", "Hộp giấy", "Giỏ hàng"],
    clues: [
      [2, "Tờ đơn cài ở quai giỏ. Xem bố đặt gì nhé."],
      [1, "Đơn ghi “một ngày nghỉ”. Mở hộp giấy xem có gì nào!"],
      [0, "Cả hộp đầy hoa! Mang hoa ra xe của bố đi."],
    ],
    ending: "Cốm giấu hoa vào giỏ xe. Bố đọc tờ đơn, cười rồi dắt cả hai đi hóng gió.",
  },
  {
    letter: "Tớ muốn khoe chiếc vòng mới nhưng chẳng thấy đâu. Sang nhà tớ trước khi nắng tắt nhé!",
    spots: ["Ổ mèo", "Cửa sổ", "Khung ảnh"],
    clues: [
      [1, "Tép thường ngắm nắng ở ô cửa nào?"],
      [2, "Nắng chiếu lên tấm hình hôm Tép về nhà. Nhìn kỹ nhé."],
      [0, "Trong ảnh có một sợi dây đỏ lấp ló dưới chiếc ổ!"],
    ],
    ending: "Tép đeo lại chiếc vòng đỏ. Hai đứa nằm sát nhau trong vệt nắng cuối cùng của ngày.",
  },
]

function host(g: Game) {
  const cat = g.cat
  const book = cat?.regulars
  if (cat && canExplore(cat)) return book?.visits.find((v) => v.job === book.invited && v.photo)
}

export function packGift(g: Game, gift: Gift) {
  const stamp = host(g)
  if (!stamp || stamp.trip || !gifts.includes(gift)) return false
  stamp.trip = { gift, step: 0 }
  return true
}

export function discover(g: Game, spot: number) {
  const stamp = host(g)
  const trip = stamp?.trip
  if (!stamp || !trip || !g.cat || trip.day) return false
  const story = visits[stamp.job]
  if (story.clues[trip.step]?.[0] !== spot) return false
  if (++trip.step === story.clues.length) {
    trip.day = age(g)
    trip.coat = coatOf(g.cat)
    log(g, "Ghé nhà " + patrons[stamp.job].name + " • " + giftNames[trip.gift] + ". " + story.ending)
  }
  return true
}
