import { canExplore, type Game } from "./game.ts"

export const toppings = ["Dâu", "Kem", "Cốm"] as const

// Indexed by the guest's permanent job ID, just like the letters in the guest book.
export const recipes = [
  {
    name: "Cá bơi trong mây",
    shape: 0,
    topping: 1,
    memory: "Dưới đáy tách của tớ có một bạn nhỏ. Rót trà vào là bạn ấy vẫy đuôi bơi mất!",
    wish: "Cho bạn ấy bơi giữa lớp bọt trắng bông như mây nhé.",
    ending: "Sữa soi đáy tách, rồi chia đôi chiếc bánh. Một nửa để dành cho bạn dưới nước.",
  },
  {
    name: "Tim chỉ đỏ",
    shape: 2,
    topping: 0,
    memory: "Ông vá chiếc chăn cho tớ. Chỗ rách giờ cứ thình thịch như lúc tớ nằm trên ngực ông.",
    wish: "Ông dùng chỉ đỏ hồng, cùng màu quả mọng có mũ lá xanh.",
    ending: "Đậu đặt bánh vào lòng bàn tay ông. Ông cười, khâu thêm một trái tim bé xíu bên cạnh.",
  },
  {
    name: "Sao trên ao",
    shape: 1,
    topping: 2,
    memory:
      "Tối qua, vịt bông đuổi theo một đốm sáng năm cánh dưới ao. Ngẩng lên mới thấy nó ở trên trời!",
    wish: "Rắc những hạt xanh như bèo non quanh đốm sáng ấy nhé.",
    ending: "Bông đặt vịt cạnh đĩa. Lần này vịt bắt được sao mà chẳng ướt sợi lông nào.",
  },
  {
    name: "Sao chớp hồng",
    shape: 1,
    topping: 0,
    memory: "Đêm hội, tớ bấm máy. Đèn lóe lên thành năm tia sáng, vừa khéo soi rõ cả hai tai!",
    wish: "Chấm thêm quả đỏ có hạt li ti, giống chiếc nơ hôm tớ chụp ảnh.",
    ending: "Mít vừa bấm máy thì hai chiếc mũi cùng chạm bánh. Tấm ảnh mới thơm mùi dâu.",
  },
  {
    name: "Cá qua đồng",
    shape: 0,
    topping: 2,
    memory: "Xe bố dừng bên ruộng. Dưới mương có chiếc đuôi quẫy một cái, làm nước bắn lên tận yên xe.",
    wish: "Phủ những hạt xanh màu lúa non, cũng là tên của tớ!",
    ending: "Cốm gói chiếc bánh vào giỏ xe. Hôm nay đến lượt bố nhận một chuyến hàng thơm phức.",
  },
  {
    name: "Tim mây ấm",
    shape: 2,
    topping: 1,
    memory:
      "Đêm đầu về nhà, tớ nghe tiếng thình thịch trong lòng chị. Tớ muốn cái bánh có hình nơi tiếng ấy phát ra.",
    wish: "Đắp lên bánh một chiếc chăn trắng mềm như mây nhé.",
    ending: "Tép rúc vào chiếc chăn cạnh cửa sổ. Hôm nay trong nhà có hai tiếng gừ gừ.",
  },
] as const

export function decorate(g: Game, job: number, step: 0 | 1, choice: number) {
  const cat = g.cat,
    recipe = recipes[job]
  const card = cat?.regulars?.visits.find((v) => v.job === job)?.recipe
  if (
    !cat ||
    !canExplore(cat) ||
    !recipe ||
    !card ||
    card.step !== step ||
    choice !== (step === 0 ? recipe.shape : recipe.topping)
  )
    return false
  card.step = step === 0 ? 1 : 2
  cat.regulars!.recipePage = job
  return true
}
