import { age, canExplore, log, remember, afterExercise, payShift, type Cat, type Game } from "./game.ts"
import { imprint, freeSpot, type Piece } from "./houseState.ts"
import { neighbors } from "./neighbors.ts"
import { beat, ending, getHouse, residents, keyChoices, type Item } from "./house.ts"

export const traits = {
  cuddle: ["Nhõng nhẽo", "Bé gối đầu lên cổ tay, giữ bạn lại thêm một chút."],
  food: ["Ham ăn", "Bé có thể nhận ra tiếng mở túi hạt từ tận ban công."],
  clumsy: ["Hậu đậu", "Mỗi lần nhảy hụt bé đều giả vờ ngồi liếm chân."],
  curious: ["Tò mò", "Bé ngửi từng món đồ mới rồi thử khều bằng một chân."],
  picky: ["Khó tính", "Bé thích nằm đúng nếp khăn cũ, cạnh chiếc tô quen."],
}

export function feeling(g: Game) {
  const c = g.cat!,
    h = c.house
  if (h?.comfort) return h.comfort.kind
  if (c.recovering) return 4
  if (age(g) % 7 === 6) return 3
  if (c.missed || g.shifts >= 2) return 1
  if (h?.pair?.step === 2 || h?.away) return 2
  return (age(g) + c.origin) % 4 === 2 ? 0 : 1
}

export const moods = [
  {
    title: "Hắt xì!",
    line: "Bụi bông bay lên. Bé hắt hơi, lấy chân dụi mũi.",
    first: beat("Lau mũi", "Đưa góc khăn mềm tới gần bé.", "towel", "cat"),
    last: "Bé ngửi lại chiếc khăn rồi dụi trán vào tay bạn.",
  },
  {
    title: "Một cái ngáp dài",
    line: "Mí mắt bé cứ rủ xuống rồi lại cố mở ra.",
    first: beat("Kê gối", "Kéo gối đến chỗ bé nằm.", "pillow", "cat"),
    last: "Chưa đếm đến ba, bé đã ngủ khò.",
  },
  {
    title: "Chiếc đuôi căng thẳng",
    line: "Bé thu người sau ghế. Đuôi cứ đập vào chân ghế.",
    first: beat("Dọn góc yên", "Kéo tấm đệm về phía bé.", "cushion", "cat"),
    last: "Bé thả lỏng đuôi, khẽ chạm chân bạn.",
  },
  {
    title: "Sấm ngoài cửa sổ",
    line: "Một tiếng ì ầm. Hai tai cụp xuống, bé tìm chỗ nấp.",
    first: beat("Dựng chỗ trú", "Mang lều vải tới cho bé.", "tent", "cat"),
    last: "Mưa vẫn rơi. Bé thôi run, chỉ còn tiếng rừ rừ.",
  },
  {
    title: "Hôm nay về nhà",
    line: "Sau buổi khám, bé đi được vài bước rồi ngồi xuống chờ bạn.",
    first: beat("Trải khăn", "Trải khăn ấm cạnh bé.", "towel", "cat"),
    last: "Bé tự bò ra khỏi khăn tìm bạn. Nhớ kiểm tra hai tô trong Giờ ăn nhé.",
  },
]
export const soothe = beat(
  "Ngồi bên bé",
  "Đưa chiếc gối nhỏ đến cạnh bé rồi ngồi yên một lát.",
  "cushion",
  "cat",
)
export function comfort(g: Game, kind: number, step: number) {
  const c = g.cat
  if (!c || !canExplore(c) || kind !== feeling(g) || step !== (c.house?.comfort?.step ?? 0) || step >= 2)
    return false
  getHouse(c).comfort = { kind, step: step + 1 }
  if (step === 1) {
    imprint(c, "cuddle")
    remember(c, "close")
    log(g, moods[kind].title + " • " + moods[kind].last)
  }
  return true
}
export const pairScenes = [
  beat("Rủ đuổi bắt", "Một chiếc tất vụt qua. Hai cái đuôi cùng dựng đứng!", "sock", "friend"),
  beat("Chuyền bóng", "Hai bé chạy một vòng quanh thảm. Lăn bóng cho bạn nhé.", "ball", "friend", true),
  beat(
    "Chia đồ chơi",
    "Cả hai cùng giữ quả bóng rồi quay lưng giận dỗi. Lấy thêm đồ chơi cho bé.",
    "fish",
    "cat",
  ),
  beat("Làm hòa", "Một chiếc chân rụt rè chìa ra. Chuyền lại bóng nhé.", "ball", "friend", true),
  beat(
    "Nằm cạnh nhau",
    "Hai bé thay nhau liếm tai. Đưa chiếc gối dài tới cho cả hai.",
    "pillow",
    "friend",
  ),
]
export function partner(h: Cat["house"]) {
  const slot = h?.pair?.partner ?? (h?.friends?.length ? 1 : 0)
  const friend = h?.friends?.[slot - 1]
  return {
    slot,
    id: friend ? friend.id + 1 : 0,
    friend,
    guest: friend ? residents[friend.id] : { name: "Mực", coat: "calico" as const },
  }
}
export function together(g: Game, slot: number, n: number) {
  const c = g.cat
  if (
    !c ||
    !canExplore(c) ||
    partner(c.house).slot !== slot ||
    !pairScenes[n] ||
    n !== (c.house?.pair?.step ?? 0)
  )
    return false
  const h = getHouse(c),
    { id, guest } = partner(h)
  const played = h.pair?.played ?? 0
  h.pair = { partner: slot, step: n + 1, played }
  if (n === 4 && !(played & (1 << slot))) {
    h.pair.played |= 1 << slot
    const bonds = (h.closeness ??= [0, 0, 0, 0])
    bonds[id] = Math.min(999, bonds[id] + 1)
    if (!played) {
      afterExercise(c)
      remember(c, "playful")
      imprint(c, "curious")
    }
    log(
      g,
      "Gối chung với " +
        guest.name +
        " • " +
        (bonds[id] >= 3
          ? "Cả hai quen đến mức tự chừa chỗ trên gối."
          : "Hai cái đuôi đan thành một dấu hỏi."),
    )
  }
  return true
}
export const furnitureNames = {
  basket: "Giỏ mây",
  plant: "Chậu cây",
  ball: "Bóng len",
  pillow: "Gối ôm",
  rope: "Trụ cào",
}
export function arrange(c: Cat, item: Piece, x: number, y: number) {
  if (
    !canExplore(c) ||
    !Number.isInteger(x) ||
    !Number.isInteger(y) ||
    !freeSpot(c.house?.furnishing?.pieces ?? {}, item, x, y)
  )
    return false
  const h = getHouse(c),
    f = (h.furnishing ??= { pieces: {}, wall: 0 })
  if (!f.pieces[item]) imprint(c, "curious")
  f.pieces[item] = [x, y]
  f.sniff = item
  return true
}

