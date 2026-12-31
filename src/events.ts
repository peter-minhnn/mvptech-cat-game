import { age, log, type Cat, type Game } from "./game.ts"
import { gamesWithMuc, pairPhotos } from "./friend.ts"
import { isPair } from "./room.ts"
import { fishName } from "./boatState.ts"

type Choice = [
  label: string,
  result: string,
  next?: "food" | "play" | "brush" | "sitter" | "vet" | "fish",
]
type Story = { title: string; text: string; choices: [Choice, Choice]; letter?: number }
const story = (title: string, text: string, a: Choice, b: Choice): Story => ({
  title,
  text,
  choices: [a, b],
})

export function favouriteGame(c: Cat) {
  const choice = c.choices?.[5]
  if (choice === 0) return "Lăn bóng vải"
  if (choice === 1) return "Rình sau hộp"
}

// A late letter can arrive even when the player missed an earlier chapter.
export function windowCharm(c: Cat) {
  const shape = c.choices?.[6],
    ribbon = c.choices?.[9],
    pendant = c.choices?.[13]
  if (shape === undefined && ribbon === undefined && pendant === undefined) return
  return { shape: shape ?? 1, ribbon, pendant }
}

// The other half of day 13's parcel went to Mực. Late readers still get a photo.
export function replyFromMuc(c: Cat, day: number) {
  if (day < 14) return
  if (c.choices?.[13] === 0)
    return {
      scene: "light",
      text: "Nắng xuyên qua hạt thủy tinh. Mực vồ đốm sáng xanh, mở chân ra thì nó đã nằm trên… chân bên kia!",
    } as const
  if (c.choices?.[13] === 1)
    return {
      scene: "bell",
      text: "Mực khều chuông gọi bạn ăn. Cả trạm đã ăn xong, Mực vẫn ngồi chờ tiếng leng keng đáp lại.",
    } as const
  return {
    scene: "mail",
    text: "Mực tự mang thư ra cửa. Dấu răng ở góc phong bì là chữ ký của bé đấy!",
  } as const
}

export const secondMonth = [32, 44, 52]

// Keep the original enclosure even if a different photo goes on the wall later.
export function mailPhoto(c: Cat) {
  if (c.mailPhoto !== undefined)
    return c.mailPhoto && c.pairPhotos?.[c.mailPhoto] ? c.mailPhoto : undefined
  const frame = c.room?.frame
  return isPair(frame) && c.pairPhotos?.[frame] ? frame : pairPhotos(c).at(-1)
}

function secondMonthLetter(c: Cat, day: number) {
  const photo = mailPhoto(c)
  const name = c.name
  const picked = c.choices ?? {}
  const shelter = picked[30] === 0
  const card = photo ? "tấm ảnh “" + gamesWithMuc[photo].title + "”" : "tấm thiệp in hai dấu chân"
  const sign = picked[32] === 0 ? "chú cá đỏ" : picked[32] === 1 ? "chiếc lá xanh" : "dấu chân bé xíu"
  if (day === 32) {
    const detail = photo
      ? {
          playful: "“Cuộn len đâu rồi? Tớ chỉ nhớ lúc hai đứa nắm tay!”",
          timid: "“Tụi mình trốn kỹ thế mà vẫn quên giấu đuôi.”",
          close: "“Hôm ấy ai ngủ trước nhỉ?”",
          foodie: "“Tớ vẫn để dành nửa chiếc bánh cho cậu.”",
        }[photo]
      : "“Tớ in chân trái rồi. Chân bên phải để dành cho cậu.”"
    return story(
      "Mặt sau tấm thiệp",
      "Mực gửi " + card + ". " + detail + " " + name + " khều cây bút. Vẽ gì gửi lại nhỉ?",
      ["Vẽ cá đỏ", "Bạn vẽ cá. " + name + " quệt đuôi lên giấy, thêm một dải sóng dài đến tận mép thư."],
      [
        "Vẽ lá xanh",
        "Đúng lúc bạn vẽ xong, " + name + " tha một chiếc lá thật tới đặt cạnh. Giống hệt!",
      ],
    )
  }
  if (day === 44)
    return story(
      "Tiếng gõ bên kia cửa",
      (shelter ? "Ở trạm, Đốm" : "Bên nhà mới, Mực") +
        " cứ ngồi nhìn " +
        sign +
        " trên " +
        card +
        ". Ngoài cửa có một bé mèo nhút nhát. " +
        name +
        " sẽ chào bạn thế nào?",
      ["Gõ nhẹ hai tiếng", "Cộc, cộc. Sau một lúc lâu, bên kia cửa có hai tiếng cào khe khẽ."],
      [
        "Ngồi đợi bên cửa",
        "Bạn vừa kịp ngồi xuống thì một bàn chân trắng thò qua khe cửa. " +
          name +
          " đặt chân mình sát bên.",
      ],
    )
  const hello =
    picked[44] === 0
      ? "Cộc, cộc! Lần này bé mèo ngoài cửa chủ động gõ trước."
      : picked[44] === 1
        ? "Bàn chân trắng hôm nào giờ đã dám bước qua cửa."
        : "Mực vừa làm quen với một người bạn có bốn chân trắng."
  return story(
    "Một góc cho bạn mới",
    hello +
      " Mực gửi hai chiếc kẹp giấy gói trong mẩu thư có hình " +
      sign +
      ". Chọn một chiếc cho khung ảnh nhé.",
    [
      "Kẹp sao vàng",
      "Một ngôi sao đậu trên góc khung. " +
        name +
        " ngẩng đầu nhìn, đuôi cũng cong thành một chiếc móc.",
    ],
    ["Kẹp trái tim", "Bạn gắn tim lên khung ảnh. Chiếc còn lại sẽ theo thư về với bạn chân trắng."],
  )
}

