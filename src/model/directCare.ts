import { canRest, care, complete, healthPrice, log, prices, serving, settle, type Game } from "../game.ts"
import { clumps } from "../careFace.ts"

import { cleanFloor, wipePrint } from "../floor.ts"
import { feedSnack, flavors } from "../flavor.ts"

export type Tool = keyof typeof tools

export const tools = {
  food: { room: 0, label: "Đổ hạt", hint: "Giữ trên tô đỏ để đổ hạt" },
  water: { room: 0, label: "Rót nước", hint: "Giữ trên tô xanh để rót nước" },
  brush: { room: 1, label: "Chải lông", hint: "Vuốt dọc lông bé" },
  litter: { room: 2, label: "Xúc cát", hint: "Chạm hoặc quét qua cát" },
  play: { room: 1, label: "Chuyền bóng", hint: "Vuốt để chuyền bóng cho bé" },
  five: { room: 1, label: "Đập tay", hint: "Đáp lại bên chân bé giơ lên" },
  flutter: { room: 1, label: "Vồ bướm", hint: "Chờ bướm giấy sà xuống" },
  health: { room: 1, label: "Khám bé", hint: "Đặt ống nghe lên ngực bé" },
  treat: { room: 1, label: "Cho pate", hint: "Đưa thìa pate đến miệng bé" },
  floor: { room: 1, label: "Dọn sàn", hint: "Chạm vết bẩn hoặc kéo dụng cụ tới đó" },
  blanket: { room: 1, label: "Trải chăn", hint: "Đặt chăn xuống cạnh bé" },
  pillow: { room: 1, label: "Đặt gối", hint: "Đặt gối bên chân bé" },
  sleep: { room: 2, label: "Tắt đèn", hint: "Chạm giường để cho bé ngủ" },
} as const

export const nextPlay = { play: "five", five: "flutter", flutter: "play" } as const

export function isRally(tool?: Tool): tool is "five" | "flutter" {
  return tool === "five" || tool === "flutter"
}

export function floorAction(g: Game) {
  const f = g.cat?.floor
  if (!f) return
  if (f.step === "done") return f.day === g.day && f.prints?.length ? "Lau dấu chân" : undefined
  if (f.step === "bag") return "Bỏ túi"
  if (f.step === "wipe") return "Lau khô"
  return f.kind === "pee" ? "Thấm nước" : "Hốt phân"
}

export function cost(g: Game, tool?: Tool) {
  const c = g.cat!
  if (tool === "health") return healthPrice(g)
  if (tool === "treat") return c.items.pate ? 0 : 25
  if (c.sitterUntil < g.day) {
    if (tool === "food" && !c.refill) return prices.food
    if (tool === "litter" && clumps(c) === 1) return prices.litter
  }
  return 0
}

export function alreadyDone(g: Game, tool: Tool) {
  const c = g.cat!
  if (tool === "food" || tool === "water") return serving(c)[tool]
  if (tool === "floor") return !floorAction(g)
  if (tool === "sleep") return c.asleep
  if (tool === "blanket" || tool === "pillow") return c.rest !== "ready" && !!(c.nap || c.rest)
  return !isRally(tool) && tool !== "play" && c.tasks.includes(tool)
}

export function blocked(g: Game, tool: Tool) {
  const c = g.cat!
  if (!c.signed || c.deadline || c.asleep) return "Bé đang nghỉ."
  if (tool === "floor") return floorAction(g) ? undefined : "Sàn đã sạch!"
  if (c.missed >= 3 && tool !== "health") return "Khám cho bé trước nhé."
  if (c.missed === 2 && tool !== "treat" && tool !== "health" && tool !== "litter")
    return "Bé đang dỗi. Dỗ bé bằng pate nhé."
  if (tool === "sleep" && !complete(c)) return "Cần chăm bé đủ trước khi ngủ."
  if (alreadyDone(g, tool) && tool !== "brush") {
    if (tool === "food" || tool === "water") return tool === "food" ? "Tô hạt còn đầy!" : "Tô nước còn đầy!"
    if (tool === "health") return "Bé đã khám hôm nay."
    if (tool === "treat") return "Hôm nay bé ăn pate rồi."
    if (tool === "litter") return "Khay đã sạch!"
    return "Bé đã có chỗ nghỉ."
  }
  if ((tool === "blanket" || tool === "pillow") && !canRest(g)) return "Bé chưa buồn ngủ."
}

// Only a completed gesture can change the save. The first two returns of
// the ball belong to the current rally, while scoops persist across modes.
export function useInRoom(g: Game, tool: Tool, returns: number, pile?: number) {
  const c = g.cat!
  if (blocked(g, tool)) return
  if (isRally(tool)) {
    const rounds = (c.pawPlay ??= {})
    const hits = (rounds[tool] ?? 0) + 1
    if (hits < 3) {
      rounds[tool] = hits
      return { success: true, finished: false, message: "" }
    }
    delete rounds[tool]
    const before = complete(c)
    const message = c.tasks.includes("play") ? "" : care(g, "play", true)
    return { success: true, finished: !before && complete(c),
      message: message || (tool === "five" ? "Bé dụi chân vào tay bạn!" : "Bé ôm gọn bướm giấy!") }
  }
  if (tool === "floor") {
    const f = c.floor!
    if (f.step === "done") {
      const index = pile ?? f.prints?.[0]
      if (index === undefined || !f.prints?.includes(index)) return
      wipePrint(g, g.day, index)
    } else cleanFloor(g, f)
    const next = floorAction(g)
    return { success: true, finished: false, message: next ? next + " tiếp nhé!" : "Sàn sạch rồi!" }
  }
  if (tool === "sleep") {
    c.asleep = true
    log(g, "Tắt đèn. Chúc bé ngủ ngon!")
    return { success: true, finished: false, message: "Bé ngủ rồi. Chúc ngủ ngon!" }
  }
  if (tool === "blanket" || tool === "pillow") {
    if (!settle(g, tool)) return
    return { success: true, finished: false, message: tool === "pillow" ? "Bé gác cằm lên gối." : "Bé rúc vào chăn." }
  }
  if (tool === "food" && c.refill) {
    if (!feedSnack(g, c.refill.round)) return
    const message = c.taste?.found ? "Bé thích " + flavors[c.taste.favorite].toLowerCase() + "!" : "Bé nếm hạt mới."
    return { success: true, finished: false, message }
  }
  if (tool === "brush" && alreadyDone(g, tool))
    return { message: "Bé dụi má vào lược.", success: true, finished: false }
  if (alreadyDone(g, tool)) return
  if (tool === "litter" && clumps(c) > 1) {
    const picked = (c.scooped ??= [])
    const remaining = [0, 1, 2].filter(i => !picked.includes(i))
    picked.push(pile !== undefined && remaining.includes(pile) ? pile : remaining[0])
    return { message: "", finished: false, success: true }
  }
  if (tool === "play" && (returns < 2 || c.tasks.includes("play")))
    return { message: returns === 2 ? "Bé đỡ cả ba lượt!" : "", finished: false, success: true }
  const before = complete(c)
  const message = care(g, tool, tool === "play")
  const success = tool === "play" ? c.tasks.includes("play") : alreadyDone(g, tool)
  return { message, success, finished: !before && complete(c) }
}