const route = (c: Cat) =>
  ending(c.house ?? {}) === "Trạm thư dưới mái lều"
    ? 0
    : ending(c.house ?? {}) === "Rạp bóng tí hon"
      ? 1
      : 2
export const keyPaths = [
  {
    title: "Lá thư không địa chỉ",
    clue: "Trong túi thư của Mực có chiếc chìa khóa bọc trong phong bì. Mặt sau vẽ một chiếc thuyền.",
    place: "Bến thư",
    item: "boat",
    note: "Chiếc thuyền cập bến với một vệt chân ướt.",
  },
  {
    title: "Chiếc bóng thứ ba",
    clue: "Màn vải đã hạ nhưng bóng đôi tai thứ ba vẫn còn đó. Chìa khóa lăn ra từ ống chiếu.",
    place: "Rạp bóng",
    item: "moon",
    note: "Ánh trăng rọi lên màn, để lộ lối nhỏ sau sân khấu.",
  },
  {
    title: "Một ô đèn chớp tắt",
    clue: "Mực nhặt được chìa khóa dưới ô cửa sáng cuối cùng. Có tiếng cào khe khẽ phía sau.",
    place: "Gác đèn",
    item: "light",
    note: "Nhịp chớp sáng dẫn hai bé lên chiếc cầu thang nhỏ.",
  },
] as const

export function keyStory(c: Cat) {
  const h = c.house ?? {},
    k = h.key,
    a = k?.choices ?? [],
    i = a.length,
    p = keyPaths[route(c)]
  const day = (k?.days.at(-1) ?? 0) + 1
  const titles = [
    p.title,
    p.place + " lúc nửa đêm",
    c.neighbors?.length ? "Mây bên cửa sổ" : "Tên bạn là Mây",
    "Chìa khóa trao ai?",
    a[3] ? "Lời hẹn dưới hiên" : "Thêm một chỗ bên cửa",
  ]
  const lines = [
    p.clue,
    (a[0] ? "Bé chạy trước, Mực lon ton theo sau. " : "Mực giơ bản đồ. ") +
      p.note +
      " Một cánh cửa nhỏ chặn lối.",
    (a[1] ? "Chờ một lúc, cánh cửa tự mở. " : "Cộc cộc! Một chiếc mũi ló ra. ") +
      (c.neighbors?.length
        ? "Nhận ra bạn bên cửa sổ, bé dụi má vào Mây. Chiếc gối Mây mang theo bị bục chỉ."
        : "Mây đang ôm một chiếc gối rách. Bạn ấy đến tìm chỗ chơi."),
    (a[2] ? "Mây quấn chiếc khăn hôm qua. " : "Mây lăn quả bóng trả lại. ") +
      "Hóa ra chìa khóa này mở được cả hai phía cửa.",
    a[3]
      ? "Mây buộc chìa khóa lên cành. Cứ nghe leng keng là hai bé biết bạn tới."
      : "Từ nay " +
        p.place.toLowerCase() +
        " có một chiếc gối dành riêng cho Mây. Ba vệt chân chạy sát bên nhau.",
  ]
  const steps = [
    beat("Thử chìa", "Tra chìa vào chiếc hộp của Mực.", "key", "box"),
    beat("Lần theo dấu", "Đưa vật dẫn đường tới dấu chân.", p.item, "foot"),
    beat("Vá gối", "Kéo cuộn chỉ tới chiếc gối.", "roll", "pillow", true),
    beat("Tra chìa", "Đưa chìa khóa về cửa lều.", "key", "tent"),
  ]
  return { i, day, title: titles[i], line: lines[i], step: steps[i], choices: keyChoices[i], path: p }
}
export function unlock(g: Game, i: number, choice?: number) {
  const c = g.cat
  if (!c || !canExplore(c) || !ending(c.house ?? {})) return false
  const s = keyStory(c)
  if (s.i !== i || i >= 4 || age(g) < s.day) return false
  const h = getHouse(c),
    k = (h.key ??= { days: [], choices: [] })
  if (!k.found) {
    if (choice !== undefined) return false
    k.found = true
    return true
  }
  if (choice !== 0 && choice !== 1) return false
  k.days.push(age(g))
  k.choices.push(choice)
  delete k.found
  log(g, s.title + " • " + s.choices[choice])
  if (i === 3) log(g, keyStory(c).title + " • " + keyStory(c).line)
  return true
}

