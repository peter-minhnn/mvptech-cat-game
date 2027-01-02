import { weeksAway } from "./albumPage.ts"
import { coatOf } from "./coats.ts"
import { windowCharm } from "./events.ts"
import { gamesWithMuc } from "./friend.ts"
import { candidates, treasures, type Cat, type Memory, type Trait } from "./game.ts"
import { isPair, moments, personality } from "./room.ts"

const routines = {
  close: ["nap", "ball", "dinner", "box"],
  playful: ["ball", "box", "nap", "dinner"],
  timid: ["box", "dinner", "ball", "nap"],
  foodie: ["dinner", "nap", "box", "ball"],
} as const
type Scene = (typeof routines)[Trait][number] | "window" | "welcome" | "sun" | "night"

function sceneOf(c: Cat, week: number): Scene {
  const order = routines[personality(c)]
  const slot = (week - 1) % 8
  if (slot % 2 === 0) return order[slot / 2]
  if (slot === 1) return "window"
  if (slot === 3) return "welcome"
  if (slot === 5) return "sun"
  return "night"
}

function story(c: Cat, scene: Scene, owner: number, edition: number) {
  const name = c.name
  const side = c.favoriteCheek === "right" ? "phải" : "trái"
  const toy = windowCharm(c)
  const hanging = toy?.shape === 0 ? "chú cá giấy" : "ngôi sao giấy"
  const lines: Record<Scene, [string, string, string, string]> = {
    box: [
      "Có ai trong hộp?",
      name + " đã chọn được phòng riêng. Hộp vừa mở nắp đã có hai tai nhô lên!",
      "Cả nhà tìm mãi mới thấy " + name + ". Hóa ra chiếc hộp biết ngáy.",
      "Định đem hộp đi cất. Vừa chạm vào nắp, bên trong đã có tiếng meo phản đối.",
    ],
    nap: [
      "Chỗ ấm nhất nhà",
      name + " ngủ quên trên chiếc khăn vừa gấp. Thôi, để mai gấp lại vậy.",
      "Đặt khăn ra đón nắng. Quay đi rót nước, lúc về trên khăn đã mọc một cục bông.",
      "Cứ mỗi lần vệt nắng nhích đi, " + name + " lại lăn thêm một vòng theo nó.",
    ],
    dinner: [
      "Đầu bếp tí hon",
      "Chưa tới giờ ăn mà " + name + " đã ngồi ngay ngắn. Hai chân đặt sát nhau, lịch sự lắm!",
      "Tô vừa chạm đất, " + name + " đã meo một tiếng. Hình như là cảm ơn.",
      "Nghe tiếng mở tủ, " + name + " chạy tới nhanh đến mức tấm thảm trượt theo.",
    ],
    ball: [
      "Chuyền lại đây!",
      name + " đẩy cuộn len tới tận chân rồi ngồi đợi. Thử lăn lại, bé chuyền trúng ngay!",
      "Cuộn len lăn khỏi thảm. " + name + " vớt lại bằng một chân, mắt vẫn nhìn máy ảnh.",
      "Bé kiên nhẫn dạy cả nhà chuyền bóng. Ai lăn lệch sẽ bị nhìn rất lâu.",
    ],
    window: [
      "Tin bên cửa sổ",
      toy
        ? "Gió vừa lay " + hanging + ", " + name + " đã ngồi canh. Có lẽ bé nhận ra món đồ cũ."
        : "Một chú chim ghé bậu cửa. " + name + " líu ríu đáp lại, nghe giống hệt!",
      "Chú chim nhỏ lại ghé thăm. Hôm nay " + name + " chào bạn bằng một cái chớp mắt.",
      "Cứ đúng giờ này, " + name + " lại ngước nhìn ô cửa. Bạn có cánh đến đúng hẹn.",
    ],
    welcome: [
      "Nghe là biết",
      [
        "Chị vừa về sau ca đêm. Mở cửa ra đã thấy " + name + " giơ chân chào.",
        "Anh mới đặt chìa khóa xuống, " + name + " đã chìa chân đòi bắt tay.",
        "Cả nhà vừa gọi tên, " + name + " đã giơ tay điểm danh đầu tiên.",
      ][owner] ?? name + " vẫy chân chào ngay khi nghe tiếng cửa.",
      "Tiếng dép vừa dừng ngoài cửa, " + name + " đã chạy ra. Màn đón khách hôm nay có cả vẫy tay.",
      "Mọi người thử đi thật khẽ. Vẫn bị " + name + " phát hiện từ bậc cửa đầu tiên.",
    ],
    sun: [
      "Một bụng đầy nắng",
      "Đang định chụp một tấm thật nghiêm túc thì " + name + " lăn ra khoe cả bốn bàn chân.",
      "Đếm được bốn bàn chân hồng. Còn cái đuôi thì " + name + " giấu đâu mất rồi!",
      "Có nắng trên sàn là " + name + " nằm ngửa. Hôm nay bé còn ngủ quên giữa chừng.",
    ],
    night: [
      "Trăng bên gối",
      "Đèn vừa tắt, " + name + " đã rúc vào chăn. Chiếc đuôi vẫn còn thò ra một chút.",
      "Đêm nay " + name + " chiếm gần hết chăn. Đổi lại, cả nhà được nghe một bài ru rừ rừ.",
      "Trăng vừa ló qua cửa sổ thì " + name + " ngủ mất. Chúc bạn ngủ ngon nhé!",
    ],
  }
  const [title, ...choices] = lines[scene]
  let text = choices[edition % choices.length]
  if (edition === 0) {
    if (scene === "nap" && c.favoriteCheek)
      text =
        "Trước lúc ngủ, " + name + " cứ nghiêng má " + side + ". Xoa đúng bên ấy là bé nhắm tít mắt."
    if (scene === "ball" && c.choices?.[5] === 0)
      text = "Vừa lăn cuộn len, " + name + " đã chuyền trả bằng mũi. Bạn từng dạy bé trò này phải không?"
    if (scene === "box" && c.choices?.[5] === 1)
      text = name + " nấp sau hộp chờ vồ. Bé giấu được cả người, trừ đôi tai lúc nào cũng dựng lên."
    if (scene === "night" && c.firsts?.[100])
      text = "Giỏ vẫn để trống. " + name + " lại chọn ngủ trên tay áo, hệt như hồi còn ở với bạn."
  }
  return { title, text }
}

