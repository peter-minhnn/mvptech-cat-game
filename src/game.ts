import type { RoomMemories } from "./room.ts"
import { changeDay, learn, type House } from "./houseState.ts"
import type { Boat } from "./boatState.ts"
import type { Lessons } from "./skills.ts"
import type { Decor } from "./decor.ts"
import type { Visit } from "./neighbors.ts"
import type { Postcard } from "./postcard.ts"
import { endDream, type Night } from "./dream.ts"
import type { Garden } from "./garden.ts"
import type { GuestBook } from "./guestBook.ts"
import type { Stall } from "./stallState.ts"
import type { Floor } from "./floor.ts"
import { clumps, concernFor, dirtyCoat, pendingFloor, serving } from "./careFace.ts"
import type { Encounter, Milestone } from "./trust.ts"
import type { Activity, Match } from "./play.ts"
import { coatOf, defaultCoat, type Coat } from "./coats.ts"

export const origins = [
  {
    title: "Nhặt ngoài đường",
    name: "Bắp",
    desc: "Gầy, lông bết và tai có ve. Bé cần một nơi khô ấm.",
    costs: [
      ["Khám", 80],
      ["Trị nấm", 150],
      ["Trị giun và đường ruột", 120],
      ["Trị ve và bọ chét", 100],
      ["Vaccine", 150],
    ],
  },
  {
    title: "Nhận nuôi ở trạm",
    name: "Mướp",
    desc: "Sạch sẽ nhưng còn nhát. Bé cần thêm thời gian để tin bạn.",
    costs: [
      ["Nhận nuôi và vaccine", 200],
      ["Khám", 80],
      ["Trị nấm", 150],
      ["Chữa răng nướu", 170],
    ],
  },
  {
    title: "Mua mèo con",
    name: "Bông",
    desc: "Khỏe mạnh, lông mượt và rất quậy. Ghé thăm mỗi ngày trong lúc chờ đón bé.",
    costs: [
      ["Đặt mua mèo con", 450],
      ["Vaccine", 150],
    ],
  },
] as const

