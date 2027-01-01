import {
  age,
  canExplore,
  care,
  afterExercise,
  remember,
  log,
  serving,
  type Game,
  type Cat,
} from "./game.ts"
import { chooseFlavor, feedSnack } from "./flavor.ts"
import { fishName } from "./boatState.ts"
import {
  imprint,
  seasonForDay,
  type House,
  type Look,
  type RoomId,
  type Friend,
  type Page,
} from "./houseState.ts"

export const titles = {
  hall: "Phòng khách",
  kitchen: "Nhà bếp",
  bed: "Phòng ngủ",
  bath: "Phòng tắm",
  balcony: "Ban công",
  garden: "Sân vườn",
}
export const residents = [
  { name: "Nếp", coat: "white", line: "Nghe tiếng mở tủ là Nếp chạy ngay ra bếp." },
  { name: "Tiêu", coat: "tuxedo", line: "Tiêu đợi bóng lăn qua rồi mới giơ chân chặn." },
  { name: "Mơ", coat: "siamese", line: "Mơ hay cuộn tròn trên chiếc khăn vừa phơi." },
] as const
export const clothes = { bow: "Nơ anh đào", flower: "Hoa cúc", leaf: "Chồi non", star: "Sao băng" }
export const seasons = ["Xuân", "Hạ", "Thu", "Đông"]
export const festivals = ["Hội mai vàng", "Đua diều", "Rước đèn trăng", "Đêm tuyết đầu mùa"]
export const trails = ["Suối đá", "Vườn bướm", "Đồi cỏ"]
export const season = (g: Game) => seasonForDay(age(g))
export const getHouse = (c: Cat): House => (c.house ??= {})
export const roomOf = (h: House) => h.room ?? "hall"
export const pageOf = (h: House) => h.page ?? "rooms"
export function activeFriend(h: House) {
  return h.friends?.[(h.focus ?? 0) - 1]
}
export function enter(h: House, page: Page, room?: RoomId) {
  h.page = page
  if (room) h.room = room
  if (page !== "family" && page !== "clothes") delete h.focus
}
export function adoptFriend(g: Game, id: number) {
  const c = g.cat
  if (!c || !canExplore(c) || !Number.isInteger(id) || !residents[id]) return false
  const h = getHouse(c),
    friends = (h.friends ??= [])
  if (friends.length >= 2 || friends.some((f) => f.id === id)) return false
  friends.push({ id, needs: 0, days: 0 })
  h.focus = friends.length
  log(g, "Bạn cùng nhà • " + residents[id].name + " đã mang chiếc tô nhỏ đến ở cùng " + c.name + ".")
  return true
}
export const needs = ["Cho ăn", "Rót nước", "Chải lông", "Khám tai", "Chơi chung"]
export function tend(g: Game, friend: Friend, i: number) {
  const c = g.cat
  if (
    !c ||
    !canExplore(c) ||
    !c.house?.friends?.includes(friend) ||
    !Number.isInteger(i) ||
    !needs[i] ||
    friend.needs & (1 << i)
  )
    return false
  friend.needs |= 1 << i
  if (i === 4) remember(c, "playful")
  if (friend.needs === 31) {
    friend.days++
    if (friend.days === 1)
      log(
        g,
        "Hai chiếc đuôi • " +
          c.name +
          " nhích qua một chút, vừa đủ chỗ cho " +
          residents[friend.id].name +
          " ngủ cùng.",
      )
  }
  return true
}
export function unlocked(h: House, look: Look) {
  if (look === "leaf") return !!h.marks
  if (look === "star") return !!h.festivals
  return true
}

export function memory(c: Cat) {
  const h = c.house,
    m = h?.memories
  if (h?.away)
    return "Vắng " + h.away + " ngày, bạn vừa mở cửa thì " + c.name + " đã dụi trán vào chân bạn."
  if ((m?.treat ?? 0) >= 3 && !c.tasks.includes("treat"))
    return "Bé gõ chân vào ngăn pate, nhìn bạn rồi lại gõ thêm một cái."
  if ((m?.ball ?? 0) >= 3 && (m?.ball ?? 0) > (m?.stroke ?? 0))
    return c.name + " nhớ trò chuyền bóng. Bé đã tha len ra thảm chờ bạn."
  if ((m?.stroke ?? 0) >= 3) return "Vừa thấy bàn tay quen, " + c.name + " tự nhắm mắt, đưa trán tới."
  if (c.gifts[0]) return "Bé vẫn giấu món quà đầu tiên dưới gối. Đó là " + c.gifts[0].toLowerCase() + "."
  if (m?.clinic) return "Bé lại đặt cằm lên tay bạn, hệt như hôm từ phòng khám về."
  return "Chạm bé hoặc cùng bé chơi. Dần dần bé sẽ tự tìm đến bạn."
}

