import {
  afterExercise,
  age,
  canExplore,
  isTired,
  level,
  catPose,
  log,
  remember,
  serving,
  type Cat,
  type Game,
  type Trait,
} from "./game.ts"
import { clumps, needsTray, pendingFloor } from "./careFace.ts"
export { canExplore }
import { learn, type Nature } from "./houseState.ts"
export function nature(c: Cat): Nature {
  const base = { close: "cuddle", timid: "picky", playful: "curious", foodie: "food" } as const
  let n: Nature = base[personality(c)]
  const scores: Partial<Record<Nature, number>> = {}
  for (const t of c.house?.temperament ?? []) {
    scores[t] = (scores[t] ?? 0) + 1
    if (scores[t]! >= (scores[n] ?? 0)) n = t
  }
  return n
}

export const personalities = {
  close: ["Quấn người", "Bé thích được chải lông rồi cuộn tròn bên bạn."],
  playful: ["Tinh nghịch", "Bé thích lục ngăn kéo và tha bóng đến rủ bạn chơi."],
  timid: ["Nhút nhát", "Bé thích nhìn ra cửa sổ từ một góc kín. Hãy để bé tự lại gần."],
  foodie: ["Ham ăn", "Nghe túi giấy sột soạt là bé vểnh tai chạy về phía tô."],
} as const

// Recent habits can overtake the first impression. Break ties with the most recent habit.
export function personality(c: Cat): Trait {
  const initial: Trait[] = ["close", "timid", "playful"]
  const votes = [initial[c.origin], ...(c.habits ?? [])].slice(-12)
  const counts = { close: 0, playful: 0, timid: 0, foodie: 0 }
  let winner = votes[0]
  for (const vote of votes) {
    counts[vote]++
    if (counts[vote] >= counts[winner]) winner = vote
  }
  return winner
}

export type Light = "day" | "sunset" | "night"
export function sky(day: number, hour: number) {
  const light: Light = hour < 6 || hour >= 19 ? "night" : hour >= 17 ? "sunset" : "day"
  // A fictional weekly forecast, shared by the window, the cat and the mini-game.
  const storm = day % 7 === 6
  return { light, storm, rain: storm || day % 7 === 3 }
}
export type Sky = ReturnType<typeof sky>

export const places = {
  window: "Cửa sổ",
  drawer: "Tủ gỗ",
  plant: "Chậu cây",
  basket: "Giỏ ngủ",
  toy: "Bóng len",
  scratch: "Cây cào",
} as const
export type Place = keyof typeof places
export const spots = Object.keys(places) as Place[]

type Entry = { title: string; hint: string; action: string; ending: string; trait: Trait }
export const moments = {
  butterfly: {
    title: "Cánh bướm đầu mùa",
    hint: "Nhìn ra cửa sổ ngày lẻ, trời khô.",
    action: "Chạm theo cánh bướm để bé dõi mắt theo.",
    ending: "Bướm đậu ngay trước mũi. Hai bên kính, hai cái đầu cùng nghiêng.",
    trait: "playful",
  },
  bird: {
    title: "Bạn nhỏ líu lo",
    hint: "Ghé cửa sổ ngày chẵn, trời khô.",
    action: "Chạm vào chú chim mỗi lần chú đổi chỗ.",
    ending: "Ngoài kia líu lo, trong này meo meo. Hai bạn đã có mật hiệu riêng.",
    trait: "timid",
  },
  rain: {
    title: "Mưa bên hiên",
    hint: "Cùng bé đếm giọt mưa trên kính.",
    action: "Chạm những giọt mưa lớn đang đọng trên ô cửa.",
    ending: "Lần này bé được ngắm mưa từ phía khô ráo của khung cửa.",
    trait: "close",
  },
  visitor: {
    title: "Hàng xóm ghé chơi",
    hint: "Một vị khách ghé cửa sổ mỗi ngày thứ 7.",
    action: "Chạm dấu chân trên kính để chào bé mèo hàng xóm.",
    ending: "Hai bàn chân nhỏ áp lên cùng một ô kính. Hẹn tuần sau nhé!",
    trait: "timid",
  },
  sock: {
    title: "Tang vật sọc đỏ",
    hint: "Soi kỹ từng ngăn tủ gỗ.",
    action: "Tìm đầu tất sọc thò ra khỏi các ngăn kéo.",
    ending: "Tìm thấy một chiếc tất và một thủ phạm đang giả vờ ngủ.",
    trait: "playful",
  },
  snack: {
    title: "Thám tử mùi cá",
    hint: "Sau ngày đầu, nghe tiếng sột soạt trong tủ vào ngày chẵn.",
    action: "Tìm hình cá trên túi hạt trong các ngăn kéo.",
    ending: "Bé nhất quyết canh chừng túi hạt cho tới bữa sau.",
    trait: "foodie",
  },
  leaf: {
    title: "Bốn chân lấm lem",
    hint: "Xem có gì trên sàn cạnh chậu cây.",
    action: "Lau từng dấu chân đất trên sàn. Bé vừa chạy qua đây!",
    ending: "Sàn sạch rồi. Dưới má bé vẫn còn dính một chiếc lá.",
    trait: "timid",
  },
  dream: {
    title: "Ngủ quên trên tay",
    hint: "Gom sao trong giấc mơ ở giỏ ngủ.",
    action: "Nhặt sao cho giấc mơ của bé. Khẽ thôi nhé!",
    ending: "Bạn định rút tay ra. Một bàn chân mềm níu lại thêm năm phút.",
    trait: "close",
  },
  ball: {
    title: "Chuyền bóng",
    hint: "Lăn quả bóng len trên thảm.",
    action: "Chạm vào bóng để lăn qua lại cùng bé.",
    ending: "Bé tha bóng về đặt vào tay bạn. Lại một ván nữa nhé?",
    trait: "playful",
  },
  scratch: {
    title: "Dấu móng đầu tiên",
    hint: "Đặt cây cào từ cửa hàng rồi tập mài móng với bé.",
    action: "Vuốt dọc cây cào hoặc chạm theo dấu chân.",
    ending: "Bé vươn vai, mài móng thật kêu rồi quay lại nhìn bạn đầy tự hào.",
    trait: "playful",
  },
} as const satisfies Record<string, Entry>

