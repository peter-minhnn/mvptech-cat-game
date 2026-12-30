import { age, canExplore, level, log, type Cat, type Game } from "./game.ts"

export const milestones = [3, 10, 14, 30, 100] as const
export type Milestone = (typeof milestones)[number]
export type Encounter = { at: Milestone; step: 0 | 1 | 2; right?: boolean }

export const titles = {
  3: "Chiếc mũi ướt",
  10: "Cái dụi má đầu tiên",
  14: "Nắng trên bộ lông",
  30: "Tiếng chân sau cửa",
  100: "Chung một giấc mơ",
}

// The same greeting appears at the start of a day and when coming back to the room.
const greetings = [
  { pose: "normal", gesture: "bell", text: "Bé vểnh tai nghe ngóng…" },
  { pose: "normal", gesture: "sniff", text: "Hít hà… mùi quen rồi!" },
  { pose: "normal", gesture: "left", text: "Bé nghiêng má đợi bạn." },
  { pose: "happy", gesture: "stroke", text: "Bạn về rồi! Meo!" },
  { pose: "belly", gesture: "stroke", text: "Khoe bụng đón bạn về!" },
] as const
const rightCheek = { ...greetings[2], gesture: "right" } as const
export function greeting(c: Cat) {
  const rank = level(c)
  return rank === 2 && c.favoriteCheek === "right" ? rightCheek : greetings[rank]
}

// Recovery follows the total days of care. Trust itself can fall after missed days.
export function progress(c: Cat, at: Milestone) {
  return at === 14 ? c.stamps : c.bond
}

export function unlocked(c: Cat, at: Milestone) {
  return milestones.includes(at) && progress(c, at) >= at
}

export function invitationToBond(c: Cat) {
  if (!canExplore(c)) return
  const newest = milestones.findLast((at) => unlocked(c, at))
  if (newest && !c.firsts?.[newest]) return newest
}

export function currentEncounter(c: Cat) {
  const e = c.encounter
  if (e && canExplore(c) && unlocked(c, e.at) && [0, 1, 2].includes(e.step)) return e
}

export function beginEncounter(c: Cat, at: Milestone) {
  if (!canExplore(c) || !unlocked(c, at)) return
  const active = currentEncounter(c)
  if (active?.at !== at || active.step === 2) c.encounter = { at, step: 0 }
}

export function ending(c: Cat, e: Encounter) {
  const name = c.name
  switch (e.at) {
    case 3:
      return "Một cái mũi mát lạnh chạm vào tay bạn. Lần này " + name + " không lùi lại nữa."
    case 10:
      return (
        name +
        " áp má " +
        (e.right ? "bên phải" : "bên trái") +
        " vào tay bạn. Bạn vừa nhấc tay lên, bé đã dúi đầu vào xin thêm."
      )
    case 14:
      return (
        "Mười bốn ngày chăm chút. Lông " + name + " óng lên dưới nắng. Trên lược còn một nhúm lông mềm."
      )
    case 30:
      return "Từ hôm ấy, cứ nghe tiếng chìa khóa là " + name + " chạy ra đón bạn trước cả khi cửa mở."
    case 100:
      return (
        "Bạn định kéo chăn lên một chút, nhưng " +
        name +
        " đã ngủ trên tay áo. Thôi, nằm thế này cũng ấm."
      )
  }
}

export function touchEncounter(g: Game, right = false) {
  const c = g.cat
  const e = c && currentEncounter(c)
  if (!c || !e || e.step === 2) return
  if (e.step === 0) {
    if (e.at === 10) e.right = right
    e.step = 1
    return
  }
  e.step = 2
  if (c.firsts?.[e.at]) return
  if (e.at === 10) c.favoriteCheek = e.right ? "right" : "left"
  ;(c.firsts ??= {})[e.at] = age(g)
  log(g, titles[e.at] + " • " + ending(c, e))
}