export type Item =
  | "cake"
  | "scale"
  | "clippers"
  | "cotton"
  | "parcel"
  | "badge"
  | "key"
  | "cup"
  | "shelf"
  | "bag"
  | "fish"
  | "chicken"
  | "pot"
  | "bowl"
  | "jug"
  | "roll"
  | "basket"
  | "sock"
  | "cushion"
  | "ball"
  | "butterfly"
  | "bell"
  | "towel"
  | "tent"
  | "box"
  | "foot"
  | "glass"
  | "light"
  | "ribbon"
  | "pillow"
  | "soap"
  | "shower"
  | "dryer"
  | "seeds"
  | "plant"
  | "flower"
  | "bird"
  | "leaf"
  | "boat"
  | "kite"
  | "snow"
  | "branch"
  | "star"
  | "brush"
  | "map"
  | "comb"
  | "rope"
  | "moon"
export type Target = Item | "cat" | "friend"
export function beat(label: string, text: string, item: Item, target: Target, roll = false) {
  return { label, text, item, target, roll }
}
export type Beat = ReturnType<typeof beat>
export const pranks = [
  {
    name: "Chiếc cốc biết bay",
    move: beat("Nhặt cốc", "Bé vừa gạt cốc rồi quay mặt đi. Đặt cốc lên kệ nhé.", "cup", "shelf"),
    end: "Bé thò chân lên kệ… thôi, lần này chỉ chạm nhẹ.",
  },
  {
    name: "Cái túi mọc đuôi",
    move: beat("Dụ bé ra", "Cái đuôi trong túi khẽ ngoáy. Đưa cá giấy tới dụ bé ra.", "fish", "cat"),
    end: "Hai chiếc tai bật ra trước. Cái túi thở phào!",
  },
  {
    name: "Cuộn giấy trốn chạy",
    move: beat(
      "Cuộn giấy lại",
      "Giấy trắng chạy dài từ ghế đến chân bé. Lăn cuộn về giỏ.",
      "roll",
      "basket",
      true,
    ),
    end: "Bé ngồi lên mép giấy cuối cùng, nhất định giữ hộ.",
  },
  {
    name: "Chiếc tất mất tích",
    move: beat(
      "Cất tất",
      "Bé tha tất giấu dưới gầm giường. Kéo chiếc tất ra bỏ vào giỏ.",
      "sock",
      "basket",
    ),
    end: "Thêm một chiếc nữa thò ra dưới bụng bé!",
  },
  {
    name: "Vết cào trên ghế",
    move: beat("Đặt trụ cào", "Bé sắp cào ghế. Đưa trụ quấn dây tới cho bé.", "rope", "cat"),
    end: "Bé duỗi lưng, hai chân ôm lấy trụ. Ghế thoát rồi.",
  },
  {
    name: "Đuổi cánh bướm",
    move: beat("Đón bướm", "Bé chạy theo cánh bướm. Đưa bướm về chậu hoa.", "butterfly", "plant"),
    end: "Bé ngồi yên canh chậu hoa, mắt vẫn đảo qua đảo lại.",
  },
  {
    name: "Đường đua lúc nửa đêm",
    move: beat("Lăn bóng", "Bé vừa chạy tròn ba vòng. Lăn bóng đón đầu bé nhé!", "ball", "cat", true),
    end: "Bé ghì cuộn len dưới cằm. Chặng đua cuối về thẳng giấc mơ.",
  },
]
export function trouble(g: Game) {
  if (g.cat?.house?.mess && g.cat.house.prank === undefined) return 2
  const c = g.cat!,
    h = c.house
  return h?.prank ?? (age(g) - 1 + c.origin) % pranks.length
}
export const chapters = [
  "Chiếc khăn biết đi",
  "Lều của hai đứa",
  "Dấu chân lạ",
  "Ai ngủ ở đây?",
  "Tân gia tí hon",
  "Bản đồ dưới gối",
  "Một đêm mất điện",
  "Hai chiếc chìa khóa",
]
export function nextChapter(h: House) {
  const d = h.camp?.days ?? []
  if (!d.length) return 1
  if (d.length >= chapters.length) return Infinity
  return Math.max(d[d.length - 1] + 1, d[0] + [0, 1, 2, 3, 4, 7, 13, 20][d.length])
}
export function ending(h: House) {
  const a = h.camp?.choices
  if (a?.length !== 8) return
  if (a[7] === 0 && a[5] === 0) return "Trạm thư dưới mái lều"
  if (a[7] === 1 && a[6] === 1) return "Rạp bóng tí hon"
  return "Mái nhà luôn sáng đèn"
}
export function chapter(g: Game) {
  const c = g.cat!,
    t = c.house?.camp,
    k = t?.days.length ?? 0,
    name = fishName(c) ?? "chú cá giấy"
  switch (k) {
    case 0:
      return beat(
        "Mang khăn",
        "Bé kéo một góc khăn về phía thùng giấy rồi ngoái nhìn bạn.",
        "towel",
        "box",
      )
    case 1:
      return t?.step
        ? beat("Đặt gối", "Kê thêm chiếc gối để mái lều khỏi xẹp.", "pillow", "tent")
        : beat("Dựng mái", "Bạn cầm một đầu khăn. Bé giữ đầu kia bằng hai chân.", "towel", "box")
    case 2:
      return beat(
        "Soi dấu chân",
        "Một hàng dấu chân nhỏ hơn chân " + c.name + " dẫn vào lều. Soi thử nhé.",
        "glass",
        "foot",
      )
    case 3:
      return beat(
        "Gọi Mực",
        "Trong lều có tiếng ngáy. Đưa " + name + " tới cửa lều xem nào.",
        "fish",
        "tent",
      )
    case 4:
      return beat("Trang trí lều", "Mực nhường bạn chọn món đầu tiên để treo trên cửa.", "light", "tent")
    case 5:
      return beat(
        "Mở bản đồ",
        "Hai bé tìm thấy đường hầm vẽ sau tấm bản đồ. Đường đi đâu nhỉ?",
        "map",
        "tent",
      )
    case 6:
      return beat(
        "Soi mái lều",
        t!.choices[5]
          ? "Gió trên đồi thổi tắt đèn. Mực lấy chân che gió."
          : "Chiếc thuyền thư cập bến đúng lúc mất điện. Mực đánh rơi đèn.",
        "light",
        "tent",
      )
    default:
      return beat(
        "Gửi chìa khóa",
        "Hai bé tặng bạn một chiếc chìa khóa. Chiếc còn lại sẽ dành cho ai?",
        "star",
        "tent",
      )
  }
}
export const bellChoices = [
  ["Theo tiếng chuông", "Gọi Mây về"],
  ["Hỏi Đốm", "Đọc mảnh giấy"],
  ["Leo lên đồi", "Nấp dưới cây"],
  ["Treo ở hiên", "Trao cho Muối"],
  ["Để cửa mở", "Hẹn mỗi tối"],
]
export const keyChoices = [
  ["Đi cùng Mực", "Để bé dẫn đường"],
  ["Gõ cửa", "Đợi bên thềm"],
  ["Tặng bóng", "Chia khăn"],
  ["Mở cửa đón bạn", "Cất chìa bên cửa"],
]
export const options = [
  ["Mang khăn"],
  ["Dựng lều"],
  ["Soi dấu chân"],
  ["Gọi Mực"],
  ["Treo đèn", "Buộc nơ"],
  ["Ra bến thư", "Lên đồi"],
  ["Thắp đèn", "Chiếu bóng"],
  ["Mời hàng xóm", "Tặng Mực"],
]
export function progressCamp(g: Game, choice = 0) {
  const c = g.cat
  if (!c || !canExplore(c)) return false
  const h = getHouse(c),
    k = h.camp?.days.length ?? 0
  if (!options[k]?.[choice] || age(g) < nextChapter(h)) return false
  const t = (h.camp ??= { days: [], choices: [], step: 0 })
  if (k === 1 && !t.step) {
    t.step = 1
    return true
  }
  t.days.push(age(g))
  t.step = 0
  t.choices.push(choice)
  const text = [
    c.name + " tha khăn đến thùng giấy. Sáng mai mình sẽ cùng dựng lều.",
    "Bé thử nằm chéo, để trống đúng một nửa chiếc gối.",
    "Hai vệt bùn in lên gối. Cứ như có ai đến ngủ nhờ.",
    "Mực mở một mắt rồi lăn qua, nhường chỗ cho " + c.name + ".",
    (choice ? "Chiếc nơ rung rinh." : "Đèn lồng lung linh.") + " Tách! Hai bé cùng nhìn vào ống kính.",
    choice ? "Trên đồi có tấm màn trắng bằng cả bầu trời." : "Con thuyền giấy chở thư cho cả xóm.",
    choice
      ? "Đôi tai bé đổ bóng thành con thỏ. Mực vỗ chân lên vách."
      : "Mỗi ô cửa bật sáng, từng chút một, đến tận nhà Mực.",
    ending(h) === "Trạm thư dưới mái lều"
      ? "Sáng nay có ba lá thư nằm dưới gối, cả ba đều in dấu chân."
      : ending(h) === "Rạp bóng tí hon"
        ? "Mực bán vé bằng lá khô, còn " + c.name + " diễn vai thỏ trên màn vải."
        : "Từ nay bé nào đi lạc cũng có một ô cửa sáng đèn để tìm về.",
  ][k]
  log(g, (ending(h) ?? chapters[k]) + " • " + text)
  return true
}

