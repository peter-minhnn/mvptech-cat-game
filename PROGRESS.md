# Mèo Ơi! — Tiến trình phát triển

**Cập nhật ngày 30/12/2026** · Bản web v1 dùng giao diện pixel art và tiếng mưa nối liên tục. Bản build tĩnh để triển khai lên Vercel nằm trong `dist/` sau khi chạy `npm run build`.

## Bắt đầu phiên tiếp theo

**Việc đề xuất làm trước** — Chơi thử một ngày bình thường, đo thời gian từ lúc mở cửa đến lúc tắt đèn và ghi lại chỗ người chơi dễ bị mắc kẹt. Mục tiêu là chăm đủ và làm thêm trong 3–5 phút. Chưa đo thời lượng với người chơi thật.

1. Xem trạng thái Git để biết những thay đổi chưa commit. Đọc [README.md](README.md) nếu cần hướng dẫn cài đặt.
2. Dùng Node.js 22.13 trở lên. Nếu chưa cài thư viện, chạy `npm ci`. Chạy `npm run dev` và mở địa chỉ Vite in ra.
3. Dùng cùng trình duyệt, tên máy và cổng để tiếp tục bản lưu cũ. Ví dụ, `localhost:5173` và `127.0.0.1:5173` có hai bản lưu riêng.
4. Để kiểm tra các mốc dài, bật **Cài đặt → Chơi thử nhiều ngày** rồi chạm vào ngày bên cạnh tên bé. **Chuyển ngày làm thay đổi bản lưu hiện tại và không thể hoàn tác.** Dùng hồ sơ trình duyệt riêng để thử bỏ bê hoặc chia tay.

## Kiểm tra cho mỗi thay đổi

Khi thêm việc vào kế hoạch, ghi cách kiểm tra cả bốn mục dưới đây. Khi hoàn thành, so sánh với lần đo trước và ghi vào nhật ký cuối tệp. Nếu chưa đo được, ghi rõ lý do và bước tiếp theo.

- [ ] **Hiệu năng** — Xem điểm Performance, tổng thời gian chặn (TBT) và độ dịch chuyển bố cục (CLS). Thử thao tác vừa sửa khi mưa, chuyển động và âm thanh đang bật. Ghi nhận khựng hình hoặc phản hồi chậm.
- [ ] **Tốc độ tải** — Đo thời gian hiện nội dung đầu tiên (FCP), nội dung lớn nhất (LCP) và dung lượng tải lần đầu. Kiểm tra riêng tài nguyên tải sau lần chạm đầu tiên.
- [ ] **SEO** — Xem điểm SEO, tiêu đề, mô tả, ngôn ngữ, khả năng lập chỉ mục và nội dung trả về tại `/robots.txt`. Khi có tên miền công khai, kiểm tra lại trên tên miền đó.
- [ ] **Best Practices** — Xem các cảnh báo của Lighthouse, lỗi console và yêu cầu mạng thất bại trong lúc chơi. Thử lại với âm thanh và chuyển động đã tắt.

Chạy `npm test`, `npm run build` và `npm run preview`. Dùng hồ sơ trình duyệt riêng. Trên URL preview, chạy Lighthouse ở chế độ Navigation với bộ nhớ đệm trống, ba lượt Mobile và ba lượt Desktop. Ghi trung vị từng chỉ số, phiên bản Lighthouse và màn hình đã đo. So sánh các lần đo cùng điều kiện.

## Phần đã làm

| Trạng thái | Tính năng | Tệp cần mở |
| --- | --- | --- |
| [x] | Đêm mưa, tiếng meo, ba cách đón mèo, đổi tên khi chờ đến ngày 5, giữ một giây để ký giấy hứa | [Intro.tsx](src/Intro.tsx) |
| [x] | Phòng khách, lời chào đầu ngày, bốn chỉ số, trái tim, tư thế thức, ngủ, dỗi và đòi chơi | [Home.tsx](src/Home.tsx), [home.css](src/home.css) |
| [x] | [Tư thế mèo](artwork/cat-states.png) khi nấp trong thùng, đói, dỗi, ốm và được chăm đủ. Hiện đúng món quà trên thảm mỗi bảy dấu chân | [game.ts](src/game.ts), [pixels.ts](src/pixels.ts), [shared.tsx](src/shared.tsx) |
| [x] | Cho ăn, thay nước, xúc cát, chải lông, khám và trả dần, vuốt ve, sắm đồ, thuê người trông | [Care.tsx](src/Care.tsx) |
| [x] | Sáu trò làm thêm có đếm giờ, tính điểm và trả xu | [Work.tsx](src/Work.tsx) |
| [x] | Gắn bó, điểm danh 7 ngày, quà sưu tầm, bỏ bê, 9 mạng, hồi sinh và tìm nhà mới | [game.ts](src/game.ts) |
| [x] | Sự kiện, nhật ký, thẻ 30 ngày tải PNG, album, chế độ trẻ em | [Life.tsx](src/Life.tsx), [events.ts](src/events.ts) |
| [x] | Lưu tiến trình, âm thanh, điều hướng và giao diện dùng chung | [main.tsx](src/main.tsx), [shared.tsx](src/shared.tsx), [style.css](src/style.css) |