export const levels = [
  [0, "Người lạ", "Bé còn nhút nhát. Cứ ngồi gần, để bé tự làm quen."],
  [3, "Người cho ăn", "Bé ngồi cách một mét, dõi theo từng bước chân bạn."],
  [10, "Người quen", "Bé cọ vào chân bạn rồi cuộn mình ở cuối giường."],
  [30, "Người nhà", "Bé ra cửa đón bạn rồi nằm dài trên bàn phím."],
  [100, "Mãi mãi", "Đi đâu bé cũng theo. Đêm đến, bé ngủ trên ngực bạn."],
] as const
export const rewards = ["20 xu", "1 pate", "30 xu", "Đồ chơi nhỏ", "40 xu", "2 pate", "Quà bé tha về"]
export const treasures = ["Nút áo", "Chiếc lá", "Sợi thun", "Chiếc tất lạc"]
export const candidates = [
  ["Chị Linh", "Có kinh nghiệm nuôi mèo và đã rào ban công. Chị thường trực đêm.", 75],
  ["Anh Duy", "Có bác sĩ quen, quỹ khám bệnh và người chăm khi đi vắng.", 90],
  ["Cô Lan", "Cả nhà đồng ý đón bé. Nhà đã có lưới cửa, chỗ chơi và quỹ dự phòng.", 100],
] as const
export type Task = "food" | "water" | "litter" | "brush" | "play" | "health" | "treat"
export type Item = "pate" | "ball" | "wand" | "post"
export type Trait = "close" | "playful" | "timid" | "foodie"
export type Bedding = "blanket" | "pillow"
export type Flavor = "tuna" | "chicken"
type Entry = { day: number; text: string; dream?: true; path?: 0 | 1; rest?: Bedding; recovery?: true }
export type Cat = {
  house?: House
  name: string
  origin: number
  coat?: Coat
  arrival: number
  signed: boolean
  lastVisit: number
  tasks: Task[]
  // The first bowls belong to the care checklist. Later servings never undo it.
  refill?: { round: 2 | 3; food: boolean; water: boolean; flavor?: Flavor }
  taste?: { first: Flavor; favorite: Flavor; found?: number }
  lunch?: { flavor: Flavor; slide: number; day?: number }
  boat?: Boat
  nextMealAt?: number
  caredAt?: Partial<Record<"litter" | "health" | "play", number>>
  // Set only on the day the cat returns from a sick visit.
  recovering?: boolean
  bond: number
  stamps: number
  firsts?: Partial<Record<Milestone, number>>
  favoriteCheek?: "left" | "right"
  encounter?: Encounter
  lives: number
  deadline: number
  greeted: number
  sitterFrom: number
  missed: number
  floor?: Floor
  firstCleanup?: boolean
  // Partial windings survive overnight. A finished ball can use either colour.
  wool?: 1 | 2 | "coat" | "purple"
  rest?: "ready" | Bedding
  nap?: Bedding
  vetDue: number
  checkup: number
  sitterUntil: number
  asleep: boolean
  paid: number
  litter: number
  unfed: number
  log: Entry[]
  interviews: number[]
  eventDone: number
  choices?: Record<number, 0 | 1>
  scooped?: number[]
  habits?: Trait[]
  lessons?: Lessons
  pairGame?: { trait: Trait; step: number }
  pairPhotos?: Partial<Record<Trait, number>>
  neighbors?: Visit[]
  postcard?: Postcard
  dream?: Night
  garden?: Garden
  regulars?: GuestBook
  mailPhoto?: Trait | null
  room?: RoomMemories
  pawPlay?: { five?: number; flutter?: number }
  railway?: import("./railway.ts").Railway
  match?: Match
  records?: Partial<Record<Activity, number>>
  gifts: string[]
  items: Record<Item, number>
  reports: Report[]
}
export type Report = { days: number; litter: number; paid: number; unfed: number }
export type Memory = { cat: Cat; reason: "shelter" | "home" | "farewell"; left: number; owner?: string }
export type Shift = {
  job: number
  guest?: number
  served?: boolean
  streak?: number
  best?: number
  remaining: number
  score: number
  round: number
  seed: number
  started: boolean
}
export type Game = {
  career?: {
    shifts: number
    served: number
    opened?: boolean
    display?: number
    level?: number
    assistant?: number
    clients?: number[]
    order?: { day: number; step: number }
  }
  day: number
  date: number
  coins: number
  shifts: number
  limit: number
  mute: boolean
  kids: boolean
  quick: boolean
  motion: boolean
  decor?: Decor
  cat: Cat | null
  album: Memory[]
  albumPage?: { left: number; week?: number }
  next: number
  draft?: { origin: number; name: string; coat?: Coat; named?: boolean }
  shift?: Shift
  stall?: Stall
}
export function today(now = new Date()) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
}
export const newGame = (): Game => ({
  day: 1,
  date: today(),
  coins: 600,
  shifts: 0,
  limit: 3,
  mute: false,
  kids: false,
  quick: false,
  motion: true,
  cat: null,
  album: [],
  next: 1,
})
export const age = (g: Game) => (g.cat ? g.day - g.cat.arrival + 1 : 0)
export function canExplore(c: Cat) {
  return c.signed && !c.asleep && !c.deadline && c.missed < 2
}
export function settle(g: Game, item: Bedding) {
  const c = g.cat
  if (!canRest(g) || !c || c.rest === "blanket" || c.rest === "pillow") return false
  if (c.rest === "ready") c.rest = item
  else if (!c.nap) c.nap = item
  else return false
  return true
}
export function canRest(g: Game) {
  const c = g.cat
  return !!c && canExplore(c) && !!(c.rest || c.nap || (age(g) > 1 && isTired(g)))
}
export function canMeet(g: Game) {
  return !!g.cat && canExplore(g.cat) && age(g) >= 7
}
export const level = (c: Cat) => levels.findLastIndex(([at]) => at <= c.bond)
export const homeScore = (c: Cat) => 60 + level(c) * 10
export const revivedCost = (c: Cat) => 500 + (8 - c.lives) * 250
export const log = (g: Game, text: string) => g.cat?.log.unshift({ day: Math.max(1, age(g)), text })

