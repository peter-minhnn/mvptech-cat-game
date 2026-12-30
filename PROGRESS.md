# Mèo Ơi! — Tiến trình phát triển

**Cập nhật ngày 30/12/2026** · Sau 7 ngày ở nhà mới, mỗi bé có [ảnh hằng tuần](artwork/new-home.png) với màu lông, kỷ vật và thói quen riêng. Vào **Nhật ký → Ảnh mới nhất** để lật ảnh, đọc lời nhắn và lưu PNG. Chọn **Album** để xem lại từng bé. Bản build tĩnh nằm trong `dist/` sau khi chạy `npm run build`.

## Bắt đầu phiên tiếp theo

**Việc đề xuất làm trước** — Đưa các lượt kiểm tra giao diện trên Chromium và WebKit vào repo, gồm cả khôi phục tuần đang xem và tải ảnh. Khi có điện thoại thật, kiểm tra độ trễ mở album, vồ lông vũ và loa sau khi chuyển ứng dụng. Mỗi bước đều đo hiệu năng, tốc độ tải, SEO và Best Practices theo bốn mục bên dưới.

1. Xem trạng thái Git để biết những thay đổi chưa commit. Đọc [README.md](README.md) nếu cần hướng dẫn cài đặt.
2. Dùng Node.js 22.13 trở lên. Nếu chưa cài thư viện, chạy `npm ci`. Chạy `npm run dev` và mở địa chỉ Vite in ra.
3. Dùng cùng trình duyệt, tên máy và cổng để tiếp tục bản lưu cũ. Ví dụ, `localhost:5173` và `127.0.0.1:5173` có hai bản lưu riêng.
4. Bật **Cài đặt → Chơi thử nhiều ngày** rồi chạm ngày cạnh tên bé để chuyển 1, 3, 7 hoặc 30 ngày trên bản sao. Muốn về bản chính, chạm **Thử**, tắt chế độ và xác nhận **Về bản chính**. Bản sao sẽ bị xóa. **Bản chính vẫn theo lịch thật.**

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
| [x] | Đêm mưa, tiếng meo, ba cách đón mèo, đổi tên khi chờ đến ngày 5, giữ một giây để ký giấy hứa | [Intro.tsx](src/Intro.tsx), [Onboarding.tsx](src/Onboarding.tsx), [PromiseText.tsx](src/PromiseText.tsx) |
| [x] | Chọn 9 ngoại hình, đặt tên và đổi ngoại hình trong **Gắn bó**. Giữ màu của bản lưu cũ, hiển thị đúng bé khi chơi và trong ảnh | [coats.ts](src/coats.ts), [profiles.ts](src/profiles.ts), [kittens.css](src/kittens.css), [coats.test.ts](tests/coats.test.ts) |
| [x] | Phòng khách, lời chào đầu ngày, bốn chỉ số, trái tim, tư thế thức, ngủ, dỗi và đòi chơi | [Home.tsx](src/Home.tsx), [home.css](src/home.css) |
| [x] | [Tư thế mèo](artwork/cat-states.png) khi nấp trong thùng, đói, dỗi, ốm và được chăm đủ. Hiện đúng món quà trên thảm mỗi bảy dấu chân | [game.ts](src/game.ts), [pixels.ts](src/pixels.ts), [shared.tsx](src/shared.tsx) |
| [x] | Cho ăn, thay nước, xúc cát, chải lông, khám và trả dần, vuốt ve, sắm đồ, thuê người trông | [Care.tsx](src/Care.tsx) |
| [x] | Chớp mắt khi vuốt đầu, dụi má theo hướng chạm từ mức Người quen, nghe chuông. Có tư thế tĩnh khi giảm chuyển động | [Care.tsx](src/Care.tsx), [pixels.ts](src/pixels.ts), [audio.ts](src/audio.ts) |
| [x] | Chào theo mức gắn bó, năm kỷ niệm tương tác ở 3, 10, 30, 100 ngày gắn bó và 14 dấu chân. Giữ lần đầu trong nhật ký và nhớ má trái hoặc phải | [trust.ts](src/trust.ts), [Bond.tsx](src/Bond.tsx), [bondArt.ts](src/bondArt.ts), [bond.css](src/bond.css), [trust.test.ts](tests/trust.test.ts) |
| [x] | Thư ngày 14 có ba ảnh tùy bưu kiện. Từ ngày 7, chơi cùng Mực theo bốn tính cách và lưu ngày chụp ảnh đôi đầu tiên | [FriendPanel.tsx](src/FriendPanel.tsx), [friendArt.ts](src/friendArt.ts), [friend.ts](src/friend.ts), [friend.test.ts](tests/friend.test.ts) |
| [x] | Sáu việc làm thêm cho nhận lương từ điểm thứ năm, tối đa 30 giây. Khi trả viện phí, chừa tiền ăn và cát còn thiếu | [Work.tsx](src/Work.tsx), [shift.ts](src/shift.ts), [Care.tsx](src/Care.tsx), [shift.test.ts](tests/shift.test.ts) |
| [x] | Chuyển ngày trên bản sao riêng, tải lại và quay về bản chính. Giữ tiến trình của bản lưu cũ | [save.ts](src/save.ts), [main.tsx](src/main.tsx), [Life.tsx](src/Life.tsx), [trial.test.ts](tests/trial.test.ts) |
| [x] | Tháng thứ hai có 8 câu chuyện. Ba lá thư ngày 32, 44 và 52 ghi nhớ ảnh đôi hoặc dấu chân, hình vẽ và cách chào. Khung ảnh trong phòng và trên thẻ PNG dùng chung tranh pixel | [events.ts](src/events.ts), [RoomPanels.tsx](src/RoomPanels.tsx), [roomArt.ts](src/roomArt.ts), [friend.test.ts](tests/friend.test.ts) |
| [x] | Gắn bó, điểm danh 7 ngày, quà sưu tầm, bỏ bê, 9 mạng, hồi sinh và tìm nhà mới | [game.ts](src/game.ts) |
| [x] | Sự kiện, nhật ký, thẻ 30 ngày tải PNG, chế độ trẻ em | [Life.tsx](src/Life.tsx), [events.ts](src/events.ts), [Notes.tsx](src/Notes.tsx) |
| [x] | Tám cảnh ở nhà mới, lời nhắn và kỷ vật theo từng bé. Đổi tuần, lật ảnh, giữ trang trong ngày, xem lại nhật ký và tải PNG | [Album.tsx](src/Album.tsx), [album.css](src/album.css), [albumPage.ts](src/albumPage.ts), [homeMail.ts](src/homeMail.ts), [homePhotoArt.ts](src/homePhotoArt.ts), [homeMail.test.ts](tests/homeMail.test.ts) |
| [x] | Lưu tiến trình, âm thanh, điều hướng và giao diện dùng chung | [main.tsx](src/main.tsx), [shared.tsx](src/shared.tsx), [style.css](src/style.css) |
| [x] | Khi mở hộp thoại, đưa focus vào vùng tiêu đề. Bàn phím dùng màu nền hoặc bóng dưới mèo để đánh dấu nút | [shared.tsx](src/shared.tsx), [pixel.css](src/pixel.css) |
| [x] | Khôi phục màn hình, tên đang nhập, phần khay cát đã dọn và ca làm tạm nghỉ | [save.ts](src/save.ts), [Work.tsx](src/Work.tsx), [save.test.ts](tests/save.test.ts) |
| [x] | 19 chuyện trong tháng đầu, hồi âm tùy lựa chọn, góc trú, trò yêu thích và cách bày bữa ăn. Ngày 6, 9, 13 làm kỷ vật với Mực, có 8 cách kết hợp | [events.ts](src/events.ts), [WindowCharm.tsx](src/WindowCharm.tsx), [roomArt.ts](src/roomArt.ts), [events.test.ts](tests/events.test.ts) |
| [x] | Bốn tính cách theo tối đa 12 tương tác gần nhất, đường đi sau bữa ăn, ánh sáng theo giờ thiết bị, mưa và giông theo tuần trong game | [room.ts](src/room.ts), [RoomStage.tsx](src/RoomStage.tsx), [room.css](src/room.css) |
| [x] | Năm góc chơi có sẵn, cây cào mở sau khi mua, 10 ảnh pixel, gợi ý ảnh còn thiếu và ảnh tự chọn trên tường | [RoomPanels.tsx](src/RoomPanels.tsx), [picture.ts](src/picture.ts), [room.test.ts](tests/room.test.ts) |
| [x] | v1.2 · Đón chủ, đi theo chuột và ngón tay, khều chân, tha cần câu, hất đồ, khoe bụng, cắn yêu và phản ứng trước ca làm | [RoomStage.tsx](src/RoomStage.tsx), [room.ts](src/room.ts), [pixels.ts](src/pixels.ts), [Care.tsx](src/Care.tsx), [Work.tsx](src/Work.tsx) |
| [x] | v1.3 · Cần câu, trốn tìm, chuyền bóng, đoán hộp và bắt đom đóm ban đêm. Chơi 20 giây, tạm dừng và lưu kỷ lục | [PlayRoom.tsx](src/PlayRoom.tsx), [play.ts](src/play.ts), [playArt.ts](src/playArt.ts), [play.css](src/play.css), [play.test.ts](tests/play.test.ts) |
| [x] | Dùng lại mèo và cảnh phòng khách trong cả năm trò. Vùng chạm theo đồ đạc khi xoay máy. Vẽ lại cần câu, tư thế vồ và đẩy bóng. Đồng hồ, điểm và nút điều khiển ở hai mép màn hình | [RoomStage.tsx](src/RoomStage.tsx), [Wand.tsx](src/Wand.tsx), [furniture.ts](src/furniture.ts), [playLayout.ts](src/playLayout.ts), [playLayout.test.ts](tests/playLayout.test.ts) |

