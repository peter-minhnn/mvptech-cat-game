import { pairPhotos } from "./friend.ts"
import { festival } from "./neighbors.ts"
import type { Game, Memory } from "./game.ts"
import type { Context } from "./shared.tsx"

export function weeksAway(m: Memory, day: number) {
  if (m.reason !== "home" || !Number.isSafeInteger(m.left) || !Number.isSafeInteger(day) || day < m.left)
    return 0
  return Math.floor((day - m.left) / 7)
}

// The departure day is stable even when cats have the same name.
export function albumSelection(g: Game) {
  const current =
    !!g.cat &&
    (!!g.cat.house?.rally?.flags.length ||
      !!g.cat.house?.knocks?.photos.length ||
      !!g.cat.house?.theatre?.cards?.length ||
      !!g.cat.house?.va?.photo ||
      !!g.cat.house?.parties?.length ||
      !!g.cat.boat?.reply ||
      pairPhotos(g.cat).length > 0 ||
      festival(g.cat) !== undefined ||
      !!g.cat.regulars?.visits.some((visit) => visit.photo))
  const selected = g.album.find((m) => m.left === g.albumPage?.left)
  const memory = selected ?? (current ? undefined : g.album[0])
  const total = memory ? weeksAway(memory, g.day) : 0
  const week = selected && g.albumPage?.week
  return {
    current,
    memory,
    total,
    week: week && Number.isSafeInteger(week) && week > 0 && week <= total ? week : total,
  }
}

export function selectPage(g: Game, left?: number, week?: number) {
  if (left === undefined) delete g.albumPage
  else g.albumPage = { left, week }
}

// Direct links target a specific cat. The general Album button resumes the last page.
export function openAlbum({ g, update, open }: Context, left?: number) {
  if (left !== undefined || g.albumPage) update((s) => selectPage(s, left))
  open("album")
}