export function adopt(g: Game, origin: number, name: string) {
  const route = origins[origin],
    price = route.costs[0][1]
  if (g.cat || g.day < g.next || (origin !== 0 && g.coins < price)) return
  delete g.albumPage
  const pay = Math.min(g.coins, price)
  g.coins -= pay
  const coat = g.draft?.origin === origin ? coatOf(g.draft) : defaultCoat(origin)
  delete g.draft
  g.cat = {
    origin,
    coat,
    name: name.trim() || route.name,
    arrival: g.day + (origin === 2 ? 4 : 0),
    lastVisit: 0,
    signed: origin !== 2,
    tasks: [],
    bond: 0,
    stamps: 0,
    lives: 9,
    deadline: 0,
    missed: 0,
    vetDue: 600 - pay,
    checkup: 30,
    sitterUntil: 0,
    greeted: g.day,
    sitterFrom: 0,
    asleep: false,
    paid: origin === 0 ? pay : 0,
    litter: 0,
    unfed: 0,
    log: [],
    interviews: [],
    eventDone: 0,
    gifts: [],
    items: { pate: 0, ball: 0, wand: 0, post: 0 },
    reports: [],
  }
  log(
    g,
    origin === 2
      ? "Đặt chỗ cho bé. Hẹn ngày thứ 5 về nhà!"
      : "Đón " + g.cat.name + " về nhà và cùng ký giấy hứa.",
  )
}
export function leave(g: Game, reason: Memory["reason"], owner?: string) {
  if (!g.cat) return
  delete g.cat.floor
  delete g.cat.rest
  delete g.cat.nap
  delete g.cat.refill
  delete g.cat.nextMealAt
  delete g.cat.caredAt
  delete g.cat.recovering
  delete g.stall
  delete g.albumPage
  g.album.unshift({ cat: g.cat, reason, left: g.day, owner })
  g.cat = null
  g.next = g.day + 7
}
export function rehome(g: Game, choice: number) {
  const c = g.cat
  if (!c || c.deadline || !c.signed) return
  if (choice === -1) {
    if (g.coins < 600) return
    g.coins -= 600
    leave(g, "shelter")
  } else if (new Set(c.interviews).size === 3 && candidates[choice]?.[2] >= homeScore(c)) {
    leave(g, "home", candidates[choice][0])
  }
}
export function interview(g: Game) {
  const c = g.cat
  if (!c?.signed || c.deadline || c.interviews.length >= 3 || c.interviews.includes(g.day)) return
  log(g, "Gặp " + candidates[c.interviews.length][0] + " để tìm nhà cho bé.")
  c.interviews.push(g.day)
}
export function hire(g: Game, days: number) {
  const c = g.cat
  if (
    !c ||
    c.deadline ||
    !c.signed ||
    c.sitterUntil > g.day ||
    days < 1 ||
    days > 14 ||
    !Number.isInteger(days) ||
    g.coins < 40 * days
  )
    return
  g.coins -= 40 * days
  c.sitterFrom = g.day + 1
  c.sitterUntil = g.day + days
  log(g, "Đã nhờ người chăm bé trong " + days + " ngày tới.")
}
export function advance(g: Game, days: number) {
  if (days <= 0) return
  delete g.albumPage
  delete g.shift
  delete g.stall
  if (g.career) delete g.career.order
  const target = g.day + days
  while (g.day < target) {
    const c = g.cat
    if (!c || (c.deadline && c.deadline > target)) {
      g.day = target
      g.shifts = 0
      g.limit = 3
      break
    }
    if (c.signed && !c.deadline) {
      const cared = complete(c)
      if (c.sitterFrom <= g.day && c.sitterUntil >= g.day) {
        if (!c.tasks.includes("litter")) c.litter++
        c.missed = 0
      } else if (!cared) {
        if (!c.tasks.includes("food")) c.unfed++
        c.missed++
        if (c.missed > 1) c.bond = Math.max(0, c.bond - 1)
      }
      if (age(g) % 30 === 0) saveReport(g)
    }
    g.day++
    changeDay(c, days)
    if (c.recovering) {
      if (c.tasks.includes("food") && c.tasks.includes("water")) {
        const rested = c.rest === "blanket" ? "tấm khăn" : c.rest === "pillow" ? "chiếc gối" : undefined
        c.log.unshift({
          day: age(g),
          recovery: true,
          text:
            "Sáng sau buổi khám • " +
            (rested ? "Từ " + rested + ", " : "Nghe tiếng mở tủ, ") +
            c.name +
            " rón rén ra bếp. Hôm qua mình phải mang tô tới tận nơi. Hôm nay bé tới trước cả mình.",
        })
      }
      delete c.recovering
    }
    if (c.rest === "blanket" || c.rest === "pillow") {
      c.log.unshift({
        day: age(g),
        rest: c.rest,
        text:
          c.rest === "blanket"
            ? "Sáng ra, trên khăn còn in một dấu chân bé xíu. Bé đặt chân mình vào, vừa khít!"
            : "Bé dụi má vào gối cả đêm. Hai góc gối gập lại thành đôi tai mèo.",
      })
    }
    delete c.rest
    delete c.nap
    if (c.dream) endDream(c, age(g))
    g.shifts = 0
    g.limit = age(g) % 30 === 3 && c.signed ? 2 : 3
    c.tasks = []
    delete c.caredAt
    delete c.refill
    delete c.nextMealAt
    if (c.floor?.step === "done") delete c.floor
    delete c.pairGame
    delete c.encounter
    delete c.scooped
    delete c.match
    if (c.room) {
      delete c.room.visit
      delete c.room.shade
      c.room.explored = []
    }
    c.asleep = false
    if (c.deadline && g.day >= c.deadline) {
      leave(g, g.kids ? "shelter" : "farewell")
    } else if (c.missed >= 7 && !c.deadline) {
      c.lives--
      if (c.lives === 0) leave(g, g.kids ? "shelter" : "farewell")
      else {
        // Start the seven-day clinic window on the day the player returns.
        c.deadline = target + 7
        g.day = target
        log(g, "Bé mất một mạng. Bác sĩ đang chờ bạn ở bệnh viện.")
      }
    }
  }
}
export function sync(g: Game, now = today()) {
  if (now > g.date) {
    advance(g, now - g.date)
    g.date = now
  }
}
export function revive(g: Game) {
  const c = g.cat
  if (!c?.deadline || g.coins < revivedCost(c)) return
  const price = revivedCost(c)
  g.coins -= price
  c.paid += price
  c.deadline = 0
  c.missed = 0
  c.bond = levels[Math.max(0, level(c) - 1)][0]
  log(g, "Bé đã về nhà. Mình cùng xây lại lòng tin nhé.")
}
export function healthPrice(g: Game) {
  const c = g.cat!
  return c.missed >= 5 ? 250 : c.missed >= 3 ? 100 : age(g) >= c.checkup ? 80 : 0
}
const essentials = (c: Cat) =>
  c.tasks.includes("food") &&
  c.tasks.includes("water") &&
  c.tasks.includes("litter") &&
  c.tasks.includes("play") &&
  c.tasks.includes("health")
