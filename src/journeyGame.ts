import { age, canMeet, complete, remainingCare, type Game } from "./game.ts"
import { finale, invitation, mailDelay, neighbors, visits } from "./neighbors.ts"
import { postcardFor } from "./postcard.ts"
import { dreamFor, dreamLabel } from "./dream.ts"
import { kinds, type Flower } from "./garden.ts"
import { countDrops, flowers, plotsFor, type Plot } from "./gardenGame.ts"
import { guestFor } from "./gardenVisit.ts"
import type { Panel } from "./save.ts"

export type Destination = { label: string; panel: Panel; flower?: Flower }
type Stop = {
  name: string
  title: string
  hint: string
  done: boolean
  action?: Destination
}
const go = (panel: Panel, label: string, flower?: Flower): Destination => ({ panel, label, flower })

function careToday(g: Game) {
  const c = g.cat!
  const earn = () => (g.shifts < g.limit ? go("work", "Đi làm thêm") : undefined)
  if (c.missed >= 3) return go("vet", "Đi khám")
  if (c.missed === 2) return !c.items.pate && g.coins < 25 ? earn() : go("play", "Dỗ bằng pate")
  if (g.coins < remainingCare(g) && g.shifts < g.limit) return earn()
  if (!c.tasks.includes("food")) return go("food", "Cho ăn")
  if (!c.tasks.includes("water")) return go("food", "Thay nước")
  if (!c.tasks.includes("litter")) return go("clean", "Dọn cát")
  if (!c.tasks.includes("health")) return go("vet", "Kiểm tra")
  if (!c.tasks.includes("play")) return go("play", "Chơi cùng bé")
  if (complete(c)) return go("sleep", "Đi ngủ")
}

function gardenTip(plot: Plot) {
  const { name } = flowers[plot.flower]
  switch (plot.stage) {
    case "seed":
      return "Có hạt " + name + " rồi! Chọn một chiếc chậu để gieo hạt nhé."
    case "sprout":
      return name + " vừa nhú mầm. Sáng mai mình hứng thêm ba giọt sương nhé."
    case "bloom":
      return name + " đã nở! Có đôi cánh nhỏ bên bậu cửa."
    default:
      return (
        name +
        " đã uống " +
        countDrops(plot.plant!.drops) +
        "/3 giọt sương. " +
        (plot.stage === "bud" ? "Thêm chút nữa là hoa nở!" : "Tưới đủ để hạt nảy mầm nhé.")
      )
  }
}

