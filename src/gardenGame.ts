import { age, canMeet, log, type Cat, type Game } from "./game.ts"
import { coats } from "./coats.ts"
import { seedsFor, type Flower, type Plant, type Pot, type Seed } from "./garden.ts"

export const pots = { peach: "Đào", sea: "Biển", honey: "Mật" }
export const flowers = {
  sun: {
    name: "Sao mật",
    source: "Sao vàng",
    note: "Bé khều cánh hoa. Một hạt nắng rơi trúng đầu mũi!",
  },
  cloud: {
    name: "Mây bông",
    source: "Mây hồng",
    note: "Bé rúc mũi vào mây hồng. Vẫn là mùi mưa đêm ấy.",
  },
  heart: {
    name: "Tim đào",
    source: "Chân bé",
    note: "Bé chạm vào cánh hoa. Bên kia cửa sổ, Mực cũng giơ chân.",
  },
  paw: { name: "Dấu nắng", source: "Chân Mực", note: "Bé áp chân vào bông hoa. Vừa khít dấu chân Mực!" },
}
export type Stage = "seed" | "soil" | "sprout" | "bud" | "bloom"
export type Plot = Seed & { plant?: Plant; stage: Stage }
export const beads = [1, 2, 4] as const
export type Bead = (typeof beads)[number]
export const countDrops = (mask: number) => beads.filter((b) => mask & b).length

function valid(day: number, from: number, now: number) {
  return Number.isSafeInteger(day) && day >= from && day <= now
}

function readPlant(seed: Seed, c: Cat, day: number): Plant | undefined {
  const plant = c.garden?.plots?.[seed.flower]
  if (
    !plant ||
    typeof plant.pot !== "string" ||
    !Object.hasOwn(pots, plant.pot) ||
    !valid(plant.planted, seed.day, day)
  )
    return
  const { pot, planted, watered, bloom, drops } = plant
  const result: Plant = {
    pot,
    planted,
    drops: Number.isInteger(drops) && drops >= 0 && drops < 7 ? drops : 0,
  }
  if (watered !== undefined && valid(watered, planted, day)) {
    result.watered = watered
    if (watered === day) result.drops = 0
    if (bloom !== undefined && valid(bloom, watered + 1, day)) {
      result.bloom = bloom
      result.drops = 0
      const v = plant.visit
      if (v && (v.perch === "head" || v.perch === "flower") && valid(v.day, bloom, day)) {
        result.visit = { perch: v.perch, day: v.day }
        const photo = v.photo
        if (photo && valid(photo.day, v.day, day) && coats.includes(photo.coat)) {
          result.visit.photo = { day: photo.day, coat: photo.coat }
        }
      }
    }
  }
  return result
}

export function plotsFor(c: Cat, day: number): Plot[] {
  return seedsFor(c, day).map((seed) => {
    const plant = readPlant(seed, c, day)
    const stage = !plant
      ? "seed"
      : plant.bloom
        ? "bloom"
        : !plant.watered
          ? "soil"
          : plant.watered === day
            ? "sprout"
            : "bud"
    return { ...seed, plant, stage }
  })
}
export function currentPlot(c: Cat, plots: Plot[]) {
  return plots.find((p) => p.flower === c.garden?.shown) ?? plots[0]
}
export function sillFor(c: Cat, plots: Plot[]) {
  const item = c.garden?.sill
  if ((item === "bell" || item === "fish") && plots.some((p) => p.plant?.visit?.photo)) return item
}
export function gardenFor(g: Game) {
  return canMeet(g) ? plotsFor(g.cat!, age(g)) : []
}

export function savePlant(c: Cat, flower: Flower, plant: Plant) {
  c.garden = { ...c.garden, shown: flower, plots: { ...c.garden?.plots, [flower]: plant } }
  delete c.garden.preview
}

export function plantSeed(g: Game, flower: Flower, pot: Pot) {
  const plot = gardenFor(g).find((p) => p.flower === flower)
  if (plot?.stage !== "seed" || !Object.hasOwn(pots, pot)) return false
  savePlant(g.cat!, flower, { pot, planted: age(g), drops: 0 })
  return true
}

// Browsing a new seed must not displace the pot on the windowsill.
export function displayPlant(g: Game, flower: Flower, previewSeed = false) {
  const plots = gardenFor(g)
  const plot = plots.find((p) => p.flower === flower)
  if (!plot || (!plot.plant && !previewSeed)) return false
  if (plot.plant) savePlant(g.cat!, flower, plot.plant)
  else if (g.cat!.garden) g.cat!.garden.preview = flower
  else if (plots.length > 1) g.cat!.garden = { plots: {}, shown: flower }
  return true
}

// A three-bit mask remembers individual drops. Collecting the last one commits the watering.
export function water(g: Game, flower: Flower, stage: Stage, drop: Bead) {
  const plot = gardenFor(g).find((p) => p.flower === flower)
  if (
    !plot?.plant ||
    plot.stage !== stage ||
    (stage !== "soil" && stage !== "bud") ||
    !beads.includes(drop)
  )
    return false
  const plant = plot.plant
  if (plant.drops & drop) return false
  plant.drops |= drop
  if (plant.drops === 7) {
    plant.drops = 0
    if (stage === "soil") plant.watered = age(g)
    else {
      plant.bloom = age(g)
      const { name, note } = flowers[flower]
      log(g, "Vườn sao • " + name + " nở. " + note)
    }
  }
  savePlant(g.cat!, flower, plant)
  return true
}