export const complete = (c: Cat) => essentials(c) && c.missed === 0

// Waking up is not a day boundary. Leave the current meal, shifts, stamps
// and any unfinished dream intact until the normal daily rollover.
export function wakeCat(g: Game) {
  const c = g.cat
  if (!c?.signed || c.deadline || !c.asleep) return false
  c.asleep = false
  return true
}

export { serving }

export function hungryAgain(c: Cat) {
  return !!c.refill && (!c.refill.food || !c.refill.water)
}

export function afterExercise(c: Cat) {
  const { round, food, water } = serving(c)
  if (!canExplore(c) || !food || !water || round === 3) return
  c.refill = { round: round === 1 ? 2 : 3, food: false, water: false }
  delete c.nextMealAt
}

// Use the existing day check, including on return from the background.
export function mealDue(c: Cat | null, now = Date.now()) {
  return !!c && c.nextMealAt !== undefined && now >= c.nextMealAt && canExplore(c)
}

const mealInterval = 3 * 3600000
export const appetiteStep = mealInterval / 40
export const careReserves = {
  litter: { interval: 20 * 60000, limit: 18 },
  health: { interval: 90 * 60000, limit: 6 },
  play: { interval: 10 * 60000, limit: 30 },
} as const
export function scheduleMeal(c: Cat) {
  const { round, food, water } = serving(c)
  if (food && water && round < 3) c.nextMealAt = Date.now() + mealInterval
}