export function storyFor(g: Game): Story | undefined {
  const c = g.cat
  if (!c?.signed || c.deadline || c.asleep || c.missed >= 2) return
  const day = age(g)
  return calendarStory(c, day) ?? paperLetter(c, day)
}

// Send these only on quiet days. Skipping a day never skips a chapter.
function paperLetter(c: Cat, day: number): Story | undefined {
  const b = c.boat
  if (!b?.photo || b.photo.day >= day) return
  const days = b.letters ?? []
  const i = days.at(-1) === day ? days.length - 1 : days.length
  if (i === 0) {
    const stamp = b.reply === "star" ? "ngôi sao" : "cá vàng"
    return {
      letter: 1,
      title: "Phong bì quẫy đuôi",
      text:
        "Một cái đuôi thò ra khỏi phong bì in hình " +
        stamp +
        ". Mực nhắn “Tớ gấp bạn này từ tờ giấy còn dư hôm đua thuyền. Cậu đặt tên cho nó nhé!”",
      choices: [
        [
          "Gọi là Bọt",
          "“Bọt ơi!” Vừa gọi một tiếng, " +
            c.name +
            " đã nhảy chồm lên. Bọt bay một vòng rồi đáp xuống đầu bạn.",
          "fish",
        ],
        [
          "Gọi là Vây",
          "Bạn vuốt phẳng chiếc vây bị gập. " + c.name + " khều nhẹ. Vây bơi ngược cả chiều gió!",
          "fish",
        ],
      ],
    }
  }
  const fish = fishName(c)
  if (i === 1)
    return {
      letter: 2,
      title: "Một chỗ bên mâm",
      text:
        "Đến bữa, " +
        c.name +
        " tha " +
        fish +
        " tới đặt cạnh tô. Mực viết sau chiếc đuôi “Cá giấy ăn gì nhỉ?”",
      choices: [
        [
          "Vẽ một tô hạt",
          "Bạn vẽ tô " +
            (c.taste?.favorite === "chicken" ? "hạt gà" : "hạt cá ngừ") +
            ". " +
            c.name +
            " tỉ mỉ đẩy một hạt thật vào giữa hình.",
          "food",
        ],
        [
          "Vẽ một con sóng",
          "Bạn vẽ gợn nước xanh. Một cái mũi ướt chạm vào giấy. Thế là có cả bong bóng!",
          "food",
        ],
      ],
    }
  if (i === 2) {
    const place = c.choices?.[days[1]] === 0 ? "bên tô hạt tí hon" : "trên con sóng xanh"
    const wish = b.photo.wish === "travel" ? "cùng đi thật xa" : "luôn có bạn ăn cùng"
    return {
      letter: 3,
      title: "Bức thư dài bằng hai căn nhà",
      text:
        "Mực gửi nửa tấm bản đồ. Đặt cạnh bức vẽ của bạn, con đường từ nhà Mực kết thúc ngay " +
        place +
        ". Còn nhớ điều ước “" +
        wish +
        "” không?",
      choices: [
        [
          "Nối hai mái nhà",
          "Bạn dán hai tờ giấy lại. Bên này là dấu chân " +
            c.name +
            ", bên kia là dấu chân Mực. Ở giữa là " +
            fish +
            ", bác đưa thư đầu tiên biết bơi.",
        ],
        [
          "Gấp thành thuyền",
          "Thuyền bản đồ có hai bến. " +
            c.name +
            " đẩy thuyền đến chân bạn. Trong khoang, " +
            fish +
            " đang chở về một sợi ria của Mực.",
        ],
      ],
    }
  }
}

