import { coatOf, type Coat } from "./coats.ts"
import type { Game } from "./game.ts"

// These are little introductions, independent of personality and care rules.
export const profiles: Record<Coat, { label: string; name: string; intro: string }> = {
  ginger: {
    label: "Mướp cam",
    name: "Bắp",
    intro: "Một cục nắng nhỏ, cứ thấy túi giấy là chui tọt vào.",
  },
  grey: {
    label: "Mướp xám",
    name: "Mướp",
    intro: "Đôi tai bé xíu nghe được cả tiếng mở hộp từ phòng bên.",
  },
  white: {
    label: "Trắng sữa",
    name: "Bông",
    intro: "Lẫn vào đống chăn bông, chỉ còn lộ chiếc mũi hồng.",
  },
  calico: { label: "Tam thể", name: "Đốm", intro: "Một bên tai chấm mực, một bên tai chấm mật ong." },
  tuxedo: {
    label: "Tuxedo",
    name: "Nơ",
    intro: "Mặc áo vest đi dự tiệc, về nhà vẫn để nguyên bốn tất trắng.",
  },
  siamese: { label: "Xiêm", name: "Kem", intro: "Hai mắt xanh biếc, mặt dính chút cà phê sữa." },
  blue: {
    label: "Anh lông ngắn",
    name: "Bơ",
    intro: "Má tròn như bánh bao, mắt vàng như hai viên kẹo.",
  },
  black: { label: "Mun", name: "Sao", intro: "Trốn trong đêm rất giỏi, trừ ngôi sao nhỏ trên trán." },
  persian: { label: "Ba Tư", name: "Mây", intro: "Một đám mây biết kêu meo, đuôi phồng như chổi lông." },
}

export function chooseKitten(g: Game, origin: number, coat?: Coat) {
  if (g.cat) return
  const draft = g.draft
  const named = draft?.named ?? !!draft?.name
  const selected = coat ?? draft?.coat
  const name = named && draft ? draft.name : profiles[coatOf({ origin, coat: selected })].name
  g.draft = { origin, coat: selected, name, named }
}
