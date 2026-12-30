import { age, log, type Cat, type Game } from "./game.ts"
import { invitation, visits, type Answer, type Visit } from "./neighbors.ts"
import type { Pose } from "./pixels.ts"

export type Token =
  | "eyes"
  | "leaf"
  | "star"
  | "yarn"
  | "bow"
  | "feather"
  | "moon"
  | "fish"
  | "bell"
  | "flower"
  | "sun"
  | "sky"
type Option = [label: string, icon: Token, reply: string, pose: Pose]
export type Chapter = { title: string; text: string; hint: string; choices: [Option, Option] }

export function chapter(cat: Cat, page: number, past = visits(cat)): Chapter {
  const name = cat.name
  const leaves = past[1]?.answer === 1
  const knot = past[3]?.answer === 1
  const moon = past[5]?.answer === 1
  const paper = leaves ? "chiếc lá" : "ngôi sao"
  const string = knot ? "chiếc nơ" : "quả len"
  switch (page) {
    case 0:
      return {
        title: "Đôi tai trong hộp giấy",
        text:
          "Mực nhắn “Tìm bạn mèo xám ở cửa sổ nhé!” Một đôi tai vừa nhô lên. Mây rụt rè nhìn " +
          name +
          ".",
        hint: "Mây nghe gọi tên, rón rén bước ra khỏi hộp. Hình như bạn ấy muốn làm quen!",
        choices: [
          [
            "Chớp mắt",
            "eyes",
            name + " chớp mắt thật chậm. Một cái, rồi hai cái. Mây cũng chớp hai lần!",
            "content",
          ],
          [
            "Đẩy chiếc lá",
            "leaf",
            "Chiếc lá lướt qua khe cửa. Một bàn chân xám thò ra đỡ, rồi cất lá dưới bụng.",
            "bat",
          ],
        ],
      }
    case 1:
      return {
        title: "Mật hiệu của Mây",
        text:
          (past[0].answer === 0
            ? "Chớp, chớp! Mây nhớ mật hiệu của " + name + "."
            : "Mây mang chiếc lá lần trước về, in cả vân lá lên giấy.") +
          " Bạn ấy trải giấy làm dây đèn. Cắt hình gì nhỉ?",
        hint: "Mây giữ mép giấy bằng cả hai chân. Đầu đuôi khẽ đếm từng nhát kéo.",
        choices: [
          [
            "Cắt sao",
            "star",
            "Ngôi sao đầu tiên hơi méo. Mây chớp mắt qua lỗ sao, vừa khít một bên mắt!",
            "happy",
          ],
          [
            "Cắt lá",
            "leaf",
            "Gió thổi hai chiếc lá giấy xào xạc. Mây nép vào dưới tán cây bé nhất phố.",
            "lying",
          ],
        ],
      }
    case 2:
      return {
        title: "Cuộn len vượt mái",
        text:
          "Vèo! Tép lao theo cuộn len, suýt húc trúng " +
          paper +
          " của Mây. Làm sao để bạn ấy dừng lại?",
        hint: "Tép hạ thấp hai chân trước, mông lắc lư. Chỉ chờ bạn ra hiệu thôi!",
        choices: [
          [
            "Chặn cuộn len",
            "yarn",
            name + " đè chân lên cuộn len. Tép thắng gấp, lộn một vòng rồi chìa bụng ra ăn vạ.",
            "belly",
          ],
          [
            "Vẫy lông vũ",
            "feather",
            "Tép nhảy lên vồ chiếc lông. Cuộn len cứ thế tuột một mạch sang mái nhà bên.",
            "pounce",
          ],
        ],
      }
    case 3:
      return {
        title: "Nút thắt tí hon",
        text:
          (past[2].answer === 0
            ? "Tép lại lăn một vòng đúng chỗ " + name + " chặn len. Lần này là cố ý!"
            : "Tép tha về chiếc lông vũ buộc ở đầu dây. Cả cuộn len đã nối hai mái nhà.") +
          " Trang trí sợi dây thế nào?",
        hint: "Tép thử kéo sợi len. Bên kia mái, tai Mây cũng giật theo.",
        choices: [
          [
            "Quấn quả len",
            "yarn",
            "Tép buông chân. Quả len đung đưa cạnh " + paper + ". Cứ mỗi nhịp lại có hai chân vồ hụt.",
            "bat",
          ],
          [
            "Thắt nơ",
            "bow",
            "Tép chui đầu qua vòng len. Phải gỡ ra thắt lại, lần này chiếc nơ nằm đúng trên dây.",
            "happy",
          ],
        ],
      }
    case 4:
      return {
        title: "Ai đang đếm nhịp?",
        text:
          "Cứ mỗi lần " +
          string +
          " đung đưa, Nếp lại gõ một cái lên kính. Cô mèo trắng đang tập nhạc cho đêm hội!",
        hint: "Nếp áp tai vào kính. Một chân vẫn giữ nhịp, chờ tiếng đáp từ bên này.",
        choices: [
          [
            "Rung chuông",
            "bell",
            "Leng keng, leng keng. Nếp nghiêng tai, gõ lại y hệt bằng hai chân trước.",
            "happy",
          ],
          [
            "Gõ cánh hoa",
            "flower",
            name + " chạm thật khẽ vào bông hoa. Nếp nhắm mắt, nghe cả tiếng cánh hoa rơi.",
            "content",
          ],
        ],
      }
    case 5:
      return {
        title: "Đèn lồng của Nếp",
        text:
          (past[4].answer === 0
            ? "Nếp gõ đúng nhịp chuông lần trước. Mỗi tiếng, một ô cửa sáng lên."
            : "Nếp xếp những cánh hoa thành khuôn đèn, khe khẽ gõ nhịp của " + name + ".") +
          " Còn thiếu chiếc đèn ở giữa.",
        hint: "Nếp lùi ba bước để ngắm sợi dây. Vẫn còn một chỗ trống ngay chính giữa.",
        choices: [
          [
            "Đèn cá",
            "fish",
            "Cá giấy bơi trong gió. Nếp rướn chân giữ đuôi cá, chờ cả phố lên đèn.",
            "pounce",
          ],
          [
            "Đèn trăng",
            "moon",
            "Trăng giấy cong vừa bằng cái đuôi của Nếp. Cô nàng cuộn mình ngay dưới trăng.",
            "sleeping",
          ],
        ],
      }
    default:
      return {
        title: "Đêm hội trên mái",
        text:
          "Mây treo " +
          paper +
          ", Tép buộc " +
          string +
          ", Nếp nâng " +
          (moon ? "trăng giấy" : "cá giấy") +
          ". Cả ba nhìn " +
          name +
          " chờ bật đèn.",
        hint: "Mực nhắn “Nhớ chụp một tấm cho tớ với!” Bốn chiếc đuôi xích lại gần nhau.",
        choices: [
          [
            "Nắng mật",
            "sun",
            "Cả mái nhà sáng màu mật ong. Mực nhắn “Tớ thấy đèn rồi!” Mỗi ô cửa chớp hai lần.",
            "happy",
          ],
          [
            "Biển đêm",
            "sky",
            "Ánh xanh phủ lên bốn đôi tai. “Biển ở trên mái nhà kìa!” Mực gửi lại một dấu chân.",
            "content",
          ],
        ],
      }
  }
}

export function answerVisit(g: Game, page: number, answer: Answer) {
  if (!g.cat || page !== invitation(g) || (answer !== 0 && answer !== 1)) return false
  const past = visits(g.cat)
  const story = chapter(g.cat, page, past)
  const [label, , reply] = story.choices[answer]
  const visit: Visit = { day: age(g), answer }
  g.cat.neighbors = [...past, visit]
  log(g, story.title + " • " + label + ". " + reply)
  return true
}