function keepsake(c: Cat, week: number) {
  const charm = windowCharm(c)
  const gifts = [...new Set(c.gifts ?? [])].filter((g) => treasures.includes(g))
  const gift = gifts.length ? gifts[(week - 1) % gifts.length] : undefined
  const pinned = c.room?.frame
  const frame = isPair(pinned)
    ? c.pairPhotos?.[pinned]
      ? pinned
      : undefined
    : pinned && Object.hasOwn(moments, pinned) && c.room?.photos[pinned]
      ? pinned
      : undefined
  const details: string[] = []
  if (charm) {
    const bow = charm.ribbon === undefined ? "" : charm.ribbon === 0 ? " thắt nơ đỏ" : " thắt nơ xanh"
    const pendant =
      charm.pendant === undefined
        ? ""
        : charm.pendant === 0
          ? ", bên dưới là chiếc chuông nhỏ"
          : ", bên dưới là hạt thủy tinh"
    details.push((charm.shape === 0 ? "Cá giấy" : "Sao giấy") + bow + pendant + ".")
  }
  if (gift) details.push(gift + " bé từng tha về cho bạn vẫn ở trên thảm.")
  if (frame)
    details.push(
      "Tấm “" +
        (isPair(frame) ? gamesWithMuc[frame].title : moments[frame].title) +
        "” cũng theo bé tới đây.",
    )
  if (!details.length)
    details.push(
      c.choices?.[1] === 1
        ? "Chiếc khăn sọc ngày đầu đã có chỗ trên thảm mới."
        : c.choices?.[1] === 0
          ? "Chiếc hộp bạn lót cho bé vẫn là góc riêng trong nhà."
          : "Từ hôm về đây, bé nhận luôn tấm thảm trước cửa sổ làm chỗ của mình.",
    )
  return { gift, charm, frame, details, matching: frame === "ball" && !!c.room?.woolPhoto }
}

// Each card is derived only from the archived cat and the requested week.
// No image data, timer, or growing list of letters goes in the save.
export function homePhoto(m: Memory, day: number, week: number) {
  if (!Number.isSafeInteger(week) || week < 1 || week > weeksAway(m, day)) return
  const c = m.cat
  const scene = sceneOf(c, week)
  const owner = candidates.findIndex(([name]) => name === m.owner)
  const edition = Math.floor((week - 1) / 8)
  const hour =
    scene === "night"
      ? "night"
      : scene === "sun"
        ? "day"
        : scene === "nap" || scene === "window"
          ? edition % 2
            ? "sunset"
            : "day"
          : (["day", "sunset", "night"] as const)[(week - 1 + edition) % 3]
  return {
    week,
    scene,
    hour,
    owner,
    name: c.name,
    from: m.owner || "Nhà mới",
    coat: coatOf(c),
    trait: personality(c),
    box: c.choices?.[1] === 0,
    striped: c.choices?.[1] === 1,
    cheek: c.favoriteCheek,
    clip: c.choices?.[52],
    ...story(c, scene, owner, edition),
    ...keepsake(c, week),
  }
}
export type HomePhoto = NonNullable<ReturnType<typeof homePhoto>>
