import { age, canExplore, log, care, type Game, type Cat } from "./game.ts"
import { beat, getHouse, bellChoices as choices } from "./house.ts"
import { growth, imprint } from "./houseState.ts"
import { neighbors } from "./neighbors.ts"

export const ages = ["Mèo con", "Trưởng thành", "Lớn tuổi"]
export const tasks = [
  beat("Lên cân", "Kéo cân đến cạnh bé. So lại số cân với lần trước nhé.", "scale", "cat"),
  beat("Gỡ lông", "Những búi lông nhỏ còn dính trên thảm.", "comb", "cat"),
  beat("Chăm móng", "Bé mắc móng vào sợi len rồi. Đưa kềm đến gần bàn chân.", "clippers", "cat"),
  beat("Lau vành tai", "Bé nghiêng đầu chờ bạn lau vành tai bằng miếng bông.", "cotton", "cat"),
]
export function grams(g: Game) {
  const day = age(g),
    c = g.cat!
  // A fictional growth curve for the in-game scale.
  return (
    980 +
    c.origin * 120 +
    Math.min(day, 30) * 84 +
    Math.min(60, Math.max(0, day - 30)) * 10 +
    Math.min(50, c.stamps) * 5 -
    c.missed * 75
  )
}
export function signs(g: Game) {
  const c = g.cat!,
    d = age(g)
  if (c.missed || c.recovering) return "Bé có vẻ mệt. Ghé Phòng khám xem bé thế nào nhé."
  const prior = c.house?.scales?.find((s) => s.day < d)
  if (prior && prior.grams - grams(g) > 100) return "Bé nhẹ hơn lần trước. Ghé phòng khám nhé."
  const done = c.house?.groomed ?? 0
  if (!(done & 2) && d % 7 < 3) return "Đến mùa thay lông, trên thảm có vài búi mềm."
  if (!(done & 4) && d % 4 === 3) return "Bé cứ mắc móng vào khăn."
  if (!(done & 8) && d % 3 === 2) return "Bé lắc tai, một sợi bông vừa rơi ra."
  return [
    "Bé chạy một vòng quanh cân.",
    "Bộ ria khẽ rung khi nghe bạn gọi.",
    "Bé bước chậm hơn, thích nằm cạnh bạn.",
  ][growth(d)]
}
export function groom(g: Game, i: number) {
  const c = g.cat
  if (!c || !canExplore(c) || !Number.isInteger(i) || !tasks[i]) return false
  const h = getHouse(c)
  if ((h.groomed ?? 0) & (1 << i)) return false
  h.groomed = (h.groomed ?? 0) | (1 << i)
  if (!i) h.scales = [{ day: age(g), grams: grams(g) }, ...(h.scales ?? [])].slice(0, 7)
  if (i === 1) care(g, "brush")
  if (h.groomed === 15) {
    imprint(c, "cuddle")
    log(g, "Chăm chút • Bé giơ bàn chân gọn ghẽ lên chạm má bạn.")
  }
  return true
}