Dùng [pixel.css](src/pixel.css) để chỉnh giao diện chung và [icons.tsx](src/icons.tsx) để thêm biểu tượng. Mèo và bối cảnh được vẽ bằng [pixels.ts](src/pixels.ts) và [scenes.tsx](src/scenes.tsx). Tranh cũ lưu tại [artwork/original](artwork/original). [audio.ts](src/audio.ts) phát hai tệp MP3 trong [public/sounds](public/sounds). Chỉnh mã trong `src/` và tài nguyên trong `public/`. Thư mục `dist/` được tạo lại khi build.

## Những điểm cần giữ khi sửa

- Gắn bó chỉ tăng khi người chơi tự chăm đủ bốn chỉ số. Xu không mua được gắn bó. Bỏ lỡ một ngày không xóa dấu chân.
- Cả ba cách đón đều tốn tổng cộng 600 xu. Xuất xứ chỉ ảnh hưởng giai đoạn đầu. Bác sĩ cho khám trước kể cả khi hết xu.
- Hậu quả phải có cảnh báo. Khi người chơi vắng lâu, hạn chờ hồi sinh 7 ngày bắt đầu **từ lúc mở lại game**. Không thu tiền thật để cứu mèo.
- Dữ liệu nằm trong `localStorage` với khóa `meo-oi-v1`. Khi thay cấu trúc `Game` hoặc `Cat`, kiểm tra khả năng đọc bản lưu cũ. Chưa có đồng bộ giữa thiết bị.

## Việc còn lại theo thứ tự đề xuất

- [ ] **Đo nhịp chơi và cân bằng xu.** Thử cả ba cách đón, ghi thời gian chăm, số lần thử lại và số xu còn dư sau ba ca. Bản thử khởi đầu với 600 xu, mỗi ca 30 giây, cần 5 điểm. Hiện chỉ ca nhận thưởng mới tính vào hạn mức. Kiểm tra xem việc thử lại có kéo dài buổi chơi không.
- [ ] **Bảo vệ bản lưu khi thử nhiều ngày.** Cân nhắc tách bản thử khỏi bản chính hoặc thêm xuất và nhập bản lưu. Kiểm tra rằng thử vắng 30 ngày không làm mất tiến trình thật.
- [ ] **Làm rõ thay đổi của bé theo thời gian.** Hiện nhiều hành vi ở các mốc 3, 10, 30 và 100 ngày được kể qua lời chào và tư thế. Bổ sung tương tác riêng cho từng mốc và thể hiện rõ quá trình hồi phục sau khoảng hai tuần.
- [ ] **Phát triển sự kiện và album.** Một số lựa chọn chỉ ghi nhật ký. Ảnh chủ mới gửi mỗi tuần đang dùng lại tranh tư thế có sẵn. Ưu tiên thêm phản hồi sau lựa chọn và ảnh có bối cảnh khác nhau.
- [ ] **Đưa kiểm thử giao diện vào repo.** Hiện bộ kiểm thử bao phủ luật game, âm thanh và chuyển động của mèo. Nên tự động hóa luồng ký giấy, chăm đủ, tải lại trang, nhận lương và tải thẻ PNG.
- [ ] **Kiểm tra lại thời gian chặn trên điện thoại.** Ghi hiệu năng lúc mở cảnh mưa và chạm gọi mèo trên thiết bị thật. Tìm nguyên nhân nếu thời gian chặn tăng cao như ở lượt mô phỏng đầu tiên.
- [ ] **Xử lý `/robots.txt` trước khi phát hành.** Bản preview trả về HTML của game. Xác định quy tắc lập chỉ mục cho bản công khai, phục vụ tệp văn bản phù hợp rồi đo lại SEO.

## Kiểm tra gần nhất · 30/12/2026