export const ranks = ["Học việc", "Thợ quen", "Chủ tiệm", "Nghệ nhân"]
export const rank = (n: number) => (n >= 10 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0)
export const stock = [
  "fish",
  "chicken",
  "flower",
  "ribbon",
  "ball",
  "bell",
] as const satisfies readonly Item[]
export const labels = ["Cá ngừ", "Gà", "Hoa", "Nơ", "Len", "Chuông"]
const customers = [
  ["Bơ", "Hôm nay là ngày đầu Bơ được đón về. Gói cho bạn ấy phần ăn mang theo nhé.", "white"],
  ["Khoai", "Khoai sắp lên sân khấu. Bạn ấy muốn chọn quà cho bạn diễn.", "grey"],
  ["Sữa", "Ô cửa của Sữa còn thiếu một món để chơi mỗi khi có gió.", "siamese"],
  [
    neighbors[0].name,
    "Có tiếng cào nhẹ bên cửa. Mây muốn kịp mang quà tới buổi hẹn tối nay!",
    neighbors[0].coat,
  ],
] as const
export function order(g: Game) {
  const n = g.career?.served ?? 0,
    k = g.career?.shifts ?? 0
  const vip = n % 3 === 2
  const id = vip ? 3 : (n - Math.floor(n / 3)) % 3
  const guest = customers[id]
  const visits = g.career?.clients?.[id] ?? 0
  const mix = (g.day + n * 2) % 8
  const picks = [mix & 1, 2 + ((mix >> 1) & 1), 4 + (mix >> 2)]
  const step = g.career?.order?.day === g.day ? g.career.order.step : 0
  return {
    step,
    guest,
    id,
    visits,
    vip,
    picks,

    pay: 45 + (g.career?.level ?? 0) * 5 + (visits ? 5 : 0) + (rank(k) === 3 ? 10 : 0) + (vip ? 15 : 0),
  }
}
export function assist(g: Game, step: number) {
  const j = g.career
  if (!j || j.level !== 2 || j.assistant === g.day || !serve(g, step, order(g).picks[step])) return false
  j.assistant = g.day
  return true
}
export function improve(g: Game, level: number) {
  const j = g.career
  if (
    !g.cat ||
    !canExplore(g.cat) ||
    !j?.opened ||
    (j.level ?? 0) !== level ||
    level >= 2 ||
    j.served < [1, 3][level]
  )
    return false
  j.level = level + 1
  log(
    g,
    level === 0
      ? "Tiệm nhỏ • Tự đóng kệ mới. Mỗi đơn thêm 5 xu."
      : "Tiệm nhỏ • Bé có chỗ ngồi phụ gói quà. Mỗi đơn thêm 5 xu.",
  )
  return true
}
export function serve(g: Game, step: number, index: number) {
  const j = g.career,
    c = g.cat
  if (!c || !canExplore(c) || !j?.opened || j.shifts < 3 || g.shift || g.stall || g.shifts >= g.limit)
    return false
  const o = order(g)
  if (o.step !== step || step >= 3 || o.picks[step] !== index) return false
  j.order = { day: g.day, step: step + 1 }
  if (step === 2) {
    payShift(g, o.pay)
    j.served++
    const clients = (j.clients ??= [0, 0, 0, 0])
    clients[o.id]++
    log(g, "Tiệm nhỏ • " + o.guest[0] + " nhận quà. +" + o.pay + " xu.")
  }
  return true
}