function calendarStory(c: Cat, day: number): Story | undefined {
  if (secondMonth.includes(day)) return secondMonthLetter(c, day)
  const name = c.name
  const picked = c.choices ?? {}
  const nook = ["chiếc hộp cạnh kệ", "tấm khăn sọc"][picked[1]] ?? "góc ngủ"
  const sound = ["hai tiếng gõ nhẹ", "tiếng bạn ngân nga"][picked[2]] ?? "giọng bạn"
  const game = favouriteGame(c)?.toLowerCase() ?? "chơi trốn tìm"
  const letter = ["bản vẽ", "lá thư"][picked[4]] ?? "lời nhắn"
  const mark = ["mặt trời", "trăng khuyết"][picked[14]] ?? "dấu chân"
  const paperToy = picked[6] === 0 ? "chú cá giấy" : "ngôi sao giấy"
  switch (day) {
    case 1: {
      const start = [
        "Mưa đã tạnh. Chiếc hộp ướt ngoài hiên vẫn in hai dấu chân bé xíu.",
        "Cô ở trạm gửi theo một chiếc khăn có mùi quen. Một cái mũi hồng ló ra khỏi túi.",
        "Sau bốn ngày chờ đợi, bé cuối cùng cũng về nhà. Lần này chính bạn hồi hộp.",
      ][c.origin]
      return story(
        "Một góc của riêng mình",
        start + " " + name + " ngó quanh. Bạn muốn chuẩn bị chỗ nào cho bé?",
        [
          "Lót hộp bên kệ",
          "Bạn trải vải mềm vào hộp khô. Một cái tai thò lên, rồi cái thứ hai. Từ giờ, đây là pháo đài của " +
            name +
            ".",
        ],
        [
          "Trải khăn sọc",
          "Bạn trải khăn trong góc yên tĩnh rồi ngồi cách một quãng. " +
            name +
            " giẫm chân lên từng sọc vàng như thử phím đàn.",
        ],
      )
    }
    case 2:
      return story(
        "Mật hiệu về nhà",
        "Mỗi lần chìa khóa lách cách, " +
          name +
          " lại nép vào " +
          nook +
          ". Hai bạn cần một lời chào riêng.",
        ["Gõ nhẹ hai lần", "Cộc, cộc. Im lặng. Rồi từ dưới kệ vọng ra hai tiếng meo ngắn ngủn."],
        [
          "Ngân nga khe khẽ",
          "Bạn vừa ngân tới nốt thứ ba thì bé chen ngang bằng một tiếng meo dài hơn cả bài.",
        ],
      )
    case 3:
      return story(
        "Đường đua lúc ba giờ",
        "Ba giờ sáng, một vận động viên bốn chân vừa lập kỷ lục từ " +
          nook +
          " tới cửa. Hôm nay bạn chỉ đủ sức làm hai ca.",
        [
          "Chơi ngắn lúc tối",
          "Bạn dành vài phút trước giờ nghỉ để bé rình, đuổi rồi vồ trúng con mồi đồ chơi.",
          "play",
        ],
        [
          "Tìm hạt trong khay",
          "Bạn để dành vài hạt trong bữa thường ngày cho trò tìm kho báu. Cái chân trước đã sẵn sàng.",
          "food",
        ],
      )
    case 4:
      return story(
        "Phong bì dưới cửa",
        "Trạm cứu hộ nhắn tin. Một bé tam thể tên Mực cứ trốn sau thùng giấy. “Ngày đầu ở nhà, " +
          name +
          " đã làm quen thế nào?”",
        [
          "Vẽ góc trú",
          "Bạn vẽ " + nook + ". Ngay lúc ký tên, bé ngồi lên giấy, che mất một nửa bức tranh.",
        ],
        [
          "Viết về mật hiệu",
          "Bạn kể về " +
            sound +
            " và khoảng lặng chờ bé tự bước ra. Gấp thư xong thì phát hiện một sợi ria trên bàn.",
        ],
      )
    case 5:
      return story(
        "Chân săn tí hon",
        name +
          " rạp mình xuống, mông lắc qua lắc lại. Bên kia tấm thảm là một quả bóng vải và chiếc hộp mở hai đầu.",
        [
          "Lăn bóng vải",
          "Bé vồ trúng rồi đẩy bóng về phía bạn bằng mũi. Từ nay hai bạn có thể lăn bóng trong mục Chơi.",
          "play",
        ],
        [
          "Rình sau hộp",
          "Bạn lướt đồ chơi qua cửa hộp. Một bàn chân thò ra đón lõng. Mục Chơi có thêm trò rình sau hộp.",
          "play",
        ],
      )
    case 6:
      return story(
        "Mẩu giấy cuối cùng",
        "Gấp thư xong, bạn còn một mẩu giấy. " +
          name +
          " lấy chân giữ một góc, nghiêm túc như thể đang giúp bạn đo cho thẳng.",
        [
          "Gấp cá vàng",
          "Bạn vừa treo cá lên cửa sổ thì bé ngồi xuống dưới. Chắc bé đang đợi cá bơi qua lần nữa.",
        ],
        [
          "Gấp ngôi sao",
          "Ngôi sao giấy xoay nhẹ bên cửa sổ. " + name + " chạm thử vào cái bóng hình sao dưới sàn.",
        ],
      )
    case 7:
      return story(
        "Lá thư có vết răng",
        "Trạm gửi lại " +
          letter +
          ". Góc giấy bị gặm mất một miếng. Mực đã chịu bước ra! Bé đang ngó một món đồ chơi, nhưng chưa dám lại gần.",
        [
          "Kể trò của bé",
          "Bạn gửi cách " +
            game +
            ". Trong ảnh minh họa, chỉ có cái đuôi của " +
            name +
            " kịp lọt vào khung hình.",
        ],
        [
          "Gửi ảnh góc ngủ",
          "Bạn chụp " + nook + " từ tầm mắt mèo. Mặt sau bức ảnh ghi “Cứ từ từ, ở đây ai cũng đợi em.”",
        ],
      )
    case 8:
      return story(
        "Bữa sáng biến mất",
        "Mới quay đi rửa tay, tô đã trống. Bạn nghĩ ra một trò tìm hạt cho bữa sau, dùng chính phần ăn thường ngày của bé.",
        [
          "Dùng khay tìm hạt",
          "Bạn chia vài hạt vào các ô nông. " +
            name +
            " tìm ra ô cuối bằng cách… ngồi lên nó. Giờ ăn có thêm khay tìm hạt.",
          "food",
        ],
        [
          "Chia thành hai phần",
          "Hai chiếc đĩa nông, hai chỗ yên tĩnh. Bé đi một vòng kiểm tra cả hai rồi mới quyết định ăn đĩa bên trái.",
          "food",
        ],
      )
    case 9:
      return story(
        "Hai sợi ruy băng",
        (picked[6] === undefined
          ? "Mực gửi tặng một ngôi sao giấy để treo bên cửa sổ."
          : "Mực đã thấy " + paperToy + " trong ảnh bạn gửi.") +
          " Trong phong bì có hai sợi ruy băng. " +
          name +
          " chấm mũi vào từng chiếc nơ.",
        [
          "Thắt nơ đỏ",
          "Nơ đỏ vừa thắt xong, bé đã nghiêng đầu. Bạn nghiêng theo. Cả hai cùng soi bóng trong cửa kính.",
        ],
        [
          "Thắt nơ xanh",
          "Bạn buộc nơ xanh lên dây treo. Gió thổi, nơ khẽ rung. Cái đuôi dưới bậu cửa cũng đung đưa đúng nhịp.",
        ],
      )
    case 10:
      return story(
        "Khách ngoài hành lang",
        "Một người mang túi thư dừng trước cửa. " +
          name +
          " đứng khựng lại. Trong túi có thư trả lời của Mực.",
        [
          "Dùng mật hiệu",
          "Nghe " + sound + ", bé ló đầu ra. Người đưa thư thì thầm “À, ra hai đứa có mật khẩu.”",
        ],
        [
          "Đợi bé tự ra",
          "Bạn để phong bì cạnh " +
            nook +
            ". Khi hành lang yên ắng, một bàn chân chậm rãi kéo nó vào trong.",
        ],
      )
    case 11:
      return story(
        "Bộ ria của Mực",
        picked[7] === 0
          ? "Trong ảnh, Mực đang học " + game + ". Ngoài mép ảnh còn có ba sợi ria dài của một bạn khác."
          : "Trong ảnh, Mực ngủ ngon lành, ba sợi ria dài thò ra khỏi chiếc chăn. Trên áo bạn cũng đầy lông.",
        [
          "Chải lông cho bé",
          "Bạn đưa lược cho bé ngửi. " + name + " tự nghiêng má, chọn bên được chải trước.",
          "brush",
        ],
        [
          "Vẽ lại bộ ria",
          "Bạn thêm ba nét mực lên bức vẽ. " +
            name +
            " cọ má vào cổ tay bạn, biến nét cuối thành một vòng tròn.",
        ],
      )
    case 13: {
      const ribbon = picked[9] === undefined ? "" : picked[9] === 0 ? " thắt nơ đỏ" : " thắt nơ xanh"
      const gift = windowCharm(c)
        ? "Bên cửa sổ, " + paperToy + ribbon + " khẽ xoay."
        : "Mực gửi một ngôi sao giấy để treo bên cửa sổ."
      return story(
        "Bưu kiện có tiếng leng keng",
        gift +
          " Gói quà của Mực có một chiếc chuông và một hạt thủy tinh. Món nào sẽ ở lại với " +
          name +
          "? Món còn lại sẽ về trạm.",
        [
          "Giữ chuông nhỏ",
          "Leng keng! " +
            name +
            " chạy ra đón gió. Ở trạm, Mực đang đuổi theo vệt nắng xanh từ hạt thủy tinh.",
        ],
        [
          "Giữ hạt thủy tinh",
          "Một đốm sáng xanh đậu ngay trên mũi " +
            name +
            ". Trong đoạn phim trạm gửi, Mực vừa lắc chuông vừa gọi bạn ăn cùng.",
        ],
      )
    }
    case 14:
      return story(
        "Bưu điện bên cửa sổ",
        "Bậu cửa sổ thành bưu điện rồi! Thư hồi âm sẽ mang dấu gì nhỉ?",
        [
          "Dấu mặt trời",
          "Một tấm thiệp vàng được dựng cạnh chậu cây. Bé thử đẩy nó xuống, còn bạn dựng lên. Bưu điện chính thức mở cửa!",
        ],
        [
          "Dấu trăng khuyết",
          "Tấm thiệp xanh cạnh chậu cây in một vầng trăng nhỏ. Ca trực đêm thuộc về " + name + ".",
        ],
      )
    case 16:
      return story(
        "Dấu bưu điện đầu tiên",
        Object.keys(c.pairPhotos ?? {}).length
          ? "Cô ở trạm vừa xem ảnh đôi trong album. Cô muốn treo ảnh hai đứa ở lối vào. Gửi thêm một tấm nhé?"
          : "Có một bức ảnh nằm sau tấm thiệp hình " +
              mark +
              ". Mực và " +
              name +
              " đều có thói quen nghiêng đầu khi nghe gọi. Cô ở trạm muốn xin một tấm ảnh đôi.",
        [
          "Ghép ảnh hai bé",
          "Hai cái đầu nghiêng về hai phía, trông y như một đôi ngoặc đơn. Cô ở trạm treo bức ảnh ngay lối vào.",
        ],
        [
          "Vẽ chân dung",
          "Bạn vẽ hai cặp tai dưới một mái hiên. Cô ở trạm đặt bức vẽ ngay cửa, kèm dòng chữ “Bạn qua thư của Mực”.",
        ],
      )
    case 18:
      return story(
        "Ai trực bưu điện?",
        "Cuối tuần nhà có giỗ. Mực sắp gửi tin quan trọng. Ai sẽ ở nhà thay nước, dọn cát và nhận thư?",
        [
          "Nhờ người trông",
          "Bạn ghi lại giờ ăn và mật hiệu của bé. Chọn số ngày rồi xác nhận thuê người trông từ ngày mai.",
          "sitter",
        ],
        ["Ở lại với bé", "Bạn gọi video về nhà. Cả nhà chỉ kịp thấy một cái mũi hồng lấp kín màn hình."],
      )
    case 21:
      return story(
        "Một nhà đang đợi",
        "Mực sắp về nhà mới! " +
          (picked[16] === 0
            ? "Có người đã dừng lại xem ảnh hai bé ở cửa trạm."
            : picked[16] === 1
              ? "Bức vẽ hai đôi tai đã khiến một gia đình dừng chân."
              : "Trạm vừa gửi tin.") +
          " Họ muốn xin một mẹo cho tối đầu tiên.",
        [
          "Vẽ sơ đồ căn phòng",
          "Trên giấy có chỗ trốn, chỗ uống nước và khay cát đặt riêng. Bên cạnh " +
            nook +
            " bạn vẽ thêm một trái tim.",
        ],
        [
          "Gửi lời chào",
          "Bạn kể chuyện " + sound + ". Cuối thư bạn viết “Hãy để Mực tự chọn lúc tiến lại gần.”",
        ],
      )
    case 25:
      return story(
        "Đêm trước chuyến đi",
        "Nhà mới của Mực vừa gửi " +
          (picked[21] === 0 ? "ảnh một góc phòng giống hệt bản vẽ" : "đoạn ghi âm lời chào của cả nhà") +
          ". Trạm nhờ hai bạn chọn quà chia tay.",
        [
          "Tặng quả bóng vải",
          "Bạn chọn quả bóng lớn, mềm, dành cho những buổi chơi cùng người nhà. Trên hộp là hình " +
            mark +
            ".",
        ],
        [
          "Tặng khăn quen",
          "Cô ở trạm gấp chiếc khăn Mực vẫn nằm lên. Bạn đính tấm thiệp hình " +
            mark +
            " bên ngoài túi.",
        ],
      )
    case 28:
      return story(
        "Lại một tối mưa",
        "Mưa rơi như đêm đầu tiên. Từ nhà mới, Mực gửi bức ảnh " +
          (picked[25] === 0
            ? "một quả bóng nằm gọn giữa hai chân trước."
            : "một cái tai nhô lên khỏi tấm khăn.") +
          " Ngoài cửa có tiếng gõ.",
        [
          "Mở thư ngay",
          "“Mực đã ngủ trên chân mình.” Chỉ một dòng. Đọc xong, bạn thấy chân mình cũng nặng trĩu.",
        ],
        [
          "Đọc cho bé nghe",
          "Đến chữ “nhà”, " + name + " dụi trán vào tay bạn. Mực cũng có một nơi để về rồi.",
        ],
      )
    case 30:
      return story(
        "Địa chỉ người gửi",
        "Một tháng trước, " +
          name +
          " chỉ dám nhìn bạn từ " +
          nook +
          ". Giờ mỗi khi nghe " +
          sound +
          ", bé lại ra ngồi ngay cửa. Trạm gửi một cuốn sổ trắng.",
        [
          "Làm sổ thư cho trạm",
          "Trang đầu là câu chuyện của Mực. Trang sau, " +
            name +
            " đã đặt sẵn một bàn chân. Những lá thư sau này sẽ kể chuyện các bé mới.",
        ],
        [
          "Làm sổ của hai đứa",
          "Bạn viết “Ngày đầu tiên ở nhà” rồi vẽ " +
            nook +
            ". Những lá thư sau này sẽ kể về những điều nhỏ chỉ hai bạn biết.",
        ],
      )
  }
  if (day <= 30) return
  const friend = ["Đốm", "Bí", "Cà Rốt", "Mơ"][(Math.floor(day / 30) - 1) % 4]
  const shelter = picked[30] === 0
  switch (day % 30) {
    case 3:
      return story(
        "Ca trực lúc ba giờ",
        name + " chạy vòng quanh nhà lúc nửa đêm. Bạn ngáp dài, hôm nay chỉ làm hai ca được thôi.",
        ["Rủ bé chơi", "Bé rủ bạn " + game + " bằng cách ngồi chờ giữa thảm.", "play"],
        [
          "Đổi chỗ đồ chơi",
          "Bạn cất món cũ và lấy món khác cho lần chơi cùng nhau tiếp theo. Bé ngửi chiếc hộp rỗng rất lâu.",
        ],
      )
    case 6:
      return story(
        shelter ? "Thư của " + friend : "Trang sổ mùa này",
        (shelter ? friend + " vừa tới trạm. " : "Mực nhắn hỏi thăm. ") +
          "Có ai muốn biết sở thích kỳ lạ nhất của " +
          name +
          " không?",
        [
          "Kể chuyện giờ ăn",
          "Bạn vẽ cái đuôi dựng lên mỗi khi tới giờ ăn. Mép giấy có thêm vài dấu chân.",
          "food",
        ],
        [
          "Kể chuyện giờ chơi",
          "Bạn kể về lần " + game + " mà cả hai cùng giật mình vì tiếng hắt hơi của chính bạn.",
          "play",
        ],
      )
    case 11:
      return story(
        "Thư hồi âm",
        (shelter ? friend : "Mực") +
          " gửi một tấm ảnh " +
          (picked[day - 5] === 0 ? "bên tô thức ăn" : "cùng món đồ chơi yêu thích") +
          ". Đến lượt hai bạn rồi.",
        ["Chụp cận cảnh", "Ảnh nét căng. Đếm được từng sợi ria, nhưng không thấy đôi tai."],
        ["Chụp cả phòng", "Bạn phải nhìn lại đến lần thứ ba mới thấy cái đuôi sau " + nook + "."],
      )
    case 18:
      return story(
        "Ngày đổi ca",
        "Bạn có lịch đi xa. Trên tờ hướng dẫn chăm " + name + " vẫn còn dấu " + mark + ".",
        ["Tìm người trông", "Bạn kiểm tra lại lịch trước khi đặt người chăm từ ngày mai.", "sitter"],
        ["Đổi lịch hẹn", "Bạn đổi ca với đồng nghiệp. Tối nay cả hai cùng trực bưu điện."],
      )
    case 25:
      return story(
        "Bức ảnh cuối tháng",
        "Bạn đang chọn ảnh " +
          (shelter ? "cho góc của " + friend + " ở trạm." : "để dán vào sổ của hai đứa."),
        [
          "Chọn ảnh vờn bóng",
          "Tấm ảnh hơi nhòe. Nhìn lâu mới nhận ra cả bốn chân đều đang ở trên không.",
        ],
        ["Chọn ảnh ngủ", "Tờ giấy còn ấm. " + name + " vừa ngủ quên trên chính tấm hình mình đang ngủ."],
      )
  }
}

export function answerStory(g: Game, choice: 0 | 1) {
  const c = g.cat
  if (!c || c.eventDone === g.day) return
  const chapter = storyFor(g)
  if (!chapter) return
  const [label, result] = chapter.choices[choice]
  if (chapter.letter && c.boat) (c.boat.letters ??= []).push(age(g))
  if (secondMonth.includes(age(g)) && c.mailPhoto === undefined) c.mailPhoto = mailPhoto(c) ?? null
  c.eventDone = g.day
  ;(c.choices ??= {})[age(g)] = choice
  log(g, chapter.title + " • " + label + ". " + result)
}