export const streets = [
  {
    name: "Hẻm mái ngói",
    friend: "Đốm",
    coat: "tuxedo",
    view: "alley",
    reward: "Chuông gió",
    line: "Đốm giữ thư cho cả hẻm. Hôm nay gió làm tung giỏ thư!",
    tasks: [
      beat("Gom thư", "Một lá thư bay ra khỏi giỏ. Nhặt lại giúp Đốm nhé.", "map", "basket"),
      beat("Trao thư", "Đốm đứng chờ trên bậc cửa.", "basket", "friend"),
      beat("Tìm chủ", "Chiếc tất lạc có hình chân nhỏ. Đặt nó cạnh dấu chân.", "sock", "foot"),
      beat("Gửi trả", "Chủ nhân đã nhớ ra chiếc tất!", "sock", "friend"),
    ],
  },
  {
    name: "Công viên",
    friend: "Mận",
    coat: "persian",
    view: "park",
    reward: "Cánh hoa",
    line: "Mận đang ngước nhìn con diều trên cành cây thấp.",
    tasks: [
      beat("Gỡ diều", "Cùng Mận gỡ sợi dây vướng trên cành.", "roll", "kite", true),
      beat("Thả diều", "Trao diều cho Mận. Gió lên rồi!", "kite", "friend"),
      beat("Ươm cây", "Có hạt mầm nhỏ bên đường.", "seeds", "plant"),
      beat("Tưới cây", "Mận đang giữ chậu. Bé giúp tưới nhé.", "jug", "plant"),
    ],
  },
  {
    name: "Tiệm cá",
    friend: "Muối",
    coat: "siamese",
    view: "fishery",
    reward: "Cá gỗ",
    line: "Muối đang tập trông quầy. Một chiếc giỏ còn trống.",
    tasks: [
      beat("Xếp cá", "Đặt con cá vào giỏ đan.", "fish", "basket"),
      beat("Giao giỏ", "Mang giỏ sang quầy cho Muối.", "basket", "friend"),
      beat("Buộc nơ", "Cuối buổi còn một món quà.", "ribbon", "parcel"),
      beat("Giao quà", "Trao quà cho Muối giữ hộ.", "parcel", "friend"),
    ],
  },
] as const
export function outing(g: Game, i: number) {
  const place = streets[i]
  const stop = g.cat?.house?.stops?.[i] ?? { visits: 0, last: 0, step: 0 }
  const done = stop.last === age(g)
  return { place, stop, done, move: done ? undefined : place.tasks[(stop.visits % 2) * 2 + stop.step] }
}
export function helpNeighbor(g: Game, i: number, step: number) {
  const c = g.cat
  if (!c || !canExplore(c) || !Number.isInteger(i) || !streets[i] || i !== (c.house?.district ?? 0))
    return false
  const { done, stop, place } = outing(g, i)
  if (done || stop.step !== step) return false
  const h = getHouse(c)
  const stops = (h.stops ??= streets.map(() => ({ visits: 0, last: 0, step: 0 })))
  if (!step) stops[i].step = 1
  else {
    const n = stop.visits + 1
    stops[i] = { step: 0, last: age(g), visits: n }
    imprint(c, "curious")
    log(
      g,
      place.name +
        " • " +
        place.friend +
        (n === 1
          ? " tặng bé " + place.reward.toLowerCase() + "."
          : " nhận ra tiếng chân của " + c.name + " từ xa."),
    )
  }
  return true
}

export function moments(g: Game) {
  const day = age(g)
  const dates = [1, 7]
  for (let d = 15; d <= day; d += 15) dates.push(d)
  return dates.filter((d) => d <= day).reverse()
}
export function occasion(d: number) {
  if (d === 1)
    return {
      title: "Ngày về nhà",
      line: "Bạn giữ chiếc nơ trên hộp giấy hôm đầu gặp bé.",
      item: "ribbon",
      gift: "Chiếc nơ đầu tiên",
    } as const
  if (d === 7)
    return {
      title: "Tuần đầu bên nhau",
      line: "Bảy ngày, vừa đủ để bé tin bạn sẽ quay về.",
      item: "flower",
      gift: "Cúc vàng",
    } as const
  if (d % 30 === 0)
    return {
      title: "Sinh nhật " + d / 30 + " tuổi",
      line: "Mực mang tới chiếc bánh hình chân mèo. Cùng ước một điều!",
      item: "cake",
      gift: "Huy hiệu chân mèo",
    } as const
  return {
    title: ["Hội thả diều", "Đêm đèn giấy", "Hội lá bay", "Hội sao mùa đông"][Math.floor(d / 30) % 4],
    line: "Cả khu phố đã treo dây cờ từ sáng.",
    item: (["kite", "light", "leaf", "star"] as const)[Math.floor(d / 30) % 4],
    gift: "Quà hội phố",
  } as const
}
export function celebrate(g: Game, d: number) {
  const c = g.cat
  if (!c || !canExplore(c) || !moments(g).includes(d) || c.house?.parties?.some((v) => v.day === d))
    return false
  const h = getHouse(c)
  ;(h.parties ??= []).push({ day: d, look: h.look })
  const m = occasion(d)
  log(g, m.title + " • " + c.name + " nhận " + m.gift.toLowerCase() + ".")
  return true
}