Dùng [pixel.css](src/pixel.css) để chỉnh giao diện chung và [icons.tsx](src/icons.tsx) để thêm biểu tượng. Mèo và bối cảnh được vẽ bằng [pixels.ts](src/pixels.ts) và [scenes.tsx](src/scenes.tsx). Tranh cũ lưu tại [artwork/original](artwork/original). [audio.ts](src/audio.ts) phát hai tệp MP3 trong [public/sounds](public/sounds). Chỉnh mã trong `src/` và tài nguyên trong `public/`. Thư mục `dist/` được tạo lại khi build.

## Những điểm cần giữ khi sửa

- Gắn bó chỉ tăng khi người chơi tự chăm đủ bốn chỉ số. Xu không mua được gắn bó. Bỏ lỡ một ngày không xóa dấu chân.
- Cả ba cách đón đều tốn tổng cộng 600 xu. Xuất xứ chỉ ảnh hưởng giai đoạn đầu. Bác sĩ cho khám trước kể cả khi hết xu.
- Hậu quả phải có cảnh báo. Khi người chơi vắng lâu, hạn chờ hồi sinh 7 ngày bắt đầu **từ lúc mở lại game**. Không thu tiền thật để cứu mèo.
- Dữ liệu nằm trong `localStorage` với khóa `meo-oi-v1` cho bản chính và `meo-oi-trial-v1` cho bản thử. Khi thay cấu trúc `Game` hoặc `Cat`, kiểm tra khả năng đọc bản lưu cũ và chuyển qua lại giữa hai bản. Chưa có đồng bộ giữa thiết bị.
- Mỗi góc chỉ ảnh hưởng tính cách một lần mỗi ngày. Lượt trò chơi kết thúc với ít nhất một điểm được tính cho mục Vui nếu chưa chơi hôm đó. Chơi lại không cộng thêm xu, gắn bó hay dấu chân. Qua ngày xóa lượt dở và danh sách góc đã ghé, giữ ảnh, khung, thói quen và kỷ lục.