// A dirty coat can coexist with hunger or fatigue. Keep these cues separate
// from poses such as the first-day box, petting and the cold compress.
// Derived on demand, including when resuming an older save after a clinic visit.
export function convalescence(c: Cat) {
  if (!c.recovering) return 0
  const meal = Number(c.tasks.includes("food")) + Number(c.tasks.includes("water"))
  return (2 - meal) * 0.25 + (c.rest === "ready" ? 0.35 : 0) + (c.tasks.includes("litter") ? 0 : 0.15)
}

export function isTired(g: Game) {
  const c = g.cat
  if (!c?.signed || c.asleep || c.deadline) return false
  return (
    c.missed === 1 ||
    c.rest === "ready" ||
    (c.missed === 0 &&
      !c.tasks.includes("health") &&
      (age(g) >= c.checkup || (c.origin === 0 && !c.stamps)))
  )
}

export function careSigns(g: Game) {
  const c = g.cat
  if (!c?.signed || c.asleep || c.deadline) return
  const { food, water } = serving(c)
  const left = clumps(c)
  const full = left === 3
  const dusty = dirtyCoat(c, left)
  const concern = concernFor(g, food, water, left)
  const tired = isTired(g)
  const description = [
    c.missed >= 3 ? "Đang bệnh" : c.missed === 2 ? "Đang dỗi" : tired ? "Đang mệt" : "",
    !food && "Đói",
    !water && "Khát",
    dusty && "Lông dính bụi",
    full ? "Khay cát đầy" : left ? "Khay còn " + left + " cục cát" : "",
    concern === "urge" && (full && g.day % 2 ? "Mắc đi ngoài" : "Mắc tè"),
    concern === "blocked" && (g.day % 2 ? "Mắc đi ngoài" : "Mắc tè"),
    ((concern === "urge" && full) || concern === "blocked") && "Chưa có chỗ sạch",
    concern === "accident" && "Bé lỡ đi ngoài khay",
  ]
    .filter(Boolean)
    .join(" · ")
  return { dusty, tired, description, concern, full }
}

// Derive the pose from today's care so returning to a save shows the same cat.
export function catPose(g: Game, petting = false) {
  const c = g.cat
  if (!c?.signed) return "normal"
  if (c.asleep) return "sleeping"
  if (c.deadline || c.missed >= 3) return "sick"
  if (c.missed === 2) return "sulking"
  if (petting) return "happy"
  if (c.refill && hungryAgain(c)) return c.refill.food ? "thirsty" : "hungry"
  if (!c.tasks.includes("food")) {
    const shy = age(g) === 1 && !c.tasks.includes("play") && !c.tasks.includes("treat")
    return shy ? "shy" : "hungry"
  }
  if (!c.tasks.includes("water")) return "thirsty"
  if (complete(c)) return "content"
  if (c.tasks.includes("play") || c.tasks.includes("treat")) return "happy"
  return "normal"
}