const walk: Beat[][] = [
  [
    beat("Trải bản đồ", "Đưa bản đồ tới bến thuyền.", "map", "boat"),
    beat("Bắc cầu", "Kéo nhánh cây qua dòng nước đến bờ bên kia.", "branch", "foot"),
    beat("Thả thuyền", "Đưa thuyền đến chỗ cá đang bơi.", "boat", "fish"),
  ],
  [
    beat("Mở đường", "Mang hoa đến cạnh bụi lá.", "flower", "plant"),
    beat("Đưa bướm về", "Theo cánh bướm về khóm hoa.", "butterfly", "flower"),
    beat("Nhặt lá", "Giấu chiếc lá bé vừa tìm vào giỏ.", "leaf", "basket"),
  ],
  [
    beat("Tìm dấu", "Soi dấu chân trên đồi.", "glass", "foot"),
    beat("Thả diều", "Đưa diều lên phía ngôi sao.", "kite", "star"),
    beat("Gửi chuông", "Treo chuông vào cành cây.", "bell", "branch"),
  ],
]
const party = [
  [
    beat("Ươm mai", "Đặt hạt vào chậu nhỏ.", "seeds", "plant"),
    beat("Cài hoa", "Mang nhành mai tới cho bé.", "flower", "cat"),
  ],
  [
    beat("Buộc đuôi", "Buộc dải ruy băng vào diều.", "ribbon", "kite"),
    beat("Thả diều", "Đưa diều lên ngọn cây.", "kite", "branch"),
  ],
  [
    beat("Treo đèn", "Treo đèn bên cành lá.", "light", "branch"),
    beat("Đón trăng", "Đưa bánh hình trăng tới cho bé ngửi.", "moon", "cat"),
  ],
  [
    beat("Lăn tuyết", "Lăn quả cầu tuyết đến chân bé.", "snow", "cat", true),
    beat("Choàng khăn", "Quấn khăn cho bạn tuyết nhé.", "towel", "snow"),
  ],
]
export function sequence(g: Game) {
  const c = g.cat!,
    h = c.house ?? {},
    room = roomOf(h)
  if (h.page === "party") return party[season(g)]
  if (h.page === "walk") return walk[h.route ?? 0]
  switch (room) {
    case "kitchen":
      return [
        beat(
          "Cho vào nồi",
          "Chọn vị rồi kéo nguyên liệu vào nồi.",
          h.recipe ? "chicken" : "fish",
          "pot",
        ),
        beat("Dọn bữa", "Đưa tô thức ăn đến cho bé. Dùng chung phần hạt cả ngày.", "bowl", "cat"),
      ]
    case "bed":
      return [
        beat("Đặt gối", "Xếp gối bên cạnh bé.", "pillow", "cat"),
        beat("Đắp khăn", "Kéo khăn lên cho bé chợp mắt.", "towel", "cat"),
      ]
    case "bath":
      return [
        beat("Xoa bọt", "Chạm miếng bọt biển hoặc kéo tới bé.", "soap", "cat"),
        beat("Xả nước", "Đưa vòi sen đến chỗ có bọt.", "shower", "cat"),
        beat("Sấy lông", "Đưa máy sấy tới bên bộ lông ướt.", "dryer", "cat"),
      ]
    case "balcony":
      return [
        beat("Gieo hạt", "Thả hạt xuống chậu đất.", "seeds", "plant"),
        beat("Tưới cây", "Rót nước cho mầm nhỏ bên cửa sổ.", "jug", "plant"),
      ]
    case "garden":
      return [
        beat("Gọi chim", "Đưa hạt tới chỗ chim sẻ.", "seeds", "bird"),
        beat("Mời bạn", "Lăn cuộn len tới cho bạn hàng xóm.", "ball", "friend", true),
      ]
    default:
      return []
  }
}
export const keyOf = (h: House) => (h.page === "party" || h.page === "walk" ? h.page : roomOf(h))
export function current(g: Game) {
  const h = g.cat?.house ?? {}
  if (h.page === "tent")
    return (h.camp?.days.length ?? 0) < 8 && age(g) >= nextChapter(h) ? chapter(g) : undefined
  if (h.page === "prank") {
    const i = trouble(g)
    return (h.antics ?? 0) & (1 << i) ? undefined : pranks[i].move
  }
  if (h.page && h.page !== "rooms" && h.page !== "party" && h.page !== "walk") return
  return sequence(g)[h.progress?.[keyOf(h)] ?? 0]
}
export const results = {
  hall: "",
  kitchen: "Bé liếm sạch tô rồi ngồi chờ bạn rót nước.",
  bed: "Bé gác cằm lên gối. Cái đuôi vẫn quấn lấy tay bạn.",
  bath: "Bộ lông phồng lên như một bông mây. Bé rũ nước trúng cả bạn!",
  balcony: "Mầm bật lên. Một chú sẻ chuyền qua chào bé.",
  garden: "Hai bé lăn bóng cho nhau đến lúc chim sẻ về tổ.",
}
export const souvenirs = ["Vỏ ốc xanh", "Lá in cánh bướm", "Chuông gió"]
export function perform(g: Game, expected: Beat, choice = 0) {
  const c = g.cat
  if (!c || !canExplore(c)) return ""
  const h = getHouse(c),
    now = current(g)
  if (!now || now.label !== expected.label || now.item !== expected.item) return ""
  if (h.page === "tent") return progressCamp(g, choice) ? "ok" : ""
  if (h.page === "prank") {
    const i = trouble(g)
    h.antics = (h.antics ?? 0) | (1 << i)
    imprint(c, i === 0 || i === 2 || i === 3 ? "clumsy" : i === 1 ? "picky" : "curious")
    remember(c, i === 1 ? "timid" : "playful")
    if (i === 6 || i === 5) afterExercise(c)
    if (i === 0 || i === 2 || i === 3) delete h.mess
    if (h.antics === 1 << i) log(g, pranks[i].name + " • " + pranks[i].end)
    return "ok"
  }
  const key = keyOf(h),
    progress = (h.progress ??= {}),
    n = progress[key] ?? 0
  if (key === "kitchen" && n === 1 && !serving(c).food) {
    if (c.refill) {
      chooseFlavor(c, h.recipe ? "chicken" : "tuna")
      feedSnack(g, c.refill.round)
    } else {
      const msg = care(g, "food")
      if (!serving(c).food) return msg
    }
  }
  progress[key] = n + 1
  if (progress[key] === sequence(g).length) {
    if (key === "walk") {
      imprint(c, "curious")
      const i = h.route ?? 0
      if (!((h.marks ?? 0) & (1 << i)))
        log(g, trails[i] + " • " + c.name + " tha về " + souvenirs[i].toLowerCase() + ".")
      h.marks = (h.marks ?? 0) | (1 << i)
      afterExercise(c)
    } else if (key === "party") {
      const i = season(g)
      if (!((h.festivals ?? 0) & (1 << i)))
        log(g, festivals[i] + " • Dấu chân đầu tiên của mùa " + seasons[i].toLowerCase() + ".")
      h.festivals = (h.festivals ?? 0) | (1 << i)
    } else if (key === "bath") {
      care(g, "brush")
      h.wet = true
    } else if (key === "garden") afterExercise(c)
    else if (key === "bed") remember(c, "close")
  }
  return "ok"
}