## Kế hoạch cho các bản tiếp theo

Thực hiện lần lượt từng mục, thử trên cả bản lưu mới và cũ. Sau mỗi mục, so sánh hiệu năng, tốc độ tải, SEO và Best Practices theo [quy trình đo](#kiểm-tra-cho-mỗi-thay-đổi). Giữ tranh pixel, điều khiển bằng chạm và bàn phím, tùy chọn tắt loa và giảm chuyển động.

1. **Tự động kiểm tra giao diện.** Đưa các lượt thử ký giấy, chăm đủ, tải lại giữa cảnh gắn bó, nhận lương, chuyển bản thử, đổi tuần trong Album và lưu PNG vào repo. Chạy trên Chromium và WebKit.
2. **Độ mượt trên điện thoại thật.** Mở cảnh mưa, đổi mèo, kéo lông vũ, mở album lần đầu, xoay máy, kiểm tra tiếng chuông và tiếng mèo sau khi đổi ứng dụng trên Safari và Chrome. Ghi các khoảng trễ trên 50 ms. Nếu có khựng, đo riêng chi phí vẽ Canvas và ghi bản lưu.

## Khi có thiết bị và tên miền phát hành

- [ ] **Kiểm tra lại thời gian chặn trên điện thoại.** Ghi hiệu năng lúc mở cảnh mưa và chạm gọi mèo trên thiết bị thật. Tìm nguyên nhân nếu thời gian chặn tăng cao như ở lượt mô phỏng đầu tiên.
- [ ] **Kiểm tra lại tên miền khi phát hành.** Đo đủ bốn mục ở trên, kiểm tra phản hồi `/robots.txt` và chính sách lập chỉ mục trên Vercel. Bản cục bộ đã có [robots.txt](public/robots.txt) dạng văn bản.

## Kiểm tra gần nhất · 30/12/2026

| Kiểm tra | Kết quả |
| --- | --- |
| `npm test`, `npm run build` | Đạt 97/97, lần trước 89/89. Thêm 8 bài về ngày chuyển nhà, các kết thúc, thói quen, gia đình mới, kỷ vật, bản lưu cũ, mèo trùng tên và khôi phục tuần. TypeScript, Vite và Prettier đều đạt. |
| Album | Chromium và WebKit vẽ được 9 bộ lông khác nhau và 8 cảnh. Ảnh tuần cũ giữ nguyên sau khi đón bé mới, tải lại hoặc đổi bé. Kiểm tra lối tắt trong Nhật ký, ảnh đôi, giấy hứa, thăm trạm, lời từ biệt, tuần đầu và tuần cuối. Chỉ cho treo ảnh của bé đang nuôi. Bấm Enter đổi tuần vẫn giữ được vị trí bàn phím. Cả hai trình duyệt tải được PNG 1024 × 880 khi đang xem mặt sau. |
| Màn hình nhỏ | Kiểm tra hai mặt ảnh ở 12 kích thước từ 320 × 568 đến 1440 × 900 trên cả hai trình duyệt. Không tràn ngang, thanh nút nằm dưới cùng và không che nội dung ảnh. Thử thêm tên dài, tên trùng và danh sách cần cuộn ngang. |
| Độ mượt | 390 × 844, ngày 115 có mưa trong phòng, loa và chuyển động bật. Mở album rồi lật và đổi tuần 12 lần. Phân vị 95 khoảng cách khung hình là 16,7 ms trên Chromium và 18 ms trên WebKit, tương đương lần đo cảnh gắn bó trước. Chromium không có khoảng trên 50 ms trong 339 mẫu. WebKit có 1 trong 338 mẫu. Ba lượt đo lại từ Nhật ký sau khi chờ 400 ms không có khoảng trên 50 ms trong 763 mẫu Chromium và 769 mẫu WebKit. Cần kiểm tra trên điện thoại thật. |
| Cần câu | Sáu chạm luân phiên ở 390 × 844, Tam thể ngày 3, bật loa và chuyển động, trời mưa. Trung vị từ khi chạm tới lúc mèo di chuyển từ 16 xuống 15,5 ms trên Chromium và từ 11 xuống 9,5 ms trên WebKit. Phân vị 95 khoảng cách khung hình là 16,8 và 18 ms, trước khoảng 17 và 18 ms. Không có khoảng trên 50 ms trong 509 và 506 mẫu. Sau khi xoay ngang và mô phỏng `pagehide`, tiếp tục được cả hai lượt. |
| Tải theo màn hình | Chỉ khi mở Album mới tải gói giao diện, tranh và lời nhắn, gzip 7,15 kB JavaScript và 1,24 kB CSS. Ảnh được dựng khi xem. Bản lưu chỉ thêm trang đang mở. JavaScript phòng khách từ 36,62 lên 36,76 kB, CSS giữ 2,66 kB. Chọn mèo từ 2,21 lên 2,22 kB JavaScript, CSS giữ 1,11 kB. Trò chơi từ 6,73 xuống 6,72 kB JavaScript, CSS giữ 1,94 kB. |
| Best Practices | Không ghi nhận lỗi console hay yêu cầu mạng thất bại trong các lượt chơi trên Chromium và WebKit. Khi tắt loa và chuyển động vẫn lật được ảnh, đổi tuần và tải PNG. Không tải MP3 khi tắt loa. |

### Lần trước · Gắn bó và âm thanh

| Kiểm tra | Kết quả |
| --- | --- |
| `npm test`, `npm run build` | Đạt 89/89, lần trước 80/80. Thêm 8 bài về 100 ngày chăm, người trông, hồi phục, ghi nhớ, bản cũ, bản thử, trạng thái không chơi được, chuyển nhà và cử chỉ. Thêm 1 bài về âm thanh khi mở game. TypeScript và Vite thành công. |
| Âm thanh | Khi được phép tự phát trên Chromium, ghi nhận một tiếng mèo và mưa khi mở trang. Khi bị chặn trên Chromium và WebKit, không tải MP3 trước lần chạm. Chạm gọi bé phát được cả hai tiếng, tắt loa rồi tải lại vẫn im, bật lại phát tiếp. Thử cả khi Chromium thiếu Web Audio. Đo qua sự kiện phát của trình duyệt, chưa kiểm tra loa thiết bị thật. |
| Cảnh gắn bó | Trên Chromium và WebKit, tải lại giữa từng cảnh, chơi lại, so ngày đầu tiên, nhật ký, xu và gắn bó. Thử chọn má bằng cảm ứng và Enter, tạm dừng bằng **Để sau**, mở lại, vào bảng đổi ngoại hình rồi quay về. Xác nhận tranh xoa má khác nhau cho cả 9 ngoại hình. Đo từng bước của cả 5 cảnh ở 12 kích thước từ 320 × 568 đến 1440 × 900, tranh và chữ không bị thanh nút che. |
| Trở về phòng | Xác nhận ngửi tay, nghiêng má, chạy ra cửa, khoe bụng ở các mốc tương ứng. Thử khi có thư chưa đọc và khi bé dỗi hoặc ốm. Không có lỗi console hay yêu cầu mạng thất bại. Khi bật giảm chuyển động, cảnh đứng yên giữa các lần chạm và vẫn đổi tư thế khi tương tác. |
| Độ mượt cảnh mới | Tại 390 × 844, ngày 10 trời mưa, bé Tam thể, loa và chuyển động bật. Trong lúc xoa má và gãi cằm, phân vị 95 khoảng cách giữa hai khung hình trình duyệt là 16,7 ms trên Chromium (170 mẫu) và 18 ms trên WebKit (171 mẫu). Không có khoảng nào trên 50 ms. Tranh pixel cập nhật 10 lần mỗi giây, dùng lại lớp nền và dừng khi ẩn trang. |
| Trò cần câu | Lặp lại sáu lần chạm như lần trước, 390 × 844, bé Tam thể ngày 3, bật mưa, chuyển động và loa. Trung vị từ lúc chạm đến lúc mèo đổi hướng hoặc vị trí từ 15 lên 16 ms trên Chromium, từ 12,5 xuống 11 ms trên WebKit. Phân vị 95 khoảng cách khung hình lần lượt khoảng 17 và 18 ms, trước là 17 và 19 ms. Không có khoảng nào trên 50 ms trong 510 và 505 mẫu. Xoay màn hình, mô phỏng `pagehide` rồi tiếp tục thành công. |
| Tải theo màn hình | Gắn bó tải riêng khi mở, gzip 5,79 kB JavaScript và 0,85 kB CSS. Gói phòng từ 35,79 lên 36,62 kB JavaScript, CSS giữ 2,66 kB. Gói chọn mèo từ 2,19 lên 2,21 kB JavaScript và giữ 1,11 kB CSS. Phần dùng chung trước 1,19 kB, nay tách thành 0,57 kB giấy hứa và 0,77 kB hồ sơ mèo. Gói trò chơi giữ 6,73 kB JavaScript và 1,94 kB CSS. |

### Lần trước · Bản thử, nhịp chơi và thư tháng thứ hai

| Kiểm tra | Kết quả |
| --- | --- |
| `npm test`, `npm run build` | Đạt 80/80, lần trước 68/68. Thêm 12 bài về bản sao, ca làm, phí chăm, thư và ảnh đôi. TypeScript và Vite thành công. |
| Bản thử | Chromium và WebKit ở 320 × 568. Từ ngày 18, cho bản sao vắng 30 ngày, tải lại ở viện, thử hủy rồi xác nhận về bản chính. Ngày, xu, thư, ảnh treo, ca làm 3 điểm còn 12.222 ms đều khớp. Thử cả khi bật và tắt âm thanh, chuyển động. Kiểm thử Node bao phủ bộ nhớ đầy, dữ liệu lỗi, bản cũ và qua ngày thật. |
| Làm thêm và phòng khám | Cả sáu việc trên hai trình duyệt đều cho nhận lương khi đạt điểm thứ năm. Tải lại trước khi nhận vẫn chỉ trả một lần và trừ một ca. Khi có 400 xu và chưa chăm, có thể trả 370 xu để còn 30 xu mua thức ăn và cát. |
| Album và thư | Treo từ album, tải lại, chọn ảnh đôi khác từ khung, trả lời thư, đổi về ảnh thường rồi kiểm tra thư vẫn nhớ ảnh cũ. Ba thư vừa ở 12 kích thước từ 320 × 568 đến 1440 × 900 trên Chromium và WebKit. Cả hai tải được thẻ PNG 1140 × 1300 khi đang treo ảnh đôi. Không có lỗi console hay yêu cầu mạng thất bại. |
| Trò cần câu | Sáu lần chạm xen kẽ ở 390 × 844, bé Tam thể ngày 3, bật mưa, loa và chuyển động. Trung vị từ `pointerdown` tới khung đầu thấy mèo đổi hướng hoặc vị trí giữ 15 ms trên Chromium, từ 6 lên 12,5 ms trên WebKit. Phân vị 95 của khoảng cách giữa khung hình lần lượt giữ khoảng 17 và 19 ms. Không có khoảng nào trên 50 ms trong 509 và 506 mẫu. Cả hai đạt 6 điểm, xoay màn hình và tiếp tục được sau `pagehide`. Mẫu nhỏ trên trình duyệt mô phỏng, cần đo lại WebKit trên iPhone. |
| Tải theo màn hình | Gzip gói phòng từ 32,42 lên 35,79 kB JavaScript, từ 2,44 lên 2,66 kB CSS. Phần Mực trước là 4,26 kB JavaScript, nay tách bảng 1,77 kB và tranh dùng chung 2,03 kB, CSS tăng từ 0,74 lên 0,80 kB. Gói chọn mèo từ 2,20 xuống 2,19 kB JavaScript, giữ 1,11 kB CSS và 1,19 kB dùng chung. Gói trò chơi giữ 6,73 kB JavaScript và 1,94 kB CSS. |

### Nhịp chơi và số xu

Đo tự động trên Chromium 390 × 844 từ ngày ký giấy, tắt loa và chuyển động, đợi 185 ms sau mỗi lần chạm. Cho ăn, thay nước, dọn cát, chăm sức khỏe, vuốt ve rồi làm ba ca cà phê, mỗi ca 40 xu. Mỗi cách đón dùng một phiên riêng. Thời gian dưới đây phản ánh lượt chạy của kịch bản trước và sau khi sửa, chưa đo tốc độ của người chơi thật.

| Cách đón | Chăm bé | Số lần thử lại | Tổng thời gian | Xu còn trong túi | Viện phí còn nợ | Sau khi trả hết |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Nhặt ngoài đường | 3,56 → 3,70 s | 0 | 97,43 → 10,92 s | 630 | 520 | 110 |
| Nhận nuôi ở trạm | 3,62 → 3,69 s | 1 lần cố ý hết giờ | 127,85 → 41,14 s | 510 | 400 | 110 |
| Mua mèo con, ký ngày 5 | 3,58 → 3,71 s | 0 | 97,45 → 10,92 s | 260 | 150 | 110 |

Trước đây kịch bản đủ 5 điểm sau 1,17–1,20 giây nhưng phải chờ tới giây 30 để nhận lương. Nay đạt 5 điểm sau 1,21–1,25 giây là có thể nhận ngay. Ca chưa đạt vẫn có đủ 30 giây và không mất lượt. Số xu cuối ngày giữ nguyên ở cả ba cách đón nên giữ nguyên lương và hạn mức ca.

### Lần trước · Ảnh hồi âm và trò cùng Mực

| Kiểm tra | Kết quả |
| --- | --- |
| `npm test` | Đạt 68/68, bản trước 62/62. Thêm 6 bài về ảnh hồi âm, mốc mở trò, lưu giữa lượt, chơi lại, thay đổi tính cách, chuyển nhà và cử chỉ. |
| `npm run build` | TypeScript và Vite đều thành công |
| Mực và bé | Trên Chromium và WebKit, thử 4 tính cách, chọn sai, quay lại, tải lại, dùng Enter, mở album và chơi lại. Thử cả hai món quà và trường hợp lỡ thư, đối chiếu ảnh trong nhật ký và album sau khi bé chuyển nhà. Không có lỗi console hoặc yêu cầu mạng thất bại. |
| Vuốt và rung chuông | Thử đủ 9 ngoại hình với tư thế tĩnh, vuốt trái, vuốt phải, chạm chuông. Tắt loa không tải MP3. Khi bật loa, kiểm tra Web Audio tạo tín hiệu chuông. Thử đổi ngoại hình sang Ba Tư. Kiểm tra bảng chơi, trò cùng Mực và thư ngày 14 ở 12 kích thước từ 320 × 568 đến 1440 × 900 trên cả hai trình duyệt. |
| Cần câu | Bé quay về phía lông vũ ngay khi nhận lần chạm bắt đầu vồ. Vẫn gộp các thao tác kéo theo nhịp 40 ms. Thử đổi hướng khi kéo, xoay màn hình, mô phỏng `pagehide`, tải lại và chơi tiếp, giữ đủ 2 điểm. |
| Phản hồi trong phòng | Sáu lần chạm xen kẽ hai bên ở 390 × 844, bé Tam thể ngày 3, mưa, loa và chuyển động bật. Đo từ `pointerdown` đến lần gọi `requestAnimationFrame` đầu tiên thấy vị trí hoặc hướng Canvas thay đổi. Trung vị Chromium giảm từ 33,5 xuống 15 ms, WebKit từ 30,5 xuống 6 ms. Phân vị 95 khoảng cách giữa khung hình giữ 17 ms trên Chromium (510 mẫu), tăng từ 18 lên 19 ms trên WebKit (507 mẫu). Không có mẫu trên 50 ms. Đây là phép đo trong trình duyệt mô phỏng, chưa gồm độ trễ phần cứng. |
| Tải theo màn hình | Gzip của gói chọn mèo giữ 2,20 kB JavaScript, 1,11 kB CSS và 1,19 kB JavaScript dùng chung. Gói phòng từ 31,78 lên 32,42 kB JavaScript và 2,30 lên 2,44 kB CSS. Gói trò chơi từ 6,71 lên 6,73 kB JavaScript, CSS giữ 1,94 kB. Phần mới của Mực tải riêng khi mở nội dung liên quan, 4,26 kB JavaScript và 0,74 kB CSS. |

### Các luồng đã kiểm tra ở những phiên trước

| Kiểm tra | Kết quả |
| --- | --- |
| [Chọn mèo](artwork/kitten-picker.png) | Trên Chromium và WebKit, thử cả hai bảng chọn ở 12 kích thước từ 320 × 568 tới 1440 × 900, có tắt loa và giảm chuyển động. Kiểm tra 9 hình khác nhau ở cả bảng chọn và phòng. Tải lại khi đang nhập tên, ký giấy hứa, hủy rồi áp dụng ngoại hình mới, chơi cần câu. Bản lưu cũ không có mã ngoại hình vẫn hiện đúng mèo. |
| Ba lá thư mới | Thử gấp cá, thắt nơ đỏ, giữ hạt thủy tinh, mở nhật ký và tải lại trên cả hai trình duyệt. Thử xuất thẻ 30 ngày với sao giấy, nơ xanh, chuông và mèo Anh lông ngắn. Không thấy lỗi console hay yêu cầu mạng thất bại. |
| Chọn trò trên Chromium và WebKit | Cả năm lựa chọn và nút quay lại đều vừa trong 12 kích thước thử, kể cả 320 × 568 và 568 × 320. Đợi bé tự tha cần câu, chạm bé và xác nhận đúng trò, đúng mèo. |
| Phòng khách trên Chromium và WebKit | Kiểm tra tâm vùng chạm ở 12 kích thước từ 320 × 568 đến 1440 × 900, cả dọc và ngang. Chơi sáu góc, vuốt cây cào, mở lại ở bước 2/3, hoàn thành bằng bàn phím, thay ảnh rồi tải lại. Đã kiểm tra tắt loa, tắt chuyển động và tùy chọn giảm chuyển động của hệ điều hành. Không gặp lỗi console hoặc yêu cầu mạng thất bại. |
| Trò chơi trên Chromium và WebKit | Kiểm tra cùng một phần tử Canvas của mèo trước và sau khi vào trò. Thử thanh điểm, nút và vùng chơi của cần câu, bóng và hộp ở 12 kích thước từ 320 × 568 đến 1440 × 900. Ghi điểm cả năm trò khi tắt loa và chuyển động. Thử đổi hướng kéo bằng cảm ứng mô phỏng trên Chromium, chuột trên WebKit, chuyền bóng bằng chuột và điều khiển bằng bàn phím. Escape lùi đúng một màn hình. Không có lỗi console hoặc yêu cầu mạng thất bại. |
| Tạm dừng | Tạm dừng và tải lại từng trò sau 1 điểm. Thử tiếp tục, mô phỏng pagehide và xoay màn hình giữa lượt trốn tìm. Tiếp tục lượt cần câu ngày 30 đến hết giờ, nhận một dấu chân, 20 xu và một báo cáo. Tải lại vẫn có kỷ lục, không cộng xu lần nữa. |
| Tải theo màn hình | Sau khi chạm để đón bé, gói chọn mèo tải 2,20 kB JavaScript, 1,11 kB CSS và 1,19 kB JavaScript dùng chung với phòng, theo kích thước gzip. Gói phòng riêng tăng từ 30,07 lên 31,78 kB JavaScript, từ 2,10 lên 2,30 kB CSS. Gói trò chơi từ 6,65 lên 6,71 kB JavaScript, CSS giữ 1,94 kB. |
| Chuyển động khi chơi | Đo khoảng cách giữa các lần gọi `requestAnimationFrame` ở 390 × 844, có mưa và bật loa. Thử sáu lần vồ lông vũ với bé Tam thể. Phân vị 95 giữ 17 ms trên Chromium (510 mẫu), giảm từ 19 xuống 18 ms trên WebKit (507 mẫu). Không có khoảng nào trên 50 ms trong lần đo cuối. Vòng chơi cập nhật mỗi 40 ms. Nhờ dùng lại hình khi tư thế giữ nguyên, chỉ cần vẽ lại mèo 157/213 lần trên Chromium và 143/192 lần trên WebKit. |
| Focus trên Chromium và WebKit | Thử chuột, cảm ứng mô phỏng và bàn phím. Khi mở, quay lại hoặc tải lại hộp thoại, vùng tiêu đề nhận focus, nút đóng và nút quay lại không có viền xanh. Thử điều hướng qua công tắc bật và tắt, Enter, Escape, hộp thoại đầu ngày có khóa và màn hình đi ngủ sau khi chăm đủ. Không có lỗi console hay yêu cầu mạng thất bại, kể cả khi tắt loa và chuyển động. |
| Chromium và WebKit | Đã thử ký giấy, chăm đủ, tải lại và đi ngủ ở kích thước màn hình điện thoại |
| Tư thế trên Chromium và WebKit | Đã thử ba màu lông, bốn món quà, dỗ bằng pate, khám bệnh, tắt âm thanh và chuyển động, tải lại bản lưu. Không ghi nhận lỗi console hay tải tài nguyên. |
| Âm thanh trên Chromium và WebKit | Đo tín hiệu Web Audio của mưa và mèo khi chạm lần đầu, dùng chuột và bàn phím, mô phỏng ẩn rồi hiện tab và ngắt âm thanh giữa tiếng meo. Đã thử tải lại khi tắt loa, bật lại và tắt chuyển động. Không có lỗi console hay lỗi tải tệp. |
| Tiếng mèo trong phòng khách | Trên Chromium và WebKit, sau khi đón bé, đo được hai tiếng tự kêu tiếp theo khi chưa ăn. Bé ngừng gọi lúc mở bảng cho ăn hoặc tắt loa. Sau bữa ăn, tiếng kêu nhẹ và thưa hơn. Mỗi lượt thử chỉ tải `meow.mp3` một lần. |
| Chromium | Đã thử đủ sáu việc làm thêm, đổi tên trước ngày 5, hồi sinh, gửi trạm và tải báo cáo PNG |
| Bản lưu trên Chromium và WebKit | Tải lại giữa lúc nhập tên, ký, đọc hồi âm và xúc cát. Chăm đủ 5 việc, ẩn trang khi đạt 5 điểm, tiếp tục ca rồi nhận lương đúng một lần. Rời trang, quay lại bằng nút Back và mở lại cùng URL vẫn giữ mèo, tiền, tiến trình và màn hình. |
| Footer | Đã đo vị trí trước và sau khi cuộn ở 320 × 568, 667 × 375, 768 × 1024 và 1440 × 900. Mép dưới nhóm nút trùng đáy hộp thoại chọn mèo và đọc thư. Thử thêm màn hình 390 × 844, nhật ký, cài đặt, chăm sóc và làm thêm. |
| Loa mặc định | Trên cả hai trình duyệt có tín hiệu mưa và tiếng mèo sau lần chạm đầu, im khi ẩn trang hoặc tắt loa, có tiếng sau khi quay lại và chạm. Thử phát trực tiếp MP3 khi tắt Web Audio. Không có lỗi console hoặc HTTP trong các luồng thử. Chưa nghe trên loa điện thoại thật vì chỉ có trình duyệt mô phỏng. |

### Mốc đo màn hình mở đầu

Lighthouse 13.9.1 trên bản build cục bộ, chưa có bản lưu. Mỗi cột là trung vị của ba lượt cho từng cấu hình. Các điểm tính trên thang 100. Các chỉ số trong bảng giữ nguyên so với bản có năm cảnh gắn bó và cập nhật âm thanh ở độ chính xác hiển thị.

| Cấu hình | Performance | FCP | LCP | TBT | CLS | SEO | Best Practices |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Điện thoại mô phỏng | 100 | 0,75 s | 0,75 s | 0 ms | 0,001 | 100 | 100 |
| Máy tính | 100 | 0,20 s | 0,20 s | 0 ms | 0,001 | 100 | 100 |

Dung lượng tải đầu trong Lighthouse tăng 127 byte, từ 124.232 lên 124.359 byte. Trong lượt thử chặn tự phát trên Chromium và WebKit, mỗi tệp phông chữ chỉ tải một lần. Sau lần chạm đầu tiên mới tải bảng chọn mèo, giấy hứa, hồ sơ, 260.157 byte tiếng mưa và 44.901 byte tiếng mèo. Mở lại khi đã tắt loa không tải MP3. Cả sáu lượt Lighthouse đều đạt 100 cho Performance, Accessibility, SEO và Best Practices.

Trước khi tối ưu âm thanh, bản có năm cảnh gắn bó đạt 97 điểm Performance trên mobile với TBT 202,5 ms. Hai lượt mở Chromium mới mất 76 và 86 ms chỉ để tạo `AudioContext`, ngay cả khi trình duyệt chặn tự phát. Nay game thử phát tiếng chào với `preload="none"` và mở Web Audio khi phát được hoặc khi người chơi chạm. Sáu lượt Lighthouse đều có TBT 0 ms. Chỉ số này đo lúc tải trang. Một lần chạm đầu trên Chromium còn mất 87 ms để khởi tạo âm thanh, trên WebKit dưới 1 ms. Khi có thiết bị thật, đo lại từ lúc chạm đến khi nghe tiếng và nhìn thấy phản hồi.

Tiêu đề, mô tả và ngôn ngữ `vi` có sẵn trong HTML. Không có thẻ `noindex`. Đường dẫn `/robots.txt` vẫn trả `text/plain` và không chặn đường dẫn nào. Chưa đo trên tên miền phát hành hay điện thoại thật vì chỉ chạy bản preview cục bộ. Khi phát hành cần kiểm tra lại việc lập chỉ mục, khả năng phát loa sau khi đổi ứng dụng và độ mượt trong phòng.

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
| 30/12/2026 | Bật sẵn âm thanh, ghim nút cuối hộp thoại, lưu ca làm và thêm Bưu điện bên cửa sổ | 36 bài đạt, build thành công. Kiểm tra trên Chromium và WebKit. Performance di động 97 → 98, tải đầu giảm 5,5%, SEO 91, Best Practices 100 | Thử loa và bàn phím trên thiết bị thật, kiểm tra `/robots.txt` khi phát hành |
| 30/12/2026 | Bỏ viền xanh của nút và ngăn tự chọn nút đầu tiên khi mở hộp thoại | 36 bài đạt, build thành công. Thử chuột, cảm ứng và bàn phím trên Chromium và WebKit. Đã đo Lighthouse và chạy đối chứng di động | Đo TBT trên điện thoại thật và kiểm tra `/robots.txt` trên tên miền phát hành |
| 30/12/2026 | Bé tự đi lại, bốn tính cách, sáu góc chơi, 10 ảnh, thời tiết và giờ trong ngày. Bổ sung `robots.txt` | 43 bài đạt, build thành công. Performance mobile 95 → 97, desktop 100, tải đầu giảm 479 byte, SEO 91 → 100, Best Practices 100 | Đo bốn mục trên tên miền phát hành và kiểm tra chuyển động, âm thanh trên điện thoại thật |
| 30/12/2026 | v1.2 và v1.3 · Bé chủ động tương tác, năm trò trực tiếp, kỷ lục và lưu lượt đang chơi | 52 bài đạt, build thành công. Performance mobile 97 → 98, desktop 100, tải đầu tăng 316 byte, SEO và Best Practices giữ 100 | Thử cảm ứng và âm thanh trên điện thoại thật, đo lại bốn mục khi phát hành |
| 30/12/2026 | Năm trò dùng mèo và căn phòng hiện tại. Thêm cần câu có chuông, chùm lông vũ, động tác vồ và đẩy bóng. Chỉnh bảng chọn trò và điều khiển cho màn hình dọc, ngang | 56 bài đạt, build thành công. Performance giữ 98 trên điện thoại và 100 trên máy tính, tải đầu tăng 314 byte, SEO và Best Practices giữ 100 | Kiểm tra độ dịch chuyển bố cục, thao tác kéo và loa trên điện thoại thật. Đo lại bốn mục khi phát hành |
| 30/12/2026 | Chọn và đổi 9 ngoại hình, thêm ba thư của Mực và kỷ vật, tối ưu cảnh mưa và việc vẽ mèo | 62 bài đạt, build thành công. Performance giữ 98 trên mobile và 100 trên desktop, tải đầu giảm 185 byte. CLS còn 0,001 trên cả hai cấu hình. SEO và Best Practices giữ 100 | Đo trên điện thoại thật và khi phát hành, tiếp tục nhánh thư có ảnh hồi âm từ Mực |
| 30/12/2026 | Ảnh hồi âm ngày 14, bốn trò cùng Mực từ ngày 7, album ảnh đôi, vuốt má và rung chuông. Cần câu phản hồi ngay lúc bắt đầu vồ | 68 bài đạt, build thành công. Performance giữ 98 trên mobile và 100 trên desktop. Tải đầu tăng 416 byte, FCP và LCP giữ 0,75 s và 0,20 s. SEO, Best Practices và Accessibility giữ 100 | Tách bản lưu thử, đo nhịp chăm và cân bằng xu. Thử lại trên điện thoại thật và đo bốn mục khi phát hành |
| 30/12/2026 | Bản chơi thử độc lập, trả lương từ điểm thứ năm, chừa xu chăm bé, treo ảnh đôi và ba thư tháng thứ hai | 80 bài đạt, build thành công. Performance giữ 98 và 100. Tải đầu tăng 346 byte, FCP và LCP giữ 0,75 s và 0,20 s. SEO, Best Practices và Accessibility giữ 100 | Thêm cử chỉ theo ngày gắn bó, kiểm tra phản hồi trên iPhone và đo lại bốn mục khi phát hành |
| 30/12/2026 | Năm cảnh gắn bó, chào theo mức độ thân thiết, nhớ bên má xoa lần đầu. Khởi tạo Web Audio khi phát được tiếng chào hoặc khi người chơi chạm | 89 bài đạt, build thành công. Performance mobile 98 → 100, desktop giữ 100. Tải đầu tăng 169 byte, FCP và LCP giữ 0,75 s và 0,20 s. SEO, Best Practices và Accessibility giữ 100 | Đưa kỷ vật vào ảnh từ nhà mới. Kiểm tra lần chạm đầu và loa trên điện thoại thật, đo lại bốn mục khi phát hành |
| 30/12/2026 | Tám cảnh ở nhà mới, kỷ vật và lời nhắn theo từng bé. Lật ảnh, đổi tuần, khôi phục trang và tải PNG | 97 bài đạt, build thành công. Performance, Accessibility, SEO và Best Practices giữ 100. Tải đầu tăng 127 byte. FCP và LCP giữ 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính. TBT giữ 0 ms | Đưa kiểm thử giao diện vào repo. Kiểm tra lần mở album và loa trên điện thoại thật. Chưa có tên miền phát hành để đo lại bốn mục trên Vercel |
