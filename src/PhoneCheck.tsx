import { useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react"
import { adopt, advance, afterExercise, care, leave, newGame, treasures } from "./game"
import {
  Bell,
  BookHeart,
  Camera,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CloudMoonRain,
  Heart,
  MoonStar,
  PawPrint,
  Timer,
  Wand,
} from "./icons"
import { measurePhone, type Reading } from "./phoneMeter"
import { plantSeed, water } from "./gardenGame"
import { greetGuest, takePhoto } from "./gardenVisit"
import { catFrame, drawCat } from "./pixels"
import { newMatch } from "./match"
import { readLetter, stampJob } from "./regulars"
import { finishPlaydate, invite, preferences } from "./playdateGame"
import { discover, packGift, visits } from "./visitGame"
import { stringFlags, hangGift, takeGroupPhoto } from "./fairGame"
import { collectStall, deliver, flip, golden, mould, openStall, order, pour } from "./stall"
import { visitRoom } from "./room"
import { feedSnack, inviteMuc } from "./flavor"
import { launchBoat, wave, readBoat, sendDrawing, paddle, lightLantern } from "./boatGame"
import { chooseShift } from "./shift"
import { saveGame, trialKey, type Panel } from "./save"
import "./phone.css"

const scenes = {
  nap: {
    title: "Bé tìm chỗ nghỉ",
    icon: CloudMoonRain,
    hint: "Đợi bé giẫm chân trong giỏ rồi chạm bé. Kéo khăn vào giỏ hoặc đặt gối lên thảm.",
  },
  guide: {
    title: "Bé dẫn đường",
    icon: PawPrint,
    hint: "Chờ bé tới tô đỏ. Chạm tô, cho ăn rồi đóng bảng. Tô xanh là lúc bé muốn uống.",
  },
  nudge: {
    title: "Bé chuyền bóng",
    icon: Heart,
    hint: "Chờ bé đẩy bóng tới. Nắm giữa đường rồi hất lại hoặc chạm bóng để chuyền.",
  },
  expressions: {
    title: "Nhìn bé, đoán ý",
    icon: PawPrint,
    hint: "Xem bé rũ tai, ngáp và giơ chân xin ăn. Chạm Sạch, Bụng rồi Khỏe để chăm bé.",
  },
  trayFull: {
    title: "Bé tìm khay cát",
    icon: PawPrint,
    hint: "Nhìn giọt mồ hôi trên má bé. Xúc một cục, đóng bảng rồi dọn nốt hai cục còn lại.",
  },
  trayUrgent: {
    title: "Bé cần đi gấp",
    icon: PawPrint,
    hint: "Bé nhăn mặt, cào cạnh khay. Dọn ngay hoặc chờ 15 giây trong phòng rồi giúp bé lau sàn.",
  },
  appetite: {
    title: "Trước bữa thứ hai",
    icon: Timer,
    hint: "Chờ khoảng 30 giây để bé gọi ăn. Cho ăn, thay nước rồi nhìn mực nước dâng lên.",
  },
  print: {
    title: "Bưu thiếp sau buổi diễn",
    icon: Camera,
    hint: "Chọn cảnh cùng Vá, lưu vào Album, đổi cảnh rồi tải bưu thiếp.",
  },
  theatre: {
    title: "Trăng rơi xuống ao",
    icon: MoonStar,
    hint: "Kéo bóng thỏ cho khớp hình nhạt. Thử thả hụt, xoay máy rồi chọn đèn cho bé.",
  },
  encore: {
    title: "Đôi tai sau màn",
    icon: PawPrint,
    hint: "Tìm bóng của Vá rồi xem ngôi sao trên đèn khi bé đi ngủ.",
  },
  meetVa: {
    title: "Cú đẩy thứ hai",
    icon: PawPrint,
    hint: "Tìm sợi len xanh, dọn chỗ cho Vá rồi ghép thảm.",
  },
  rugOrder: {
    title: "Xưởng vá thảm",
    icon: BriefcaseBusiness,
    hint: "Xoay miếng vá, luồn chỉ và thử nghỉ giữa ca.",
  },
  openSound: {
    title: "Đo mở Nhà · bật loa",
    icon: Timer,
    hint: "Chạm Nhà ngay, đóng rồi mở lại. Đừng đổi loa trong lượt đo.",
  },
  openMuted: {
    title: "Đo mở Nhà · tắt loa",
    icon: Timer,
    hint: "Chạm Nhà, đóng rồi mở lại. So hai lần trong Kết quả.",
  },
  tossMat: {
    title: "Hất bóng trên thảm",
    icon: Wand,
    hint: "Kéo quả bóng bên chân bé, hất nhẹ rồi thử hất mạnh.",
  },
  seniorCat: {
    title: "Bé lớn tuổi",
    icon: Heart,
    hint: "So giọng và ria của bé với mèo con. Cân rồi chải lông.",
  },
  streetTrip: {
    title: "Một vòng khu phố",
    icon: Camera,
    hint: "Nhặt thư giúp Đốm rồi ghé công viên và tiệm cá.",
  },
  tinyShop: {
    title: "Hai thợ gói quà",
    icon: BriefcaseBusiness,
    hint: "Chọn đồ trưng bày rồi về tiệm nhờ bé phụ gói.",
  },
  candle: { title: "Sinh nhật đầu tiên", icon: Camera, hint: "Tặng bánh, lưu ảnh và lật về dịp trước." },
  frontBell: {
    title: "Chiếc chuông mất tích",
    icon: Bell,
    hint: "Nối sợi dây rồi chọn cách tìm chuông.",
  },
  cuddleTime: {
    title: "Hai bé trú mưa",
    icon: Heart,
    hint: "Chuyền bóng, giận dỗi, làm hòa rồi ngủ chung gối.",
  },
  calmStorm: { title: "Tiếng sấm đầu mùa", icon: MoonStar, hint: "Dựng chỗ trú rồi ngồi bên bé." },
  roomPlan: {
    title: "Sắp xếp phòng khách",
    icon: PawPrint,
    hint: "Đổi giấy dán tường, kéo giỏ và lăn bóng trên sàn.",
  },
  giftStore: {
    title: "Tiệm gói quà",
    icon: BriefcaseBusiness,
    hint: "Chọn ba món theo đơn của vị khách đặc biệt.",
  },
  littleKey: {
    title: "Chiếc chìa khóa thứ ba",
    icon: BookHeart,
    hint: "Lần theo dấu vết từ rạp bóng của Mực.",
  },
  mealCompanion: { title: "Ăn ké một hạt", icon: Heart, hint: "Cho bé ăn rồi xem Nếp có tới không." },
  rollPaper: {
    title: "Cuộn giấy trốn chạy",
    icon: PawPrint,
    hint: "Kéo giấy về giỏ, thử đổi hướng và thả hụt.",
  },
  tinyCamp: {
    title: "Căn cứ bí mật",
    icon: BookHeart,
    hint: "Căng khăn rồi kê thêm chiếc gối cho hai bé.",
  },
  housemates: { title: "Bạn cùng nhà", icon: Heart, hint: "Chăm Nếp, chọn thêm bạn và thử kẹp tóc." },
  hill: { title: "Dã ngoại trên đồi", icon: Camera, hint: "Soi dấu chân, thả diều rồi treo chuông." },
  snowParty: { title: "Đêm tuyết đầu mùa", icon: MoonStar, hint: "Lăn cầu tuyết và quấn khăn." },
  paperMail: {
    title: "Cá giấy đưa thư",
    icon: BookHeart,
    hint: "Mở phong bì của Mực, đặt tên chú cá rồi tìm chú trong đàn cá giấy.",
  },
  listen: {
    title: "Nghe tim bé",
    icon: Heart,
    hint: "Áp ống nghe vào ngực bé, đi khám rồi mang nước và hạt tới. Nghe tim miễn phí.",
  },
  fish: {
    title: "Vồ cá giấy",
    icon: PawPrint,
    hint: "Tìm cá có hai sọc trắng giữa đàn cá giấy. Thử chạm, tạm dừng và xoay máy.",
  },
  boat: {
    title: "Thuyền giấy của Mực",
    icon: BookHeart,
    hint: "Thả thuyền từ ghế gỗ xuống chậu, vuốt nước sang phải rồi mở thư và gửi hình cho Mực.",
  },
  regatta: {
    title: "Đua thuyền cùng Mực",
    icon: Timer,
    hint: "Bấm Chèo khi phao chạm vạch xanh. Sau năm nhịp có thể đua lại hoặc đi thả đèn.",
  },
  lantern: {
    title: "Đêm hoa đăng",
    icon: Camera,
    hint: "Chọn điều ước, kéo đèn xuống nước rồi lưu ảnh hai bé.",
  },
  windowLunch: {
    title: "Bữa trưa bên cửa sổ",
    icon: PawPrint,
    hint: "Cam thích cá ngừ. Chọn một vị cho Mực rồi trượt tô xanh sang phải. Thử cả hai vị ở hai lượt.",
  },
  tasting: {
    title: "Món tủ của bé",
    icon: PawPrint,
    hint: "Bé đã thử cá ngừ. Chọn thịt gà, kéo muỗng đến tô đỏ rồi thay nước. Mở Nhật ký xem bé thích vị nào.",
  },
  lunch: {
    title: "Bữa thứ hai",
    icon: PawPrint,
    hint: "Bé vừa chạy chơi về. Kéo bình nước và muỗng hạt tới từng tô rồi chơi bóng để mở bữa thứ ba.",
  },
  curtain: {
    title: "Vệt nắng trên thảm",
    icon: CloudMoonRain,
    hint: "Trượt rèm sang phải, thử đổi hướng và thả tay. Ngắm mưa rồi thử đón nắng cùng bé.",
  },
  blanket: {
    title: "Góc nghỉ · Giỏ ấm",
    icon: MoonStar,
    hint: "Bé vừa đi khám về. Kéo khăn vào giỏ cá voi và chờ bé ngửi khăn rồi nép vào giỏ.",
  },
  pillow: {
    title: "Góc nghỉ · Gối mềm",
    icon: PawPrint,
    hint: "Bé đã hết dỗi. Kéo gối đến thảm cúc để bé dụi má và nằm xuống.",
  },
  wetFloor: {
    title: "Bé ốm · Vũng tè",
    icon: PawPrint,
    hint: "Chạm vũng tè cạnh thảm, kéo khăn thấm rồi lau khô. Thử khám cho bé khi hết xu.",
  },
  dirtyFloor: {
    title: "Bé dỗi · Dọn phân",
    icon: PawPrint,
    hint: "Chạm cạnh chân tủ. Kéo xẻng hốt phân, đưa vào túi rồi lau sàn. Kiểm tra khay và dỗ bé nhé!",
  },
  recipes: {
    title: "Sổ bánh của bé",
    icon: BookHeart,
    hint: "Đọc lời nhắn của Đậu và Mít. Kéo khuôn rồi thêm món trang trí vào đĩa. Lật thẻ để đọc lại chuyện.",
  },
  boxes: {
    title: "Đoán chiếc hộp",
    icon: PawPrint,
    hint: "Dõi theo bé qua ba chiếc hộp giống nhau. Đoán đúng hai lượt để tăng tốc.",
  },
  stall: {
    title: "Quầy bánh chợ đêm",
    icon: BriefcaseBusiness,
    hint: "Chọn khuôn, rót bột và lật khi bánh vàng. Giao đủ ba bánh cho Đậu và Mít.",
  },
  fair: {
    title: "Ngày hội khu phố",
    icon: Camera,
    hint: "Cùng Đậu và Mít kéo dây cờ, treo quà hai bên rồi chụp ảnh cả ba bé.",
  },
  outing: {
    title: "Sang nhà Đậu",
    icon: PawPrint,
    hint: "Kéo quà vào túi rồi cùng Đậu lần theo sợi len để tìm chiếc chăn thất lạc.",
  },
  houses: {
    title: "Sáu lời mời",
    icon: BookHeart,
    hint: "Chọn một bạn trong sổ, ghé nhà bạn ấy rồi xem ảnh chuyến đi trong Album.",
  },
  yarn: {
    title: "Bóng len trên thảm",
    icon: PawPrint,
    hint: "Chạm ba lần vào cuộn len. Xem bóng lăn đến chân bé rồi lăn ngược về.",
  },
  playdate: {
    title: "Tép đến chơi nhà",
    icon: BookHeart,
    hint: "Đọc lời nhắn, kéo món Tép thích đến gần bạn rồi xem ảnh đôi trong Album.",
  },
  cafe: {
    title: "Tép ghé quán",
    icon: BriefcaseBusiness,
    hint: "Đón Tép từ trạm cứu hộ, phục vụ món quen rồi nhận lương. Vào Nhật ký xem thư mới.",
  },
  regulars: {
    title: "Khách quen của bé",
    icon: BookHeart,
    hint: "Mở thư của từng bạn, chọn một trong sáu kỷ vật rồi về phòng xem trên tủ.",
  },
  work: {
    title: "Làm thêm · Sáu công việc",
    icon: BriefcaseBusiness,
    hint: "Kéo món lên đĩa, chà bọt hoặc lái xe giao pate. Thử tạm nghỉ rồi tiếp tục.",
  },
  steps: {
    title: "Nhảy đệm",
    icon: PawPrint,
    hint: "Nhớ thứ tự bé nhảy. Chạm đệm đầu, xem lại, xoay máy rồi chạm tiếp.",
  },
  ball: {
    title: "Chuyền bóng",
    icon: PawPrint,
    hint: "Giữ cuộn len, kéo sang bên rồi thả. Thử lăn chậm và vuốt nhanh.",
  },
  care: {
    title: "Giờ ăn của bé",
    icon: PawPrint,
    hint: "Kéo túi hạt và bình nước đến đúng tô. Sau đó thử chải lông và xúc cát.",
  },
  gardenMail: {
    title: "Thư mời từ khu vườn",
    icon: BookHeart,
    hint: "Chạm phong bì, chọn một món quà từ Mực rồi treo lên bậu cửa.",
  },
  journey: {
    title: "Hành trình của bé",
    icon: BookHeart,
    hint: "Chạm một mốc khóa để xem gợi ý, rồi trở về Hôm nay và tìm tiếp dấu chân Mực.",
  },
  butterfly: {
    title: "Khách ghé vườn · Bướm Mơ",
    icon: Camera,
    hint: "Mời bướm đậu trên đầu bé hoặc trên hoa. Chụp ảnh rồi về với bé.",
  },
  sparrow: {
    title: "Khách ghé vườn · Sẻ Nâu",
    icon: Camera,
    hint: "Chạm sẻ, chọn chỗ đậu rồi thử đổi chỗ. Chụp ảnh để lưu vào Album.",
  },
  garden: {
    title: "Vườn sao · Gieo hạt",
    icon: MoonStar,
    hint: "Chọn chậu, gieo hạt rồi hứng ba giọt sương. Về với bé để xem kết quả.",
  },
  bloom: {
    title: "Vườn sao · Hoa nở",
    icon: PawPrint,
    hint: "Hứng sương trên lá để hoa nở. Thử xoay máy và chạm vào bé.",
  },
  fishDream: {
    title: "Mơ cùng bé · Cá bông",
    icon: MoonStar,
    hint: "Chọn sao hoặc mây, thả cá lên trăng. Bấm Ngủ ngon rồi xem kết quả.",
  },
  pawDream: {
    title: "Mơ cùng bé · Gối trái tim",
    icon: PawPrint,
    hint: "Thắp hai dấu chân, chạm trái tim và xoay máy. Bấm Ngủ ngon rồi xem kết quả.",
  },
  trail: {
    title: "Theo dấu chân Mực",
    icon: PawPrint,
    hint: "Bấm Đánh hơi, tìm ba dấu xanh rồi mở quà. Thử xoay máy giữa lúc bé chạy.",
  },
  postcard: {
    title: "Bưu thiếp từ khu phố",
    icon: BookHeart,
    hint: "Lật bưu thiếp, chọn màu dấu chân rồi chạm lại vào tranh. Thử lưu bưu thiếp.",
  },
  neighbors: {
    title: "Bạn bên cửa sổ",
    icon: PawPrint,
    hint: "Gọi Mây, chọn vật trang trí rồi lật xem lần gặp trước. Đóng bảng để xem kết quả.",
  },
  decor: {
    title: "Góc riêng của bé",
    icon: MoonStar,
    hint: "Thử vài mẫu, đặt giỏ cá voi rồi đợi bé chui vào giỏ. Chạm “Kết quả” khi bé nằm xuống.",
  },
  training: {
    title: "Dạy bé đập tay",
    icon: PawPrint,
    hint: "Chạm vào tranh, mở “Bí mật ngày mưa” rồi đập tay với bé. Đóng bảng để xem kết quả.",
  },
  rain: {
    title: "Mưa và tiếng mèo",
    icon: CloudMoonRain,
    hint: "Chạm “Meo…”, đổi ứng dụng rồi quay lại. Lắng nghe tiếng mưa và tiếng mèo.",
  },
  bell: {
    title: "Tiếng chuông",
    icon: Bell,
    hint: "Rung chuông, đổi ứng dụng rồi thử lại. Đóng cửa sổ để xem kết quả.",
  },
  wand: {
    title: "Cần câu mèo",
    icon: Wand,
    hint: "Bắt đầu rồi chạm luân phiên hai bên 6 lần. Xoay ngang và chơi tiếp.",
  },
  album: {
    title: "Ảnh từ nhà mới",
    icon: Camera,
    hint: "Chạm “Ảnh mới nhất”, lật ảnh và đổi tuần. Đóng album để xem kết quả.",
  },
}
type Scene = keyof typeof scenes

// Use the real save path in a different storage area, even when switching to a trial.
function prepare(scene: Scene) {
  const g = newGame()
  const panels: Panel[] = []
  if (scene === "album") {
    adopt(g, 0, "Bắp")
    const old = g.cat!
    old.choices = { 1: 1, 6: 0, 9: 1, 13: 1, 52: 1 }
    old.gifts = [...treasures]
    old.habits = ["playful", "playful"]
    old.pairPhotos = { close: 25 }
    old.room = { photos: { butterfly: 5 }, frame: "close", explored: [] }
    g.day = 56
    leave(g, "home", "Cô Lan")
    advance(g, 59)
    panels.push("book")
  }
  if (scene !== "rain") {
    adopt(g, 0, "Cam")
    const c = g.cat!
    if (scene !== "album") g.day = 3
    const lead = scene === "guide" || scene === "nudge" || scene === "nap"
    if (lead) g.day = 10
    if (scene === "theatre") {
      g.day = 10
      c.house = { look: "bow" }
      panels.push("play", "games", "theatre")
    }
    if (scene === "windowLunch" || scene === "expressions" || scene === "appetite") g.day = 10
    if (scene === "openSound" || scene === "openMuted") {
      g.day = 10
      g.mute = scene === "openMuted"
      c.house = { page: "prank", prank: 2 }
    }
    if (scene === "rugOrder") {
      c.house = { mend: { turn: 2, color: 1, stitch: 0 } }
      panels.push("work", "tailor")
    }
    const sailing =
      scene === "boat" || scene === "regatta" || scene === "lantern" || scene === "paperMail"
    if (sailing) g.day = 10
    if (scene === "neighbors") {
      g.day = 10
      c.neighbors = [{ day: 7, answer: 1 }]
      panels.push("neighbors")
    }
    const visiting = scene === "butterfly" || scene === "sparrow" || scene === "gardenMail"
    const gardening = scene === "garden" || scene === "bloom" || visiting
    const dreaming = scene === "fishDream" || scene === "pawDream" || gardening
    if (scene === "postcard" || scene === "trail" || scene === "journey" || dreaming) {
      g.day = 17
      c.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: 7 + i, answer }))
      if (scene === "trail") c.postcard = { read: 16, reply: { day: 17, ink: "blue" } }
      if (dreaming) {
        c.postcard = {
          read: 16,
          reply: { day: 17, ink: scene === "fishDream" || scene === "garden" ? "blue" : "red" },
          trail: { step: 3, opened: 17 },
        }
        panels.push(gardening ? "garden" : "dream")
      } else if (scene === "journey") {
        c.postcard = { read: 16, reply: { day: 17, ink: "blue" }, trail: { step: 1 } }
        panels.push("book", "journey")
      } else panels.push(scene)
    }
    if (scene === "trayUrgent") g.day = 6
    c.arrival = 1
    const atFair = scene === "fair" || scene === "stall" || scene === "recipes"
    c.coat = atFair ? "ginger" : scene === "theatre" ? "tuxedo" : "calico"
    c.greeted = c.eventDone = g.day
    if (scene === "listen") {
      c.missed = 3
      panels.push("vet")
    } else if (scene === "blanket" || scene === "pillow") {
      const shy = scene === "blanket"
      c.missed = shy ? 3 : 2
      c.habits = shy ? ["timid", "timid"] : ["close", "close"]
      c.coat = shy ? "calico" : "ginger"
      g.decor = { basket: "whale", rug: "daisy", owned: ["whale", "daisy"] }
      care(g, shy ? "health" : "treat")
      panels.push("rest")
    } else if (scene === "trayFull") {
      for (const task of ["food", "water", "health"] as const) care(g, task)
    } else if (scene === "trayUrgent") {
      c.missed = 2
    } else if (scene === "wetFloor" || scene === "dirtyFloor") {
      const sick = scene === "wetFloor"
      c.missed = sick ? 3 : 2
      if (sick) g.coins = 0
      else c.items.pate = 1
      c.floor = { day: g.day, step: "fresh", kind: sick ? "pee" : "poop", spot: sick ? "rug" : "drawer" }
    } else if (lead) {
      if (scene !== "nap") care(g, "health")
      care(g, "litter")
      if (scene === "nudge" || scene === "nap") {
        care(g, "food")
        care(g, "water")
      }
    } else if (scene !== "care" && scene !== "expressions")
      for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
    if (dreaming) {
      c.asleep = true
      if (gardening) {
        c.dream = { night: 17, first: scene === "sparrow" ? 1 : 0, step: 3 }
        advance(g, 1)
        if (scene === "bloom" || visiting) {
          const flower = scene === "sparrow" ? "paw" : "heart"
          plantSeed(g, flower, "sea")
          for (const drop of [1, 2, 4] as const) water(g, flower, "soil", drop)
          c.sitterFrom = c.sitterUntil = g.day
          advance(g, 1)
          if (visiting) for (const drop of [1, 2, 4] as const) water(g, flower, "bud", drop)
          if (scene === "gardenMail") {
            greetGuest(g, flower, "head")
            takePhoto(g, flower, "head")
          }
        }
        c.greeted = c.eventDone = g.day
      }
    }
    c.bond = c.stamps = g.day
    if (scene === "expressions" || scene === "nap") c.bond = c.stamps = 0
    if (scene === "appetite") c.nextMealAt = Date.now() + 20000
    if (scene === "bell") panels.push("play")
    if (scene === "work") panels.push("work")
    if (scene === "outing" || scene === "houses" || atFair) {
      for (const job of scene === "outing" ? [1] : atFair ? [1, 3] : [0, 1, 2, 3, 4, 5]) {
        stampJob(g, job)
        stampJob(g, 0, job)
        readLetter(g, job)
        invite(g, job)
        finishPlaydate(g, preferences[job].favorite)
        if (atFair) {
          packGift(g, job === 1 ? "star" : "flower")
          for (const [spot] of visits[job].clues) discover(g, spot)
        }
      }
      if (scene === "stall" || scene === "recipes") {
        stringFlags(g, [1, 3])
        hangGift(g, 1, false)
        hangGift(g, 3, true)
        takeGroupPhoto(g)
        openStall(g)
        if (scene === "recipes") {
          const stall = g.stall!
          for (let i = 0; i < 3; i++) {
            const { shape, side } = order(stall)
            mould(stall, shape)
            pour(stall)
            flip(stall, golden)
            deliver(stall, side)
          }
          collectStall(g)
          panels.push("book", "recipes")
        } else panels.push("work")
      } else panels.push("book", scene === "fair" ? "fair" : "regulars")
      if (scene === "outing") panels.push("outing")
    }
    if (scene === "yarn") {
      visitRoom(g, "toy")
      panels.push("explore")
    }
    if (scene === "playdate") {
      stampJob(g, 5)
      stampJob(g, 0, 5)
      readLetter(g, 5)
      invite(g, 5)
      panels.push("book", "regulars", "playdate")
    }
    if (scene === "cafe") {
      stampJob(g, 5)
      readLetter(g, 5)
      chooseShift(g, 0)
      panels.push("work")
    }
    if (scene === "regulars") {
      for (const job of [5, 0, 1, 2, 3, 4]) stampJob(g, job)
      panels.push("book", "regulars")
    }
    if (scene === "care") panels.push("food")
    if (sailing) {
      c.coat = scene === "regatta" ? "tuxedo" : "ginger"
      c.taste = { first: "tuna", favorite: "tuna", found: 7 }
      c.lunch = { flavor: "tuna", slide: 100, day: 9 }
      if (scene !== "boat") {
        launchBoat(g)
        wave(g, 50)
        wave(g, 50)
        readBoat(g)
        sendDrawing(g, "star")
        if (scene === "lantern" || scene === "paperMail") for (let i = 0; i < 5; i++) paddle(g, i, 2)
      }
      if (scene === "paperMail") {
        lightLantern(g, "travel")
        g.day = c.greeted = 12
        panels.push("story")
      } else panels.push(scene)
    }
    if (scene === "windowLunch") {
      c.coat = "ginger"
      c.taste = { first: "tuna", favorite: "tuna", found: 7 }
      afterExercise(c)
      feedSnack(g, 2)
      care(g, "water")
      inviteMuc(g)
      panels.push("food", "lunch")
    }
    if (scene === "tasting") {
      afterExercise(c)
      feedSnack(g, 2)
      care(g, "water")
      afterExercise(c)
      panels.push("food")
    }
    if (scene === "lunch") {
      afterExercise(c)
      panels.push("food")
    }
    if (scene === "curtain") {
      visitRoom(g, "window")
      c.rest = "pillow"
      g.decor = { rug: "daisy", basket: "whale", owned: ["daisy", "whale"] }
      panels.push("explore", "curtain")
    }
    if (scene === "training") panels.push("play", "training")
    if (
      scene === "tinyCamp" ||
      scene === "housemates" ||
      scene === "rollPaper" ||
      scene === "hill" ||
      scene === "snowParty"
    ) {
      if (scene === "snowParty") g.day = c.greeted = 23
      c.coat = "ginger"
      c.house =
        scene === "tinyCamp"
          ? { page: "tent", camp: { days: [2], step: 0, choices: [0] } }
          : scene === "housemates"
            ? { page: "family", focus: 1, friends: [{ id: 0, days: 0, needs: 0 }] }
            : scene === "hill"
              ? { page: "walk", room: "garden", route: 2 }
              : scene === "rollPaper"
                ? { page: "prank", prank: 2 }
                : { page: "party", room: "garden" }
      panels.push("house")
    }
    if (scene === "decor") panels.push("shop", "decor")
    if (
      scene === "cuddleTime" ||
      scene === "calmStorm" ||
      scene === "roomPlan" ||
      scene === "giftStore" ||
      scene === "littleKey" ||
      scene === "mealCompanion"
    ) {
      g.day = c.greeted = c.eventDone = scene === "littleKey" ? 22 : scene === "calmStorm" ? 6 : 10
      c.coat = "ginger"
      c.house = { page: "pair", friends: [{ id: 0, needs: 0, days: 0 }] }
      if (scene === "calmStorm") c.house.page = "daily"
      if (scene === "roomPlan")
        c.house = { page: "layout", furnishing: { wall: 1, pieces: { ball: [80, 76] } } }
      if (scene === "giftStore") {
        g.career = { shifts: 6, served: 2, opened: true }
        c.house.page = "shop"
        panels.push("work")
      }
      if (scene === "littleKey")
        c.house = {
          page: "key",
          camp: { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 },
        }
      if (scene === "mealCompanion") {
        c.house.temperament = ["clumsy"]
        c.tasks = c.tasks.filter((t) => t !== "food" && t !== "water")
        delete c.nextMealAt
        panels.push("food")
      } else panels.push("house")
    }
    const withVa = scene === "encore" || scene === "print"
    if (
      scene === "tossMat" ||
      scene === "seniorCat" ||
      scene === "streetTrip" ||
      scene === "tinyShop" ||
      scene === "candle" ||
      scene === "frontBell" ||
      scene === "meetVa" ||
      withVa
    ) {
      g.day = c.eventDone = c.greeted = scene === "seniorCat" ? 120 : scene === "tossMat" ? 10 : 30
      c.coat = "calico"
      c.house = {
        page:
          scene === "seniorCat"
            ? "groom"
            : scene === "streetTrip"
              ? "street"
              : scene === "tinyShop"
                ? "workshop"
                : scene === "candle"
                  ? "celebrate"
                  : scene === "frontBell"
                    ? "chime"
                    : "rooms",
      }
      if (scene === "tinyShop")
        g.career = { opened: true, level: 2, served: 5, shifts: 10, clients: [2, 1, 1, 1] }
      if (scene === "frontBell" || scene === "meetVa" || withVa) {
        c.house.camp = { days: [1, 2, 3, 4, 5, 8, 14, 21], choices: [0, 0, 0, 0, 1, 1, 1, 1], step: 0 }
        c.house.key = { days: [21, 22, 23, 24], choices: [1, 0, 1, 1] }
        if (scene === "meetVa" || withVa) {
          c.house.page = "va"
          c.house.chime = { days: [24, 25, 26, 27, 28], choices: [0, 1, 1, 0, 0] }
          if (withVa) {
            c.house.va = {
              step: 6,
              corner: 1,
              distance: 1,
              cloth: { turn: 0, color: 1, stitch: 3 },
              photo: { day: 29, color: 1, spot: 1, coat: "calico" },
            }
            c.house.theatre = scene === "print" ? { cue: 8, lamp: 1, star: true } : { cue: 7, lamp: 0 }
          }
        }
      }
      if (scene !== "tossMat") panels.push("house")
      if (withVa) panels.push("theatre")
      if (scene === "print") panels.push("theatrePrint")
    }
    if (
      scene === "wand" ||
      scene === "ball" ||
      scene === "boxes" ||
      scene === "fish" ||
      scene === "steps"
    ) {
      if (scene === "steps") g.day = c.greeted = c.eventDone = 2
      c.match = newMatch(scene)
      panels.push("games")
    }
  }
  const store = sessionStorage
  store.removeItem(trialKey)
  if (!saveGame(g, panels, store)) throw Error("storage")
  return store
}

