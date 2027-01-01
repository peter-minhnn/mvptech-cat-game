import { age, canExplore, log, type Game } from "./game.ts"

export function bellScene(path: string, name: string) {
  const roof = path[0] === "0"
  const quiet = path[1] === "0"
  if (!path)
    return {
      text:
        "Cốc, cốc, cốc. Một bé mèo xám ôm chiếc chuông không kêu. Trên vòng cổ có khắc chữ “Sỏi”. " +
        name +
        " vừa nhìn lên mái hiên, vừa nghe tiếng leng keng dưới giàn hoa.",
      options: ["Ngó lên mái hiên", "Vạch giàn hoa"],
    }
  if (path.length === 1)
    return {
      text: roof
        ? "Trên mái hiên, một sợi chỉ đỏ mắc vào ngói. Cuối sợi chỉ là quả lắc tí hon. Gió thổi một cái, nó tuột xuống ngay trước mũi Sỏi."
        : "Một hạt kim loại lăn trong chậu đất. Mỗi lần Sỏi thò chân vào, nó lại lăn xa thêm. " +
          name +
          " nằm bẹp xuống, chặn ngay lối ra.",
      options: roof ? ["Hứng bằng khăn", "Để bé vồ lấy"] : ["Nghiêng chậu", "Khều bằng chân"],
    }
  if (path.length === 2)
    return {
      text:
        (quiet
          ? roof
            ? "Quả lắc rơi êm vào khăn."
            : "Quả lắc lăn thẳng vào lòng bàn chân Sỏi."
          : roof
            ? name + " vồ hụt! Sỏi đỡ được quả lắc bằng đuôi."
            : "Đất bắn tung tóe. Hai cái mũi lấm lem cùng chạm quả lắc.") +
        " Chuông kêu trở lại. Từ cửa sổ cuối hẻm, một chiếc chuông khác đáp lời. Sỏi đã tìm được nhà!",
      options: ["Gõ ba tiếng chào", "Buộc nơ tiễn bạn"],
    }
  return {
    text:
      (path[2] === "0"
        ? "Từ ấy, cứ nghe ba tiếng leng keng là " +
          name +
          " chạy ra cửa. Hôm nay Sỏi mang đến một chiếc chuông đôi."
        : "Sáng hôm sau, Sỏi trở lại với chiếc nơ trên cổ và một chiếc chuông buộc nơ giống hệt cho " +
          name +
          ".") +
      (quiet
        ? " Lần này hai đứa ngồi thật yên đợi gió."
        : " Hai đứa thay nhau khều chuông đến tận bữa tối."),
    options: [],
  }
}

export function answerBell(g: Game, expected: string, choice: number) {
  const c = g.cat
  if (!c || !canExplore(c) || (choice !== 0 && choice !== 1)) return false
  const path = c.house?.bellTrail?.path ?? ""
  if (path !== expected || path.length >= 3) return false
  const h = (c.house ??= {})
  h.bellTrail = { path: path + choice, day: age(g) }
  if (path.length === 2)
    log(
      g,
      choice ? "Sỏi đem tặng bé chiếc chuông buộc nơ." : "Ba tiếng chuông, mật hiệu của hai đứa.",
    )
  return true
}
