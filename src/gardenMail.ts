import { log, type Cat, type Game } from "./game.ts"
import { kinds, type Sill } from "./garden.ts"
import { gardenFor, flowers, type Plot } from "./gardenGame.ts"
import { guestFor } from "./gardenVisit.ts"

export const ornaments = { bell: "Chuông gió", fish: "Cá giấy" }

// Older gardens need only their validated photos to unlock the letter and the group portrait.
export function letterFor(c: Cat, plots: Plot[]) {
  const photos = plots.filter((p) => p.plant?.visit?.photo)
  if (!photos.length) return
  const day = (p: Plot) => p.plant!.visit!.photo!.day
  const first = photos.sort(
    (a, b) =>
      day(a) - day(b) ||
      Number(b.flower === c.garden?.firstPhoto) - Number(a.flower === c.garden?.firstPhoto),
  )[0]
  const guest = guestFor(first.flower)
  const onHead = first.plant!.visit!.perch === "head"
  const place = onHead ? "trên đầu " + c.name : "trên hoa " + flowers[first.flower].name
  const note =
    guest.kind === "butterfly"
      ? onHead
        ? "Cứ ngỡ cậu vừa cài nơ!"
        : "Chớp mắt một cái, hoa mọc thêm đôi cánh!"
      : onHead
        ? "Thợ chải lông tí hon còn nhận khách không?"
        : "Cánh hoa ấy chắc êm như gối!"
  const pair = kinds[c.postcard!.reply!.ink]
  const other = pair[0] === first.flower ? pair[1] : pair[0]
  const next = plots.find((p) => p.flower === other)
  const hint =
    photos.length === 2
      ? "Đủ mặt rồi! Tớ ghép cả hội vào một tấm ảnh. Cậu xem trong Album nhé."
      : "Mình mời " +
        guestFor(other).name +
        " nhé! " +
        (!next
          ? "Đêm tới, chọn “" + flowers[other].source + "” trong mơ."
          : next.stage === "seed"
            ? "Cậu gieo hạt " + flowers[other].name + " đi, tớ sẽ chỉ đường cho bạn ấy."
            : next.stage === "bloom"
              ? "Nhìn sang chậu " + flowers[other].name + " kìa!"
              : "Cùng chăm " + flowers[other].name + " đến khi hoa nở.")
  return {
    day: day(first),
    text: "Tớ thấy " + guest.name + " đậu " + place + ". " + note,
    hint,
    together: photos.length === 2,
  }
}

export function hangOrnament(g: Game, item: Sill) {
  const c = g.cat
  if (!c?.garden || (item !== "bell" && item !== "fish") || c.garden.sill === item) return false
  if (!gardenFor(g).some((p) => p.plant?.visit?.photo)) return false
  if (!c.garden.sill)
    log(g, "Thư mời từ khu vườn • Mực gửi đồ trang trí. Bé chọn " + ornaments[item] + " cho bậu cửa.")
  c.garden.sill = item
  return true
}