export const woolEnding = "Bé đặt bóng dưới cằm. Hai đứa giống nhau đến nỗi mình suýt gãi nhầm quả bóng!"
export type Moment = keyof typeof moments
export type WallPhoto = Moment | Trait
export function isPair(id?: WallPhoto): id is Trait {
  return !!id && Object.hasOwn(personalities, id)
}
export const photos = Object.keys(moments) as Moment[]
export type Visit = { place: Place; moment: Moment; step: number }
export type RoomMemories = {
  shade?: { open: number; rain: boolean }
  firstMorning?: number
  woolPhoto?: number
  explored: Place[]
  photos: Partial<Record<Moment, number>>
  frame?: WallPhoto
  visit?: Visit
}

export function slideCurtain(g: Game, open: number, rain: boolean) {
  const c = g.cat
  const room = c?.room
  if (
    !c ||
    !canExplore(c) ||
    room?.visit?.place !== "window" ||
    !Number.isInteger(open) ||
    open < 0 ||
    open > 100
  )
    return
  room.shade = { open, rain }
  if (open !== 100 || room.firstMorning) return
  room.firstMorning = age(g)
  log(
    g,
    rain
      ? "Giọt mưa trượt xuống ô cửa. " + c.name + " đặt chân lên kính, chờ giọt tiếp theo."
      : "Mình mở rèm. " + c.name + " vồ trượt vệt nắng hai lần rồi nằm đè lên nó. Lần này bắt được rồi!",
  )
}

export function momentAt(place: Place, day: number): Moment {
  switch (place) {
    case "window":
      if (sky(day, 12).rain) return "rain"
      if (day % 7 === 0) return "visitor"
      return day % 2 ? "butterfly" : "bird"
    case "drawer":
      return day % 2 ? "sock" : "snack"
    case "plant":
      return "leaf"
    case "basket":
      return "dream"
    case "toy":
      return "ball"
    case "scratch":
      return "scratch"
  }
}

export function invitation(c: Cat, day: number) {
  const available = spots.filter(
    (place) => (place !== "scratch" || c.items.post > 0) && !c.room?.explored.includes(place),
  )
  const fresh = available.filter((place) => !c.room?.photos[momentAt(place, day)])
  const candidates = fresh.length ? fresh : available
  const trait = personality(c)
  return candidates.find((place) => moments[momentAt(place, day)].trait === trait) ?? candidates[0]
}

export const steps = 3
export function visitRoom(g: Game, place: Place) {
  const c = g.cat
  if (!c || !canExplore(c) || (place === "scratch" && !c.items.post)) return
  const room = (c.room ??= { explored: [], photos: {} })
  if (room.visit?.place === place && room.visit.step < steps) return
  room.visit = { place, moment: momentAt(place, age(g)), step: 0 }
}

