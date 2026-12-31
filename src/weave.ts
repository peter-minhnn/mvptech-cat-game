import { age, canExplore, log, payShift, type Game } from "./game.ts"
import { coatOf } from "./coats.ts"
import { freshCloth, type House } from "./houseState.ts"

export const wage = 40
export const colors = ["Đỏ gạch", "Xanh biển", "Nắng mật"]

export function source(h: House) {
  const k = h.chime?.choices
  return k?.length !== 5 ? undefined : k[4] ? "may" : k[3] ? "fishery" : "home"
}

export function visit(g: Game, step: number, choice?: number) {
  const c = g.cat,
    h = c?.house
  if (
    !c ||
    !h ||
    !canExplore(c) ||
    !source(h) ||
    !Number.isInteger(step) ||
    step < 0 ||
    step > 5 ||
    (h.va?.step ?? 0) !== step
  )
    return false
  if (step === 2 || step === 3) {
    if (choice !== 0 && choice !== 1) return false
  } else if (choice !== undefined) return false
  const v = (h.va ??= { step: 0 })
  if (choice === 0 || choice === 1) {
    if (step === 2) v.corner = choice
    else v.distance = choice
  }
  v.step++
  if (step === 0) log(g, "Cú đẩy thứ hai • Sợi len xanh dẫn " + c.name + " tới một đôi tai lạ.")
  if (step === 2)
    log(
      g,
      choice ? "Vá rón rén tới nằm trên khăn cạnh " + c.name + "." : "Vá tìm được một chỗ khô dưới ghế.",
    )
  if (step === 3)
    log(
      g,
      "Hai chiếc bát • " +
        (choice
          ? "Vá ngồi sát bên bé. Hai cái đuôi lắc cùng một nhịp."
          : "Cách một viên gạch, Vá bắt đầu ăn khi nghe bé nhai."),
    )
  if (step === 5) {
    v.cloth = freshCloth(0)
    log(g, "Hai đầu sợi len • Trong cuộn len có một mảnh thảm. Vá vẫn giữ nửa còn lại!")
  }
  return true
}

export function canSew(g: Game) {
  return !!g.cat && canExplore(g.cat) && !g.stall && !g.shift && g.shifts < g.limit
}
export function takeOrder(g: Game) {
  if (!canSew(g)) return false
  const h = (g.cat!.house ??= {})
  h.mend ??= freshCloth(g.day + g.shifts)
  return true
}
export type Change = "turn" | "fit" | "sew" | "smooth" | "color" | "collect" | "place"
export function sew(g: Game, paid: boolean, expected: number, action: Change, choice?: number) {
  const c = g.cat,
    h = c?.house,
    v = h?.va
  if (!c || !h || !canExplore(c)) return false
  if (paid ? !canSew(g) : !source(h) || v?.step !== 6 || v.photo) return false
  const cloth = paid ? h.mend : v?.cloth
  if (!cloth || cloth.stitch !== expected) return false
  if (
    action === "color" &&
    expected === 0 &&
    choice !== undefined &&
    Number.isInteger(choice) &&
    colors[choice]
  ) {
    cloth.color = choice
  } else if (action === "turn" && expected === 0) {
    cloth.turn = (cloth.turn + 1) % 4
  } else if (action === "fit" && expected === 0 && cloth.turn === 0) {
    cloth.stitch = 1
  } else if (action === "sew" && expected === 1) {
    cloth.stitch = 2
  } else if (action === "smooth" && expected === 2) {
    cloth.stitch = 3
  } else if (action === "collect" && paid && expected === 3) {
    delete h.mend
    payShift(g, wage)
    log(g, "Xưởng vá thảm • +" + wage + " xu. Bé giữ mép vải cho bạn khâu.")
  } else if (action === "place" && !paid && v && expected === 3 && (choice === 0 || choice === 1)) {
    v.photo = { day: age(g), spot: choice, color: cloth.color, look: h.look, coat: coatOf(c) }
    log(
      g,
      "Một chỗ trên thảm • " +
        (choice
          ? "Vá cùng Mây đón khách dưới mái hiên."
          : "Vá cuộn tròn cạnh " + c.name + ". Không cần ai nhường chỗ nữa."),
    )
  } else return false
  return true
}