function Mascot() {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    drawCat(ref.current!.getContext("2d")!, "calico", "happy", catFrame("happy", 600))
  }, [])
  return <canvas aria-hidden ref={ref} width="112" height="112" />
}

function duration(ms: number | null) {
  return ms === null ? "Chưa đo" : ms.toLocaleString("vi-VN") + " ms"
}

function Results({ scene, reading: r, reset }: { scene: Scene; reading: Reading; reset: () => void }) {
  const [sound, confirm] = useState("")
  const [copy, setCopy] = useState<"done" | "manual">()
  const lines = [
    ["Số khoảng đã đo", r.total],
    ["Khoảng trên 50 ms", r.slow],
    ["Giữa hai khung hình (P95)", duration(r.p95)],
    ["Lần quay lại", r.returns],
  ]
  if (scene === "openSound" || scene === "openMuted")
    lines.unshift(
      ["Mở Nhà lần đầu", duration(r.house)],
      ["Mở lại · " + r.reopens + " lượt", duration(r.reopen)],
    )
  if (scene === "wand") lines.unshift(["Phản hồi · " + r.taps + " chạm", duration(r.wand)])
  if (scene === "album") lines.unshift(["Mở ảnh đầu tiên", duration(r.album)])
  if (scene === "fair")
    lines.unshift(
      ["Phản hồi · " + r.decorations + " bước", duration(r.decorate)],
      ["Chụp ảnh nhóm", duration(r.group)],
    )
  if (scene === "outing" || scene === "houses") {
    lines.unshift(
      ["Từ chọn quà đến vào nhà", duration(r.gift)],
      ["Phản hồi · " + r.clues + " manh mối", duration(r.discovery)],
    )
  }
  const listen = scene === "rain" || scene === "bell"
  const report = [
    "Mèo Ơi! · " + scenes[scene].title + " · " + r.width + " × " + r.height,
    ...lines.map((row) => row.join(" • ")),
    ...(listen ? ["Loa • " + (sound || "Chưa xác nhận")] : []),
  ].join("\n")
  async function copyReport() {
    try {
      await navigator.clipboard.writeText(report)
      setCopy("done")
    } catch {
      setCopy("manual")
    }
  }
  return (
    <>
      <dl className="check-lines">
        {lines.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <small>95% khoảng cách giữa các khung hình không vượt quá P95. Chỉ tính lúc mở game.</small>
      {listen && (
        <div className="check-heard">
          <p>{r.returns ? "Khi quay lại, bạn nghe thế nào?" : "Bạn có nghe thấy âm thanh?"}</p>
          <div role="group" aria-label="Âm thanh trên máy">
            {["Nghe rõ", "Mất tiếng"].map((label) => (
              <button
                key={label}
                aria-pressed={label === sound}
                className={label === sound ? "gold" : "soft"}
                onClick={() => {
                  confirm(label)
                  setCopy(undefined)
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      {copy === "manual" && (
        <label>
          Chạm để chọn rồi sao chép kết quả
          <textarea readOnly value={report} rows={7} onFocus={(e) => e.currentTarget.select()} />
        </label>
      )}
      <div className="check-actions">
        <button className="soft" onClick={reset}>
          Đổi cảnh
        </button>
        <button className="gold" onClick={() => void copyReport()}>
          {copy === "done" ? (
            <>
              <Check size={18} />
              Đã chép
            </>
          ) : (
            "Sao chép"
          )}
        </button>
      </div>
    </>
  )
}

export default function PhoneCheck({
  App,
}: {
  App: ComponentType<{ store: Storage; children?: ReactNode }>
}) {
  const [run, setRun] = useState<{ scene: Scene; store: Storage }>()
  const [result, finish] = useState<Reading>()
  const [error, fail] = useState(false)
  const meter = useRef<ReturnType<typeof measurePhone>>(undefined)
  useLayoutEffect(() => {
    document.title = "Mèo Ơi! · Thử trên điện thoại"
  }, [])
  useLayoutEffect(() => {
    if (!run || result) return
    meter.current = measurePhone()
    return meter.current.dispose
  }, [run, result])
  function begin(scene: Scene) {
    try {
      setRun({ scene, store: prepare(scene) })
    } catch {
      fail(true)
    }
  }
  return (
    <>
      <meta name="robots" content="noindex" />
      {run && !result ? (
        <App store={run.store}>
          <button className="gold check-finish" onClick={() => finish(meter.current!.result())}>
            <Timer size={18} />
            Kết quả
          </button>
        </App>
      ) : (
        <main className="phone-check">
          <section className="box check-paper">
            <header>
              <Mascot />
              <div>
                <small>
                  <PawPrint size={19} /> Mèo Ơi!
                </small>
                <h1>{run ? scenes[run.scene].title : "Thử trên điện thoại"}</h1>
              </div>
            </header>
            {result && run ? (
              <Results
                scene={run.scene}
                reading={result}
                reset={() => {
                  setRun(undefined)
                  finish(undefined)
                }}
              />
            ) : (
              <>
                <p>
                  Chọn một cảnh rồi bấm <b>Kết quả</b> khi chơi xong. Các cảnh dùng bản lưu riêng.
                </p>
                <div className="check-list">
                  {(Object.keys(scenes) as Scene[]).map((key) => {
                    const { title, icon: Icon, hint } = scenes[key]
                    return (
                      <button key={key} onClick={() => begin(key)}>
                        <Icon size={28} />
                        <span>
                          {title}
                          <small>{hint}</small>
                        </span>
                        <ChevronRight size={19} />
                      </button>
                    )
                  })}
                </div>
                {error && (
                  <p role="alert">Máy đang chặn bộ nhớ của thẻ này. Hãy thử lại trong thẻ thường.</p>
                )}
                <a href="./">Về game</a>
              </>
            )}
          </section>
        </main>
      )}
    </>
  )
}