export { choices }
export function chimes(c: Cat) {
  const h = c.house,
    k = h?.chime,
    a = k?.choices ?? [],
    i = a.length
  const outside = h?.key?.choices[3] === 1
  const chapters = [
    [
      outside ? "Cành cây trống" : "Một chỗ bỏ trống",
      outside
        ? "Chiếc chìa Mây buộc trên cành vẫn còn, nhưng chiếc chuông đã biến mất."
        : "Gối của Mây vẫn ấm. Bên cửa chỉ còn sợi dây chuông đứt.",
      beat("Nối sợi dây", "Kéo đoạn dây tới chiếc nơ.", "roll", "ribbon", true),
    ],
    [
      "Thư dưới mái ngói",
      (a[0] ? "Mây dẫn hai bé qua con hẻm. " : "Tiếng leng keng đưa cả hai tới chỗ Đốm. ") +
        (h?.stops?.[0]?.visits
          ? "Đốm đặt thư vào chiếc giỏ quen."
          : "Đốm chìa một lá thư có hình chiếc lá."),
      beat("Mở thư", "Ghép chiếc lá với lá thư.", "leaf", "map"),
    ],
    [
      "Âm thanh trong gió",
      (a[1] ? "Bức thư vẽ hàng cây. " : "Đốm chỉ đuôi diều trên đồi. ") +
        "Mận đang đỡ một chiếc chuông bị nứt.",
      beat("Buộc chuông", "Buộc nơ vào chuông.", "ribbon", "bell"),
    ],
    [
      "Điều Muối giấu",
      (a[2] ? "Dưới gốc cây, " : "Trên đỉnh đồi, ") +
        "Muối thú thật đã mượn chuông để gọi những bé đi lạc. Cả nhóm ghé tiệm cá sửa lại.",
      beat("Sửa chuông", "Lắp hạt gỗ vào lòng chuông.", "ball", "bell", true),
    ],
    [
      "Lời hẹn lúc lên đèn",
      (a[3] ? "Muối mang chuông tới tận cửa. " : "Gió ở hiên rung lên nhịp đầu tiên. ") +
        "Mây hỏi, nếu mai có một bạn lạ đến thì sao?",
      beat("Thắp đèn", "Kéo đèn vào mái lều.", "light", "tent"),
    ],
    [
      a[4] ? "Ca trực của Mây" : a[3] ? "Bến đợi ở tiệm cá" : "Mái hiên không khóa",
      a[4]
        ? "Mỗi tối Mây tới trước, đặt chuông xuống và chia đôi chiếc gối chờ bạn."
        : a[3]
          ? "Một vệt chân ướt chạy tới tiệm cá. Muối kéo chiếc giỏ khô lại gần bạn mới."
          : "Một đôi tai lạ ló vào. Bé dịch sang một bên, chừa đúng một chỗ trên thảm.",
      undefined,
    ],
  ] as const
  const [title, line, move] = chapters[i]
  return {
    i,
    title,
    line,
    move,
    day: (k?.days.at(-1) ?? 0) + 1,
    guest: i >= 1 && i <= 3 ? streets[i - 1] : { friend: neighbors[0].name, coat: neighbors[0].coat },
  }
}
export function chime(g: Game, i: number, choice?: number) {
  const c = g.cat
  if (!c || !canExplore(c) || c.house?.key?.choices.length !== 4) return false
  const s = chimes(c)
  if (s.i !== i || i >= choices.length || s.day > age(g)) return false
  const h = c.house
  if (!h.chime?.found) {
    if (choice !== undefined) return false
    ;(h.chime ??= { days: [], choices: [] }).found = true
  } else {
    if (choice !== 0 && choice !== 1) return false
    h.chime.days.push(age(g))
    h.chime.choices.push(choice)
    delete h.chime.found
    log(g, s.title + " • " + choices[i][choice])
    if (i === 4) log(g, chimes(c).title + " • " + chimes(c).line)
  }
  return true
}
