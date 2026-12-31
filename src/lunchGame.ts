import { age, log, type Flavor, type Game } from "./game.ts"
import { canInviteMuc, flavors } from "./flavor.ts"

export function chooseForMuc(g: Game, flavor: Flavor) {
  const lunch = g.cat?.lunch
  if (!lunch || !canInviteMuc(g) || !Object.hasOwn(flavors, flavor)) return false
  lunch.flavor = flavor
  return true
}

// Save on release only. A second pointer or a replay must never add another memory.
export function slideBowl(g: Game, slide: number) {
  const c = g.cat,
    lunch = c?.lunch
  if (!c || !lunch || !canInviteMuc(g) || !Number.isInteger(slide) || slide < 0 || slide > 100)
    return false
  lunch.slide = slide
  if (slide === 100) {
    lunch.day = age(g)
    const favorite = c.taste!.favorite
    const ending =
      lunch.flavor === favorite
        ? "Hai đứa cùng mê " +
          flavors[favorite].toLowerCase() +
          ". Ăn xong, cả hai cùng cúi xuống nhặt một hạt. Cộp! Hai cái trán chạm nhau."
        : "Mực đẩy tô " +
          flavors[lunch.flavor].toLowerCase() +
          " sang cho " +
          c.name +
          " rồi khều tô " +
          flavors[favorite].toLowerCase() +
          " về phía mình. Hai đứa đổi phần cho nhau!"
    log(g, "Bữa trưa bên cửa sổ • " + ending)
  }
  return true
}