export function followClue(g: Game) {
  const c = g.cat
  const room = c?.room
  const visit = room?.visit
  if (!c || !canExplore(c) || !room || !visit || visit.step >= steps) return
  if (++visit.step !== steps) return
  const { place, moment } = visit
  if (moment === "ball") learn(c, "ball")
  if (moment === "ball" || moment === "scratch") afterExercise(c)
  if (!room.explored.includes(place)) {
    room.explored.push(place)
    remember(c, moments[moment].trait)
  }
  const matching = moment === "ball" && c.wool === "coat" && !room.woolPhoto
  if (!room.photos[moment]) {
    room.photos[moment] = age(g)
    room.frame ??= moment
    if (!matching) log(g, "Ảnh mới • " + moments[moment].title + ". " + moments[moment].ending)
  }
  // Keep the original discovery date even if the first matching pass came later.
  if (matching) {
    room.woolPhoto = age(g)
    log(g, "Ảnh mới • Bóng len đôi. " + woolEnding)
  }
}

export function hangPhoto(c: Cat, photo: WallPhoto) {
  if (isPair(photo) ? !c.pairPhotos?.[photo] : !c.room?.photos[photo]) return
  const room = (c.room ??= { explored: [], photos: {} })
  room.frame = photo
}

export type Trip =
  | Place
  | "sunbath"
  | "nuzzle"
  | "hide"
  | "bowl"
  | "tray"
  | "nudge"
  | "nest"
  | "stroll"
  | "dash"
  | "welcome"
  | "paw"
  | "wand"
  | "knock"
  | "show"
  | "rug"
  | "wash"
  | "yawn"
  | "stretch"
  | "doze"
  | "drink"
  | "sniff"
  | "ambush"
  | "perch"
  | "bench"
  | "sprawl"
  | "fetch"
  | "huddle"
  | "sneeze"

// The invitation is only a hint. A toy rolling by itself never counts as play.
export function leadTo(g: Game, storm: boolean) {
  const c = g.cat
  if (!c || !canExplore(c) || c.rest === "ready" || catPose(g) === "shy") return
  const { food, water } = serving(c)
  if (!food || !water) return "bowl"
  if (isTired(g)) return
  if (needsTray(c, clumps(c), water)) return "tray"
  if (!storm && !c.tasks.includes("play") && c.house?.playedOn !== age(g)) return "nudge"
}

// Leave the first walk and the usual visits in between these moments intact.
// The rain, meal and tray can change while the player is away.
export function idleVisit(g: Game, weather: Sky, turn: number) {
  const slot = turn % 12
  if (slot !== 1 && slot !== 4 && slot !== 8) return
  const c = g.cat
  if (!c || !canExplore(c) || weather.storm || isTired(g) || pendingFloor(c) || c.house?.mess) return
  const { food, water } = serving(c)
  if (!food || !water || needsTray(c, clumps(c), water)) return
  const sunny = !weather.rain && weather.light !== "night"
  const familiar = level(c) >= 2
  const trait = personality(c)
  if (slot === (trait === "playful" ? 1 : 4)) return "seek"
  // A close cat comes to you first. Save the other visit for later in the cycle.
  if (slot === 8) {
    if (sunny && familiar) return trait === "close" ? "sunbath" : "nuzzle"
    return
  }
  if (familiar && (trait === "close" || !sunny)) return "nuzzle"
  if (sunny) return "sunbath"
}

const requests = {
  close: ["paw", "wand", "knock"],
  playful: ["wand", "knock", "paw"],
  timid: ["paw", "knock", "wand"],
  foodie: ["knock", "paw", "wand"],
} as const
export function nextTrip(c: Cat, weather: Sky, turn: number): Trip {
  if (!c.tasks.includes("food")) return "paw"
  if (turn % 4 === 0 && !weather.storm) {
    const m = c.house?.memories
    if ((m?.ball ?? 0) >= 3 && (m?.ball ?? 0) > (m?.stroke ?? 0)) return "toy"
    if ((m?.stroke ?? 0) >= 3) return "paw"
    if ((m?.treat ?? 0) >= 3) return "bowl"
  }
  if (turn % 2 === 0) return outing(c, weather, turn / 2)
  const cycle = requests[personality(c)]
  return cycle[Math.floor(turn / 2) % cycle.length]
}
export function outing(c: Cat, weather: Sky, turn: number): Trip {
  if (weather.storm && turn % 3 === 0) return "hide"
  if (weather.light === "night" && turn % 4 === 1) return "dash"
  if (c.items.post && turn % 4 === 2) return "scratch"
  const routes: Record<Trait, Trip[]> = {
    close: ["basket", "toy", "window", "hide", "plant"],
    playful: ["toy", "drawer", "window", "dash", "plant"],
    timid: ["hide", "window", "basket", "plant", "drawer"],
    foodie: ["bowl", "drawer", "bowl", "basket", "window"],
  }
  const route = routes[personality(c)]
  return route[turn % route.length]
}
