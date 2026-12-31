import { coatOf } from "./coats.ts"
import { age, log, type Game } from "./game.ts"
import type { Flower, Perch } from "./garden.ts"
import { currentPlot, gardenFor, savePlant } from "./gardenGame.ts"

const butterfly = {
  kind: "butterfly",
  name: "Bướm Mơ",
  prompt: "Đôi cánh cứ lượn vòng theo chóp tai bé. Mình mời bạn đậu ở đâu nhỉ?",
  head: "Bé đứng im như tượng. Đôi tai vừa mọc thêm một chiếc nơ biết bay!",
  flower: "Cánh bướm khép rồi mở. Bé chớp mắt theo, chậm đúng một nhịp.",
}
const sparrow = {
  kind: "sparrow",
  name: "Sẻ Nâu",
  prompt: "Chíp chíp! Một bạn sẻ đang tìm chỗ nghỉ chân. Bé nhích sang một bên.",
  head: "Sẻ rỉa túm lông giữa hai tai. Bé ngồi im cho thợ chải lông tí hon.",
  flower: "Sẻ nhặt cánh hoa về lót tổ. Bé khều thêm một cánh ra bậu cửa.",
}
export const guestFor = (flower: Flower) =>
  flower === "sun" || flower === "heart" ? butterfly : sparrow

// Only the displayed pot can receive a visitor. Each flower keeps its own photograph.
function displayedBloom(g: Game, flower: Flower) {
  if (!g.cat) return
  const plot = currentPlot(g.cat, gardenFor(g))
  if (plot?.flower === flower && plot.stage === "bloom") return plot.plant
}
export function greetGuest(g: Game, flower: Flower, perch: Perch) {
  const plant = displayedBloom(g, flower)
  if (
    !plant ||
    plant.visit?.photo ||
    plant.visit?.perch === perch ||
    (perch !== "head" && perch !== "flower")
  )
    return false
  plant.visit = { day: age(g), perch }
  savePlant(g.cat!, flower, plant)
  return true
}
export function takePhoto(g: Game, flower: Flower, perch: Perch) {
  const plant = displayedBloom(g, flower)
  if (!plant?.visit || plant.visit.perch !== perch || plant.visit.photo) return false
  // Both photos can be taken the same day, in either order, even on an older save.
  const first = gardenFor(g).find((p) => p.plant?.visit?.photo)
  plant.visit.photo = { day: age(g), coat: coatOf(g.cat!) }
  savePlant(g.cat!, flower, plant)
  g.cat!.garden!.firstPhoto = first?.flower ?? flower
  const guest = guestFor(flower)
  log(g, guest.name + " ghé vườn • " + guest[perch])
  return true
}
