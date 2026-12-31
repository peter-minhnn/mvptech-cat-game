import { age, canExplore, care, log, type Game } from "./game.ts"
import { coatOf } from "./coats.ts"
import type { Point, Theatre, StagePrint } from "./houseState.ts"

export type Puppet = "rabbit" | "koi" | "boat" | "kitten"
export type Act = {
  puppet: Puppet
  name: string
  start: Point
  goal: Point
  before: string
  after: string
}

// The stage, the projection and the pointer share the same 240 × 144 grid.
const acts: Act[] = [
  {
    puppet: "rabbit",
    name: "Thỏ sứt tai",
    start: [77, 72],
    goal: [158, 53],
    before: "Thỏ nhảy qua bờ giậu. Tõm! Trăng rơi xuống ao mất rồi.",
    after: "Thỏ ghé tai xuống nước. Từ dưới đáy ao, ai đó cũng đang gõ cộc cộc…",
  },
  {
    puppet: "koi",
    name: "Tiếng gõ dưới ao",
    start: [162, 39],
    goal: [82, 75],
    before: "Một chiếc vây đỏ nhô lên. Cá chép đang đội cả vầng trăng trên đầu!",
    after: "“Nặng quá! Cho tớ mượn cái thuyền giấy của Mực được không?”",
  },
  {
    puppet: "boat",
    name: "Chuyến đò lên trăng",
    start: [80, 81],
    goal: [143, 42],
    before: "Thỏ gấp lá thư cũ thành thuyền. Bé khẽ đẩy mũi thuyền ra xa bờ.",
    after: "Thuyền vừa chạm trăng, cả ao sáng lên. Đêm nay mình để trăng ở đâu?",
  },
]
export function actAt(cue: number, porch = false): Act {
  if (cue < 7) return acts[Math.min(2, Math.floor(cue / 2))]
  return {
    puppet: "kitten",
    name: "Đôi tai sau màn",
    start: [porch ? 80 : 158, 78],
    goal: [porch ? 150 : 95, 47],
    before: porch
      ? "Mây vừa rung chuông ngoài hiên. Trên màn vải lại mọc thêm một đôi tai."
      : "Thảm ở nhà còn in hai chỗ nằm. Lạ thật, sao mép màn lại có một cái đuôi màu đỏ?",
    after: porch
      ? "Vá chui qua tấm màn, tha theo ngôi sao Mây gửi để buộc vào đèn."
      : "Hóa ra là dải ruy băng! Vá kéo ra một ngôi sao nhỏ để buộc vào đèn.",
  }
}
export function aligned([x, y]: Point, [u, v]: Point) {
  return Math.hypot(x - u, y - v) <= 9
}

export function printFor(g: Game, scene: number): StagePrint | undefined {
  const c = g.cat,
    show = c?.house?.theatre
  if (
    !c ||
    !canExplore(c) ||
    !show ||
    show.lamp === undefined ||
    (show.cue !== 6 && show.cue !== 8) ||
    !Number.isInteger(scene) ||
    scene < 0 ||
    scene > (show.star ? 3 : 2)
  )
    return
  return { day: age(g), coat: coatOf(c), look: c.house?.look, scene, lamp: show.lamp, star: show.star }
}

// Keep the latest print of each act, newest first. No bitmap in storage.
export function keepPrint(g: Game, scene: number) {
  const card = printFor(g, scene)
  if (!card) return false
  const show = g.cat!.house!.theatre!
  show.cards = [card, ...(show.cards ?? []).filter((pic) => pic.scene !== scene)]
  return true
}

export type Action = "light" | "next" | "moon" | "fish" | "encore" | "replay"
export function perform(g: Game, cue: number, action: Action, point?: Point) {
  const c = g.cat,
    prev = c?.house?.theatre
  if (!c || !canExplore(c) || cue !== (prev?.cue ?? 0)) return false
  const show: Theatre = prev ?? { cue: 0 }
  const photo = c.house?.va?.photo
  if (action === "light") {
    if (
      ![0, 2, 4, 7].includes(cue) ||
      (cue === 7 && !photo) ||
      !point ||
      !aligned(point, actAt(cue, !!photo?.spot).goal)
    )
      return false
    show.cue++
    if (!c.tasks.includes("play")) care(g, "play", true)
    if (cue === 7 && !show.star) {
      show.star = true
      log(g, "Đôi tai sau màn • Vá buộc một ngôi sao vào chiếc đèn của " + c.name + ".")
    }
  } else if (action === "next" && (cue === 1 || cue === 3)) show.cue++
  else if ((action === "moon" || action === "fish") && cue === 5) {
    const lamp = action === "moon" ? 0 : 1
    if (show.lamp !== lamp)
      log(
        g,
        "Trăng rơi xuống ao • " +
          (lamp
            ? "Cá chép giữ bóng trăng. Bé mang đèn cá về bên gối."
            : "Thỏ đưa trăng về trời. Bé giữ một mảnh trăng làm đèn ngủ."),
      )
    show.lamp = lamp
    show.cue = 6
  } else if (action === "encore" && (cue === 6 || cue === 8) && photo) show.cue = 7
  else if (action === "replay" && (cue === 6 || cue === 8)) show.cue = 0
  else return false
  ;(c.house ??= {}).theatre = show
  return true
}