// Reconstruct the route from this cat's validated memories, even outside visiting hours.
export function journeyFor(g: Game) {
  const c = g.cat
  if (!c?.signed || c.deadline) return
  const day = age(g)
  const awake = canMeet(g)
  const past = visits(c).filter((v) => v.day <= day)
  const night = past[finale]?.day
  const next = invitation(g)
  const mail = postcardFor(c, day)
  const dream = dreamFor(c, day)
  const plots = mail?.giftDay ? plotsFor(c, day) : []
  const blooms = plots.filter((p) => p.stage === "bloom")
  const visitor = blooms.find((p) => !p.plant?.visit?.photo)
  const photos = blooms.filter((p) => p.plant?.visit?.photo).length
  const growing =
    plots.find((p) => ["soil", "bud", "seed"].includes(p.stage)) ??
    plots.find((p) => p.stage === "sprout")
  const plot = growing ?? visitor ?? plots[0]
  const other = mail?.reply && kinds[mail.reply.ink].find((f) => !plots.some((p) => p.flower === f))
  const hasDream = plots.length > 0 || dream?.step === 3
  const guest = visitor && guestFor(visitor.flower).name
  const steps: Stop[] = [
    {
      name: "Gặp bạn",
      title: "Bạn bên cửa sổ",
      done: !!night,
      hint: night
        ? "Cả nhóm đã lên mái đón đêm hội ngày " + night + "."
        : day < 7
          ? "Ngày 7, Mây sẽ ghé cửa sổ. Mỗi ngày chăm bé, mình lại gần nhau hơn."
          : next === finale
            ? "Cả nhóm đã tới đông đủ. Lên mái dự đêm hội thôi!"
            : next !== undefined
              ? neighbors[Math.floor(next / 2)].name +
                " đang đợi bên cửa sổ. Lần gặp " +
                (next + 1) +
                "/" +
                (finale + 1) +
                "."
              : "Đã gặp " + past.length + "/" + (finale + 1) + " lần. Ngày mai lại ngó ra cửa sổ nhé!",
      action: awake
        ? go("neighbors", next === undefined ? "Xem lại" : next === finale ? "Dự đêm hội" : "Gặp bạn")
        : undefined,
    },
    {
      name: "Bưu thiếp",
      title: "Bưu thiếp từ Mực",
      done: !!mail?.reply,
      hint: !night
        ? "Gặp các bạn và dự đêm hội trên mái. Ba ngày sau, Mực sẽ gửi thư."
        : !mail
          ? "Mực đang viết thư. Hẹn mở phong bì xanh vào ngày " + (night + mailDelay) + " nhé!"
          : mail.reply
            ? "Bé đã gửi dấu chân cho Mực vào ngày " + mail.reply.day + "."
            : mail.read
              ? "Chọn màu mực rồi in một dấu chân nhỏ để hồi âm."
              : "Có thư ở cửa sổ! Lật tấm thiếp để đọc lời nhắn của Mực.",
      action:
        awake && mail
          ? go("postcard", mail.reply ? "Xem thư" : mail.read ? "Hồi âm" : "Đọc thư")
          : undefined,
    },
    {
      name: "Tìm quà",
      title: "Theo dấu chân Mực",
      done: !!mail?.giftDay,
      hint: !mail?.reply
        ? "Hồi âm bưu thiếp để thấy dấu chân đầu tiên của Mực."
        : mail.giftDay
          ? "Bé đã mở gói quà của Mực vào ngày " + mail.giftDay + "."
          : mail.step === 3
            ? "Đủ ba dấu chân rồi! Mở gói quà Mực giấu cho bé nhé."
            : "Đã tìm " +
              mail.step +
              "/3 dấu chân. Cùng bé lần theo dấu " +
              (mail.reply.ink === "red" ? "đỏ son" : "xanh biển") +
              " nhé!",
      action:
        awake && mail?.reply
          ? go(
              "trail",
              mail.giftDay ? "Xem quà" : mail.step === 3 ? "Mở quà" : mail.step ? "Tìm tiếp" : "Tìm quà",
            )
          : undefined,
    },
    {
      name: "Giấc mơ",
      title: "Đêm đầy sao",
      done: hasDream,
      hint: !mail?.giftDay
        ? "Mở quà của Mực, chăm bé đủ rồi tắt đèn để bước vào giấc mơ."
        : dream?.step === 3
          ? "Bé đang ôm một ngôi sao. Sáng mai thử nhìn lên bậu cửa nhé!"
          : dream
            ? "Bé khẽ động tai. Cùng bé đi hết ba chặng trong mơ nhé!"
            : complete(c)
              ? "Tắt đèn rồi chạm “Mơ cùng bé” để tìm hạt sao."
              : "Chăm bé đủ rồi tắt đèn. Đêm nay, món quà của Mực sẽ dẫn bé đi tìm sao.",
      action: dream
        ? go("dream", dreamLabel(dream))
        : awake && mail?.giftDay && complete(c)
          ? go("sleep", "Đi ngủ")
          : undefined,
    },
    {
      name: "Vườn sao",
      title: "Vườn sao bên cửa sổ",
      done: blooms.length > 0,
      hint: plot
        ? gardenTip(plot)
        : hasDream
          ? "Sáng mai bé sẽ mang về một hạt sao. Mình cùng gieo hạt nhé!"
          : "Đi hết ba chặng trong mơ. Sáng hôm sau, bé mang về một hạt sao.",
      action:
        awake && plot
          ? go(
              "garden",
              plot.stage === "seed"
                ? "Gieo hạt"
                : plot.stage === "soil" || plot.stage === "bud"
                  ? "Hứng sương"
                  : "Vào vườn",
              plot.flower,
            )
          : undefined,
    },
    {
      name: "Chụp ảnh",
      title: visitor ? guest + " ghé chơi" : photos ? "Kỷ niệm trong vườn" : "Khách ghé vườn",
      done: photos > 0,
      hint: visitor
        ? guest +
          " đã đến bên " +
          flowers[visitor.flower].name +
          ". " +
          (visitor.plant?.visit ? "Chụp một tấm ảnh nhé!" : "Mời bạn chọn chỗ đậu nhé!")
        : !photos
          ? "Tưới cây hai ngày để hoa nở. Chờ vị khách nhỏ ghé chơi rồi cùng bé chụp ảnh."
          : other
            ? "Đã cất ảnh vào Album. Trong giấc mơ tới, thử chọn “" + flowers[other].source + "” nhé!"
            : photos === 2
              ? "Bướm Mơ và Sẻ Nâu đều có ảnh cùng bé rồi. Mở Album xem lại nhé!"
              : "Đã cất ảnh vào Album. Chăm chậu còn lại để gặp bạn mới nhé!",
      action:
        awake && visitor
          ? go("garden", visitor.plant?.visit ? "Chụp ảnh" : "Làm quen", visitor.flower)
          : photos
            ? go("album", "Xem Album")
            : undefined,
    },
  ]
  const done = steps.filter((s) => s.done).length
  const current =
    dream && dream.step !== 3 ? 3 : done < steps.length ? done : growing && !visitor ? 4 : 5
  let today = steps[current]
  if (c.asleep) {
    if (!today.action)
      today = {
        ...today,
        hint:
          dream?.step === 3 && !plots.length
            ? steps[3].hint
            : "Bé đang ngủ ngon. Sáng mai mình cùng chơi tiếp nhé!",
      }
  } else if (c.missed >= 2) {
    today = {
      ...today,
      title: "Chăm bé trước nhé",
      hint:
        c.missed >= 3
          ? "Bé đang mệt. Cùng bé đến phòng khám nhé."
          : "Bé đang dỗi. Dỗ bé bằng một chút pate rồi mình chơi tiếp.",
      action: careToday(g),
    }
  } else if (!today.action) {
    today = { ...today, action: careToday(g) }
  }
  return { day, steps, today, current, done }
}