| Kiểm tra | Kết quả |
| --- | --- |
| `npm test` | Đạt 27/27 bài gồm 16 bài về [luật game](tests/game.test.ts), 6 bài về [âm thanh](tests/audio.test.ts), 2 bài về [khôi phục và lặp tiếng meo](tests/playback.test.ts) và 3 bài về [chuyển động](tests/pixels.test.ts) |
| `npm run build` | TypeScript và Vite đều thành công |
| Chromium và WebKit | Đã thử ký giấy, chăm đủ, tải lại và đi ngủ ở kích thước màn hình điện thoại |
| Tư thế trên Chromium và WebKit | Đã thử ba màu lông, bốn món quà, dỗ bằng pate, khám bệnh, tắt âm thanh và chuyển động, tải lại bản lưu. Không ghi nhận lỗi console hay tải tài nguyên. |
| Âm thanh trên Chromium và WebKit | Đo tín hiệu Web Audio của mưa và mèo khi chạm lần đầu, dùng chuột và bàn phím, mô phỏng ẩn rồi hiện tab và ngắt âm thanh giữa tiếng meo. Đã thử tải lại khi tắt loa, bật lại và tắt chuyển động. Không có lỗi console hay lỗi tải tệp. |
| Tiếng mèo trong phòng khách | Trên Chromium và WebKit, sau khi đón bé, đo được hai tiếng tự kêu tiếp theo khi chưa ăn. Bé ngừng gọi lúc mở bảng cho ăn hoặc tắt loa. Sau bữa ăn, tiếng kêu nhẹ và thưa hơn. Mỗi lượt thử chỉ tải `meow.mp3` một lần. |
| Chromium | Đã thử đủ sáu việc làm thêm, đổi tên trước ngày 5, hồi sinh, gửi trạm và tải báo cáo PNG |

### Mốc đo màn hình mở đầu

Lighthouse 13.9.1 trên bản build cục bộ, chưa có bản lưu. Mỗi cột là trung vị của ba lượt cho từng cấu hình. Các điểm tính trên thang 100. Mũi tên chỉ kết quả trước và sau khi thêm tiếng mèo tự kêu trong phòng khách.

| Cấu hình | Performance | FCP | LCP | TBT | CLS | SEO | Best Practices |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Điện thoại mô phỏng | 97 | 0,75 s | 0,75 s | 188 → 193 ms | 0,027 | 91 | 100 |
| Máy tính | 100 | 0,20 s | 0,20 s | 2 → 5,5 ms | 0 → 0,023 | 91 | 100 |

Dung lượng tải đầu tăng từ 130.254 lên 130.436 byte, chưa gồm hai tệp âm thanh. Cả sáu lượt Lighthouse vẫn báo `/robots.txt` trả về HTML. Điểm hiệu năng, tốc độ tải, SEO và Best Practices giữ nguyên ở độ chính xác hiển thị.

## Ghi tiếp sau mỗi phiên

Sửa ngày cập nhật và việc nên làm trước ở đầu tệp. Đánh dấu mục đã xong, rồi thêm một dòng bên dưới để phiên sau biết nên tiếp tục từ đâu.

| Ngày | Đã làm | Đã kiểm tra | Còn vướng hoặc bước tiếp |
| --- | --- | --- | --- |
| 30/12/2026 | Hoàn thành bản chơi thử v1 và tạo tệp tiến trình | 13 bài kiểm thử đạt, build thành công, đã chơi thử trên hai trình duyệt | Đo thời lượng chơi thực tế và cân bằng xu |
| 30/12/2026 | Chuyển toàn bộ UI và thẻ PNG sang pixel art. Giữ khóa bản lưu. Chồng 1,25 giây tiếng mưa để bỏ khoảng ngưng | Chromium và WebKit đã kiểm tra giao diện và điểm nối, Chromium đã thử đủ 6 việc và xuất thẻ | Thử trên điện thoại thật, đo nhịp chơi một ngày |
| 30/12/2026 | Mưa phủ toàn màn hình, mèo chuyển động và kêu theo trạng thái. Thêm bốn mục kiểm tra vào kế hoạch | 21 bài đạt, build thành công, đo Lighthouse trên hai cấu hình | Đo lại thời gian chặn trên điện thoại thật và xử lý `/robots.txt` trước khi phát hành |
| 30/12/2026 | Thêm năm trạng thái theo cách chăm bé và vẽ bốn món quà bằng nét pixel hiện có. Giữ nguyên cấu trúc bản lưu | 25 bài đạt, build thành công, đã thử trên Chromium và WebKit. So sánh Lighthouse ở bảng trên | Kiểm tra độ mượt trên điện thoại thật và xử lý `/robots.txt` trước khi phát hành |
| 30/12/2026 | Sửa lỗi chạm lần đầu vẫn im tiếng và tiếng meo bị kẹt khi trình duyệt tạm dừng âm thanh. Nút loa phản ánh khả năng phát hiện tại | 26 bài đạt, build thành công, đo tín hiệu trên Chromium và WebKit, chạy lại Lighthouse | Kiểm tra loa trên thiết bị thật và xử lý `/robots.txt` trước khi phát hành |
| 30/12/2026 | Bé tự kêu trong phòng khách với khoảng nghỉ tùy trạng thái, ưu tiên phản hồi khi người chơi tương tác | Đạt 27 bài, build thành công. Đã đo tín hiệu khi để yên, cho ăn và tắt loa trên hai trình duyệt. Điểm Lighthouse không đổi | Nghe thử nhịp kêu khi chơi lâu trên điện thoại thật. Xử lý `/robots.txt` trước khi phát hành |