function saveReport(g: Game) {
  const c = g.cat!,
    days = age(g)
  const values = { days, litter: c.litter, paid: c.paid, unfed: c.unfed }
  if (c.reports[0]?.days === days) c.reports[0] = values
  else c.reports.unshift(values)
}
export function payVet(g: Game, amount: number) {
  const c = g.cat!
  const pay = Math.min(g.coins, c.vetDue, amount)
  if (pay <= 0) return
  g.coins -= pay
  c.vetDue -= pay
  c.paid += pay
  log(g, "Trả " + pay + " xu cho phòng khám.")
}
export function remember(c: Cat, trait: Trait) {
  c.habits = [...(c.habits ?? []).slice(-11), trait]
}

export const prices = { food: 20, litter: 10 } as const
export function remainingCare(g: Game) {
  const c = g.cat
  if (!c?.signed || c.deadline || c.sitterUntil >= g.day) return 0
  return (c.tasks.includes("food") ? 0 : prices.food) + (c.tasks.includes("litter") ? 0 : prices.litter)
}

export function vetPayments(g: Game) {
  const spare = Math.min(g.cat?.vetDue ?? 0, g.coins - remainingCare(g))
  return spare > 50 ? [50, spare] : spare > 0 ? [spare] : []
}

export function care(g: Game, task: Task, gameWithToy = false): string {
  const c = g.cat!
  if (!c?.signed || c.deadline || c.asleep) return ""
  if (c.refill && (task === "food" || task === "water")) {
    if (!canExplore(c) || c.refill[task]) return ""
    c.refill[task] = true
    scheduleMeal(c)
    if (hungryAgain(c)) return task === "food" ? "Bé ngó sang tô nước…" : "Bé ngửi túi hạt…"
    return c.refill.round === 3
      ? "No căng rồi! Bé liếm mép, rửa mặt."
      : "Bé ăn xong, quấn đuôi quanh chân bạn."
  }
  if (c.tasks.includes(task)) return ""
  const wasDone = complete(c)
  const recovering = (task === "health" && c.missed >= 3) || (task === "treat" && c.missed === 2)
  if (c.missed >= 3 && !c.tasks.includes("health") && task !== "health")
    return "Bé cần được khám trước. Bác sĩ cho trả dần."
  if (task === "health") {
    const price = healthPrice(g)
    c.vetDue += price
    if (price) {
      log(g, "Bác sĩ đã chăm sóc bé. Phí khám " + price + " xu, có thể trả dần.")
      c.checkup = age(g) + 30
    }
    if (c.missed >= 3) {
      learn(c, "clinic")
      c.recovering = true
      c.missed = 0
    }
  }
  if (task === "treat") {
    if (!c.items.pate && g.coins < 25) return "Cần thêm xu mua pate. Thử làm một ca nhé!"
    if (c.items.pate) c.items.pate--
    else g.coins -= 25
    if (c.missed === 2) c.missed = 0
  }
  const price = c.sitterUntil < g.day && (task === "food" || task === "litter") ? prices[task] : 0
  if (g.coins < price) return "Chưa đủ xu. Thử làm một ca nhé!"
  g.coins -= price
  if (recovering) c.rest = "ready"
  if (task === "litter") c.litter++
  if (task === "brush") remember(c, "close")
  if (task === "play") remember(c, gameWithToy ? "playful" : "close")
  if (task === "treat") learn(c, "treat")
  if (task === "treat" || (task === "food" && !c.tasks.length)) remember(c, "foodie")
  c.tasks.push(task)
  if (task === "litter" || task === "health" || task === "play") (c.caredAt ??= {})[task] = Date.now()
  if (task === "food" || task === "water") scheduleMeal(c)
  if (c.missed === 1 && essentials(c)) c.missed = 0
  if (!wasDone && complete(c)) {
    c.stamps++
    c.bond++
    const slot = (c.stamps - 1) % 7
    g.coins += [20, 0, 30, 0, 40, 0, 0][slot]
    if (slot === 1 || slot === 5) c.items.pate += slot === 1 ? 1 : 2
    if (slot === 3) c.items.ball++
    if (slot === 6) c.gifts.push(treasures[c.gifts.length % 4])
    const prize = slot === 6 ? c.gifts.at(-1) : rewards[slot]
    log(g, "Chăm đủ bốn chỉ số. Dấu chân thứ " + c.stamps + " • " + prize + ".")
    if (age(g) % 30 === 0) saveReport(g)
    return "Đủ bốn chỉ số! Quà hôm nay · " + prize
  }
  return {
    food: "Tô đầy rồi. Măm măm!",
    water: "Nước mới mát quá!",
    litter: "Khay cát sạch bong!",
    play: "Rừ rừ… Bé thích lắm!",
    health: "Bé đã được chăm sóc.",
    treat: "Bé liếm sạch đĩa pate.",
    brush: "Lông bé mềm mượt rồi!",
  }[task]
}
export function needs(g: Game, now = Date.now()) {
  const c = g.cat!,
    has = (t: Task) => c.tasks.includes(t)
  // A completed day's care stays credited. Only the visible reserves taper
  // between sessions, and a full third meal ends the day's countdown.
  const settled = c.refill?.round === 3 && !hungryAgain(c)
  const floor = pendingFloor(c)
  const cleanliness = c.missed || floor?.step === "fresh" ? 15 : 45
  function reserve(task: keyof typeof careReserves) {
    const { interval, limit } = careReserves[task]
    const at = c.caredAt?.[task]
    if (!at || settled || !canExplore(c)) return 100
    return 100 - Math.min(limit, Math.floor(Math.max(0, now - at) / interval))
  }
  // Only the wait for an actual refill consumes fullness. The daily checklist
  // and the third serving stay complete regardless of time spent away.
  const full =
    c.nextMealAt && canExplore(c)
      ? 60 + Math.max(0, Math.min(40, Math.ceil((c.nextMealAt - now) / appetiteStep)))
      : 100
  return [
    c.refill && hungryAgain(c)
      ? 60 + Number(c.refill.food) * 20 + Number(c.refill.water) * 20
      : has("food") && has("water")
        ? full
        : has("food") || has("water")
          ? 65
          : c.missed
            ? 10
            : 35,
    has("litter") && !floor ? reserve("litter") : cleanliness,
    has("health")
      ? reserve("health")
      : c.missed >= 3
        ? 10
        : healthPrice(g)
          ? 35
          : Math.min(95, [45, 65, 90][c.origin] + c.stamps * 4),
    has("play") && c.missed !== 2 ? reserve("play") : c.missed ? 10 : 40,
  ]
}
export const jobs = [
  ["Quán cà phê mèo", 40],
  ["Trông mèo hàng xóm", 40],
  ["Spa mèo", 45],
  ["Chụp ảnh mèo", 45],
  ["Giao pate", 35],
  ["Phụ trạm cứu hộ", 25],
] as const
export function payEntry(id: number) {
  return jobs[id][0] + " • +" + jobs[id][1] + " xu" + (id === 5 ? " và một quả bóng len của trạm." : ".")
}
// Regular jobs, the night stall and the gift shop share a daily limit and career.
export function payShift(g: Game, amount: number) {
  g.shifts++
  const career = (g.career ??= { shifts: 0, served: 0 })
  career.shifts++
  if (
    g.cat &&
    canExplore(g.cat) &&
    (g.day + career.shifts) % 4 === 0 &&
    !((g.cat.house?.antics ?? 0) & 4)
  ) {
    const h = (g.cat.house ??= {})
    h.mess = true
    h.prank = 2
  }
  g.coins += amount
}
export function finishShift(g: Game, id: number) {
  if (g.stall || g.shifts >= g.limit || g.cat?.asleep || !Number.isInteger(id) || !jobs[id]) return
  delete g.shift
  payShift(g, jobs[id][1])
  if (id === 5 && g.cat) g.cat.items.ball++
  log(g, payEntry(id))
}
