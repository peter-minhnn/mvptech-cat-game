# Mèo Ơi! — Tiến trình phát triển

**Cập nhật ngày 30/12/2026** · v1.12 có [Hành trình của bé](README.md#hành-trình-của-bé) trong Nhật ký và 16 [cảnh thử trên điện thoại](README.md#thử-trên-điện-thoại) tại `/?kiemtra=1` dùng bản lưu riêng. [`npm run check`](README.md#kiểm-tra-trước-khi-phát-hành) chạy 54 tình huống trên cả Chromium lẫn WebKit và giữ ảnh chụp cùng bản ghi khi lỗi trong `test-results/`.

## Bắt đầu phiên tiếp theo

**Việc đề xuất làm trước** — Trên điện thoại, thử đi từ **Hành trình của bé** vào **Theo dấu chân Mực** và **Khách ghé vườn**, so sánh với kết quả mô phỏng. Đo hiệu năng, tốc độ tải, SEO và Best Practices sau mỗi thay đổi.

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

Chạy `npm run check` để kiểm thử và build. Sau khi Playwright đóng máy chủ kiểm thử, chạy `npm run preview`. Dùng hồ sơ trình duyệt riêng. Trên URL preview, chạy Lighthouse ở chế độ Navigation với bộ nhớ đệm trống, ba lượt Mobile và ba lượt Desktop. Ghi trung vị từng chỉ số, phiên bản Lighthouse và màn hình đã đo. So sánh các lần đo cùng điều kiện.

## Phần đã làm

| Trạng thái | Tính năng | Tệp cần mở |
| --- | --- | --- |
| [x] | v1.12 · Hành trình của bé trong Nhật ký, sáu mốc, gợi ý theo ngày và lối tắt. Đọc theo trang để mở nhanh Nhật ký dài | [Journey.tsx](src/Journey.tsx), [journeyGame.ts](src/journeyGame.ts), [journeyArt.ts](src/journeyArt.ts), [journey.css](src/journey.css), [Notes.tsx](src/Notes.tsx), [journey.test.ts](tests/journey.test.ts), [journey.spec.ts](tests/e2e/journey.spec.ts) |
| [x] | v1.11 · Bướm Mơ và Sẻ Nâu, chọn chỗ đậu, cất ảnh từng chậu trong Album và tải PNG. Nút Kết quả đi cùng cụm điều khiển khi về phòng | [gardenVisit.ts](src/gardenVisit.ts), [GardenGuest.tsx](src/GardenGuest.tsx), [guestArt.ts](src/guestArt.ts), [GardenPhoto.tsx](src/GardenPhoto.tsx), [PhoneCheck.tsx](src/PhoneCheck.tsx), [phone.css](src/phone.css), [trail.spec.ts](tests/e2e/trail.spec.ts), [garden.spec.ts](tests/e2e/garden.spec.ts) |
| [x] | v1.10 · Vườn sao bên cửa sổ, bốn loài hoa từ giấc mơ, ba mẫu chậu, tưới hai ngày, lưu từng giọt, trưng cây và xem hoa trong Album | [garden.ts](src/garden.ts), [gardenGame.ts](src/gardenGame.ts), [GardenRoom.tsx](src/GardenRoom.tsx), [GardenPlant.tsx](src/GardenPlant.tsx), [gardenArt.ts](src/gardenArt.ts), [garden.css](src/garden.css), [garden.test.ts](tests/garden.test.ts), [garden.spec.ts](tests/e2e/garden.spec.ts) |
| [x] | v1.9 · Mơ cùng bé, hai giấc mơ theo quà của Mực, bốn lời kể buổi sáng, hai cảnh thử điện thoại | [dream.ts](src/dream.ts), [dreamGame.ts](src/dreamGame.ts), [DreamRoom.tsx](src/DreamRoom.tsx), [dreamArt.ts](src/dreamArt.ts), [dream.css](src/dream.css), [dream.test.ts](tests/dream.test.ts), [dream.spec.ts](tests/e2e/dream.spec.ts) |
| [x] | v1.8 · Theo dấu chân Mực, hai tuyến câu đố, bé đánh hơi và tha quà, lưu từng dấu, chơi lại và xem quà trong Album | [trail.ts](src/trail.ts), [trailPath.ts](src/trailPath.ts), [TrailRoom.tsx](src/TrailRoom.tsx), [useTrailCat.ts](src/useTrailCat.ts), [TrailGift.tsx](src/TrailGift.tsx), [trail.css](src/trail.css), [trail.test.ts](tests/trail.test.ts), [trail.spec.ts](tests/e2e/trail.spec.ts) |
| [x] | v1.7 · Bưu thiếp từ Mực, hai màu dấu chân, ảnh lưu trong Album, xuất PNG và cảnh thử riêng | [postcard.ts](src/postcard.ts), [postcardStory.ts](src/postcardStory.ts), [PostcardPanel.tsx](src/PostcardPanel.tsx), [postcardArt.ts](src/postcardArt.ts), [mucArt.ts](src/mucArt.ts), [postcard.css](src/postcard.css), [postcard.test.ts](tests/postcard.test.ts), [postcard.spec.ts](tests/e2e/postcard.spec.ts) |
| [x] | v1.6 · Ba bạn mèo qua cửa sổ, bảy lần gặp, dây đèn và ảnh đêm hội theo lựa chọn, cảnh thử trên điện thoại | [neighbors.ts](src/neighbors.ts), [neighborStories.ts](src/neighborStories.ts), [NeighborsPanel.tsx](src/NeighborsPanel.tsx), [PorchArt.tsx](src/PorchArt.tsx), [neighbors.css](src/neighbors.css), [neighbors.test.ts](tests/neighbors.test.ts), [neighbors.spec.ts](tests/e2e/neighbors.spec.ts) |
| [x] | v1.5 · Xem trước, mua và đổi giỏ ngủ, thảm, phản ứng của bé và cảnh thử trên điện thoại | [decor.ts](src/decor.ts), [DecorShop.tsx](src/DecorShop.tsx), [DecorArt.tsx](src/DecorArt.tsx), [decor.css](src/decor.css), [RoomStage.tsx](src/RoomStage.tsx), [decor.test.ts](tests/decor.test.ts), [decor.spec.ts](tests/e2e/decor.spec.ts) |
| [x] | v1.4 · Bốn kỹ năng, cử chỉ, bé chủ động biểu diễn, chờ ở cửa và kỷ niệm đập tay ngày mưa | [skills.ts](src/skills.ts), [Training.tsx](src/Training.tsx), [TrickCat.tsx](src/TrickCat.tsx), [trainingArt.ts](src/trainingArt.ts), [training.css](src/training.css), [skills.test.ts](tests/skills.test.ts), [skills.spec.ts](tests/e2e/skills.spec.ts) |
| [x] | Khôi phục âm thanh khi quay lại, chờ trình duyệt mở loa khi rung chuông. Bốn cảnh mẫu dùng bộ nhớ riêng, đo thời gian phản hồi, bỏ thời gian ẩn trang và sao chép kết quả | [audio.ts](src/audio.ts), [main.tsx](src/main.tsx), [PhoneCheck.tsx](src/PhoneCheck.tsx), [phoneMeter.ts](src/phoneMeter.ts), [phone.spec.ts](tests/e2e/phone.spec.ts) |
| [x] | Giữ Nhật ký khi tải ảnh, hiện album ngay khi sẵn sàng. Có thể đóng Nhật ký lúc mạng chậm | [Life.tsx](src/Life.tsx), [memories.spec.ts](tests/e2e/memories.spec.ts) |
| [x] | Chơi thử tự động trên bản build. Kiểm tra bản mới, bản lưu cũ, bản thử, khôi phục khi tải lại, hai loại PNG, mưa, loa, cần câu và SEO | [playwright.config.ts](playwright.config.ts), [game.ts](tests/e2e/game.ts), [daily.spec.ts](tests/e2e/daily.spec.ts), [memories.spec.ts](tests/e2e/memories.spec.ts), [browser.spec.ts](tests/e2e/browser.spec.ts) |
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
- Riêng cuộc tìm quà lưu từng dấu đúng và ngày mở quà trên bưu thiếp của bé. Sang ngày vẫn giữ được các dấu đã tìm. Chơi ngược chỉ là một lượt xem lại, không ghi đè quà hay thêm dòng vào Nhật ký.
- Giấc mơ chỉ mở khi bé đã nhận quà và ngủ sau khi được chăm đủ. Giữ từng bước trong đêm. Sang ngày, chỉ ghi chuyện nếu người chơi đã hoàn thành cả ba bước, rồi xóa tiến độ đêm cũ.
- Mỗi kết thúc giấc mơ mở một hạt cho đúng bé, kể cả khi chỉ có lời kể v1.9. Sau ba giọt đầu, phải sang ngày khác mới tưới tiếp để hoa nở. Không trừ xu, không mất cây nếu bỏ lỡ ngày và không ghi trùng hoa khi mơ lại.
- Mỗi chậu đã nở giữ một ảnh. Có thể đổi chỗ đậu trước khi chụp. Lưu ngày, màu lông, chậu và vị trí để vẽ lại ảnh khi cần. Không lưu dữ liệu PNG vào bản chơi. Nút Kết quả chỉ có ở trang đo và phải chạm được cả trong lẫn sau trò tìm quà.

## Kế hoạch cho các bản tiếp theo

Thực hiện lần lượt từng mục, thử trên cả bản lưu mới và cũ. Sau mỗi mục, so sánh hiệu năng, tốc độ tải, SEO và Best Practices theo [quy trình đo](#kiểm-tra-cho-mỗi-thay-đổi). Giữ tranh pixel, điều khiển bằng chạm và bàn phím, tùy chọn tắt loa và giảm chuyển động.

1. **Đề xuất v1.13 · Thư mời từ khu vườn.** Sau bức ảnh đầu tiên, để Mực gửi một mẩu thư nhắc đến đúng vị khách và chỗ đậu bé đã chọn. Cùng bé chọn một món trang trí bậu cửa để đón vị khách thứ hai. Với bé đã có đủ hai ảnh, mở ngay kỷ niệm chung trong Album. Giữ lựa chọn khi tải lại và tách bản thử. Đo hiệu năng khi chạm thư, tốc độ tải đầu và tải tranh, kiểm tra SEO và Best Practices theo bốn mục trên.
2. **Độ mượt trên điện thoại thật.** Người chơi đã xác nhận nghe được tiếng trên điện thoại. Đo khi kéo lông vũ, mở album, tập với bé và xoay máy. Kiểm tra chuông và tiếng mèo sau khi đổi ứng dụng trên Safari và Chrome. Ghi các khoảng trễ trên 50 ms.

## Khi có thiết bị và tên miền phát hành

- [ ] **Kiểm tra lại thời gian chặn trên điện thoại.** Ghi hiệu năng lúc mở cảnh mưa và chạm gọi mèo trên thiết bị thật. Tìm nguyên nhân nếu thời gian chặn tăng cao như ở lượt mô phỏng đầu tiên.
- [ ] **Kiểm tra lại tên miền khi phát hành.** Đo đủ bốn mục ở trên, kiểm tra phản hồi `/robots.txt` và chính sách lập chỉ mục trên Vercel. Bản cục bộ đã có [robots.txt](public/robots.txt) dạng văn bản.

## Kiểm tra gần nhất · 30/12/2026

| Kiểm tra | Kết quả v1.12 |
| --- | --- |
| `npm run check` | Node.js đạt 149/149 so với 144/144. Playwright đạt 54/54 trên mỗi trình duyệt, tổng 108/108 so với 98/98. TypeScript, Vite, Prettier trên mã đã sửa và `git diff --check` đều đạt. |
| [Hành trình của bé](artwork/journey.png) | Chơi tại `/` với bản lưu riêng. Đã thử đọc Nhật ký, xem mốc khóa, quay lại hôm nay, tải lại và tiếp tục đúng dấu chân. Từ bản đồ vào gặp bạn, đọc thiếp, tắt đèn, tiếp tục giấc mơ, đón Bướm Mơ, chụp ảnh, xem Album và gieo hạt thứ hai. Đóng Nhật ký khi tải chậm vẫn về phòng. Cảnh thử ở `/?kiemtra=1` giữ nguyên bản chính. |
| Bản lưu | Tiến độ tính theo ngày bé về nhà, kể cả khi đón bé sau nhiều ngày, lỡ hẹn hoặc chơi từ bản ghi giấc mơ cũ. Chụp một ảnh đạt 6/6. Vẫn có gợi ý đến vị khách thứ hai. Khi xem hạt mới, chậu đã trồng vẫn ở cửa sổ. |
| Giao diện | Sáu trạng thái × 16 kích thước × hai trình duyệt. Đã thử tên dài, xoay máy, giảm chuyển động và tắt tiếng. Cả 192 lượt đều vừa hộp thoại. Tâm sáu mốc và hai nút cuối đều chạm được. Không tải MP3 khi tắt loa. |
| Hiệu năng trong phòng | Đo trước và sau trên Tam thể ngày 24, 390 × 844, có mưa, bật loa và chuyển động. Nhật ký 1.000 dòng mẫu, hiển thị 30 dòng trước và cho đọc hết. Từ sự kiện `click` đến khung hình đầu có nội dung, lần mở đầu giảm từ 344/62 ms xuống 7/9 ms trên Chromium/WebKit. Trung vị ba lần từ 44/46 xuống 16/13 ms. Lần đầu mở bản đồ mất 32/27 ms, từ đó vào trò tìm quà mất 32/13 ms. |
| Độ mượt | P95 giữa các khung hình giữ 17,5/18 ms. Khi mở Nhật ký ba lần rồi đi tìm quà, Chromium có một khoảng trên 50 ms (112 ms trong 248 mẫu), WebKit không có (247 mẫu). Trước thay đổi, riêng ba lần mở Nhật ký có hai khoảng 114 và 54 ms trên Chromium. Phép đo bổ sung ghi nhận 84 ms tạo `AudioContext` ở lần chạm đầu, trước `click`. Thời gian này chưa tính vào thời gian mở Nhật ký. | Khi tắt loa, không có khoảng trên 50 ms trong 114 mẫu ở lượt đối chứng trên Chromium.
| Tốc độ tải | [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, trung vị FCP/LCP 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính. TBT 0 ms, CLS 0,001. Tải đầu tăng 74 byte. JS sau gzip của màn đầu từ 89,88 lên 89,89 kB, phòng từ 39,52 lên 39,83 kB. Chromium tải thêm 7.342 byte khi mở bản đồ lần đầu, gồm JS, CSS và luật khách ghé vườn. |
| SEO | Giữ 100. Tiêu đề, mô tả và ngôn ngữ tiếng Việt có trong HTML. Trang game cho phép lập chỉ mục, trang thử có `noindex`. Cả hai trình duyệt nhận `/robots.txt` với mã 200, `text/plain` và không có đường dẫn bị chặn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không có cảnh báo. Không ghi nhận lỗi console, HTTP hay yêu cầu thất bại trong các lượt đo. Chỉ đo preview cục bộ vì chưa có điện thoại kết nối và chưa phát hành v1.12. Tiếp theo kiểm tra từ lúc chạm đến lúc nghe tiếng trên Safari iPhone và Chrome Android, đo lại bốn mục trên Vercel khi phát hành. |

### Lần trước · Khách ghé vườn

| Kiểm tra | Kết quả v1.11 |
| --- | --- |
| `npm run check` | Node.js đạt 144/144 so với 141/141. Playwright đạt 49/49 trên mỗi trình duyệt, tổng 98/98 so với 92/92. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đều đạt. |
| [Nút Kết quả](artwork/trail-controls.png) | Trên trang thử, nút theo cụm công cụ hiện tại. Khi trở về phòng ở 1464 × 702, nút nằm dưới loa và cài đặt. Ở điện thoại hẹp, ba nút nằm cùng hàng. Kiểm tra 33 kích thước khác nhau trên Chromium và WebKit, khi đang tìm quà và sau khi rời trò. Đã thử đóng sớm, bật tắt tiếng, mở cài đặt, vào lại trò và mở quà. |
| [Khách ghé vườn](artwork/guests.png) | Chạy game chính tại `/` trên cả hai trình duyệt, từ bản lưu riêng có đủ lượt gặp bạn ngày 17. Hồi âm xanh, tìm quà, mơ theo Mây hồng, gieo hạt, tưới hai ngày và chụp ảnh Sẻ Nâu trên đầu bé ngày 19. Giả lập hai lần đổi ngày. Xem được ảnh trong Album. Nút Kết quả chỉ có trên trang thử. |
| Bản lưu | Thử 72 tổ hợp của 9 màu lông, 4 loài hoa và 2 chỗ đậu. Chụp ở bản chơi thử nhiều ngày giữ nguyên vị trí đã chọn ở bản chính và không thêm ảnh vào đó. Kiểm tra ảnh sau khi đổi bé trùng tên, tải lại, vắng một tuần có người trông, lựa chọn cũ, sai ngày và màu lông lỗi. Đã tải và giải mã tệp PNG 1536 × 1260 từ vườn và Album. |
| Giao diện | Hai khách × năm trạng thái × 17 kích thước trên mỗi trình duyệt. Cả 340 lượt đều đạt kiểm tra vùng chạm, khung hình và tràn màn hình. Đã thử xoay máy, bàn phím, tắt loa và giảm chuyển động. |
| Hiệu năng khi chơi | Cùng Tam thể ngày 24, phòng có mưa, 390 × 844, bật âm thanh và chuyển động. Một lượt từ bấm mở vườn đến khung hình đầu mất 28/27 ms ở Chromium/WebKit so với 18/29 ms ở v1.10. Lần này vườn tải thêm tranh và hành vi của khách. Trung vị ba lần hứng sương là 14/12 ms so với 13/10 ms. Lần chụp ảnh mất 15/11 ms. |
| Độ mượt | Từ mở vườn đến nở hoa, làm quen, đổi chỗ, chụp ảnh rồi về phòng, P95 giữa hai khung hình là 17,5/18 ms so với 17,7/18 ms. Không có khoảng trên 50 ms trong 590 và 592 mẫu. |
| Tốc độ tải | [Lighthouse](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100. Trung vị FCP/LCP 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính, TBT 0 ms, CLS 0,001. Tải đầu giảm 14 byte. JS mở đầu sau gzip giữ 89,88 kB, phòng từ 39,47 lên 39,52 kB. Chromium tải 8.183 byte JS và CSS khi mở vườn so với 5.396 byte. Khi mở Album có ảnh khách, tải thêm 1.596 byte cho phần ảnh. |
| SEO | Giữ 100. Kiểm tra tiêu đề, mô tả, tiếng Việt, quyền lập chỉ mục, nội dung `/robots.txt` và `noindex` trên trang đo. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không có cảnh báo. Không ghi nhận lỗi console, HTTP hay yêu cầu thất bại khi chơi. Tắt loa không tải MP3. Chỉ đo preview cục bộ do chưa có điện thoại kết nối và chưa phát hành v1.11. Tiếp theo thử loa, đổi hướng và tải ảnh trên Safari iPhone, Chrome Android rồi đo lại bốn mục trên Vercel khi phát hành. |

### Lần trước · Vườn sao bên cửa sổ

| Kiểm tra | Kết quả v1.10 |
| --- | --- |
| `npm run check` | Node.js đạt 141/141 so với 135/135. Playwright đạt 46/46 trên mỗi trình duyệt, tổng 92/92 so với 86/86. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đều đạt. |
| [Vườn sao bên cửa sổ](artwork/garden.png) | Bốn kết thúc giấc mơ, ba chậu, hai lần tưới vào hai ngày khác nhau. Thử bản lưu v1.9, nhận nuôi muộn, dữ liệu hỏng, tải lại giữa lượt, chạm trùng, vắng một tuần có người trông và hai chậu riêng. Đã xem cả bốn loài trong Album của bé chuyển nhà sau khi nhận bé mới trùng tên. |
| Bản lưu | Thử 36 tổ hợp của 9 màu lông, 2 màu mực và 2 kết thúc khi qua lại giữa bản chính và bản chơi thử nhiều ngày. Hoa nở ở bản thử, bản chính vẫn giữ đúng một giọt. Hai cảnh mẫu trên điện thoại dùng bộ nhớ phiên riêng. |
| Giao diện | Mỗi trình duyệt kiểm tra năm giai đoạn của cây ở 15 kích thước từ 320 × 568 và 568 × 320 đến 1440 × 900. Đã sửa lỗi chậu bị thu về chiều rộng 0 trên WebKit và thu gọn phần hướng dẫn khi xoay ngang. Cả 150 lượt đều đạt kiểm tra vùng chạm, khung hình và tràn màn hình. Thử thêm bàn phím, giảm chuyển động và tắt loa. |
| Hiệu năng khi chơi | Tam thể ngày 24, phòng có mưa, 390 × 844, bật âm thanh và chuyển động. Từ bấm đến khung hình đầu tiên của vườn mất 18/29 ms trên Chromium/WebKit, so với 31/29 ms khi mở giấc mơ ở v1.9. Trung vị ba lần hứng sương là 13/10 ms, so với 13,5/10,5 ms khi chọn trong giấc mơ. Đây là hai cảnh khác nhau. |
| Độ mượt | Từ lúc mở vườn qua ba lần hứng sương, hoa nở và trở về phòng, P95 giữa hai khung hình là 17,7/18 ms trên Chromium/WebKit so với 17,4/18 ms. Không có khoảng trên 50 ms trong 311 và 310 mẫu. |
| Tốc độ tải | [Lighthouse](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100. FCP/LCP 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính, TBT 0 ms, CLS 0,001. Tải đầu tăng 258 byte. JS mở đầu sau gzip từ 89,60 lên 89,88 kB, phòng từ 38,98 lên 39,47 kB. Trên Chromium, hình cây dùng chung tải 1.685 byte khi có hạt trong phòng. Mở vườn lần đầu mới tải thêm 5.396 byte JS và CSS. |
| SEO | Giữ 100. Đã kiểm tra tiêu đề, mô tả, ngôn ngữ, quyền lập chỉ mục, `/robots.txt` và `noindex` của trang đo. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không có cảnh báo. Không ghi nhận lỗi console, HTTP hay yêu cầu mạng thất bại khi thử vườn. Tắt loa không tải MP3. Chỉ đo preview cục bộ vì chưa có điện thoại kết nối và chưa phát hành v1.10. Thử hai cảnh trên Safari iPhone, Chrome Android và đo lại bốn mục trên Vercel khi phát hành. |

### Lần trước · Mơ cùng bé

| Kiểm tra | Kết quả v1.9 |
| --- | --- |
| `npm run check` | Node.js đạt 135/135 so với 130/130. Playwright đạt 43/43 trên mỗi trình duyệt, tổng 86/86 so với 80/80. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đều đạt. |
| [Mơ cùng bé](artwork/dream.png) | Hai món quà, bốn lời kể buổi sáng. Thử nhận nuôi muộn, quà chưa mở, tải lại khi đang mơ, xem lại sau khi xong, thiếu bước, dữ liệu lỗi, đổi ngày, vắng nhiều ngày và đổi bé trùng tên. Sự kiện ngày 18 vẫn xuất hiện sau lời kể. Chuyển sang ngày 18 ở bản thử cho đúng một dòng Nhật ký, bản chính giữ nguyên đêm 17. |
| Giao diện | Mỗi trình duyệt kiểm tra hai giấc mơ × bốn trạng thái × 15 kích thước từ 320 × 568 và 568 × 320 đến 1440 × 900. Các nút và hình đều chạm được, mèo không bị bảng điều khiển che. Đã tách cá khỏi mây và trăng trên màn hình nhỏ. Thử bàn phím, xoay máy, giảm chuyển động và tắt loa. |
| Hiệu năng khi chơi | Tam thể, ngày 17 có mưa, 390 × 844, bật âm thanh và chuyển động. Bé đang ngủ nên không gọi người chơi. Từ bấm đến khung hình đầu tiên của Cá bông mất 31/29 ms trên Chromium/WebKit, so với 24/25 ms khi mở Theo dấu chân Mực ở v1.8. Gối trái tim dùng bộ nhớ đệm, mất 32/17 ms. |
| Độ mượt | Trung vị 6 lần chọn trong hai giấc mơ là 13,5/10,5 ms trên Chromium/WebKit, so với 14/13 ms khi tìm quà. P95 giữa hai khung hình là 17,4/18 ms so với 17,3/18 ms. Không có khoảng trên 50 ms trong 536 và 542 mẫu. Hai phiên bản đo các cảnh khác nhau. |
| Tốc độ tải | [Lighthouse](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100. FCP/LCP 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính, TBT 0 ms và CLS 0,001. Tải đầu tăng 503 byte. JS mở đầu sau gzip từ 89,10 lên 89,60 kB và phòng từ 38,57 lên 38,98 kB. Trên Chromium khi tắt đèn, hình món quà dùng chung tải 2.005 byte nếu chưa có. Chỉ khi vào giấc mơ mới tải thêm 5.921 byte JS và CSS. |
| SEO | Giữ 100. Kiểm tra tiêu đề, mô tả, tiếng Việt, quyền lập chỉ mục, phản hồi `/robots.txt` và `noindex` trên trang đo. |
| Best Practices | Giữ 100. Không có cảnh báo Lighthouse, lỗi console, lỗi HTTP hay yêu cầu thất bại khi chơi. Tắt loa không tải MP3. Chỉ đo preview cục bộ vì chưa có điện thoại kết nối và chưa phát hành v1.9. Cần thử hai cảnh trên Safari iPhone, Chrome Android và đo lại bốn mục trên Vercel khi phát hành. |

### Lần trước · Theo dấu chân Mực

| Kiểm tra | Kết quả v1.8 |
| --- | --- |
| `npm run check` | Node.js đạt 130/130 so với 124/124. Playwright đạt 40/40 trên mỗi trình duyệt, tổng 80/80 so với 72/72. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đều đạt. Đã chạy lại sau khi tối ưu lần mở trò đầu tiên. |
| [Theo dấu chân Mực](artwork/trail.png) | Dùng chính mèo trong phòng. Đã thử hai tuyến màu, đoán nhầm, gợi ý, thoát khi đang nhảy, tải lại giữa chặng và trước lúc mở quà, chơi ngược, sang ngày và đổi bé trùng tên. Thử riêng 72 lần chuyển giữa bản chính và bản thử với 9 màu lông, 2 loại mực và 4 mức tiến độ. Quà ở bản thử không làm đổi bản chính. |
| Giao diện | 5 trạng thái × 15 kích thước từ 320 × 568 và 568 × 320 đến 1440 × 900 trên mỗi trình duyệt. Đã dời dấu chân lên trên tủ và giỏ, thu gọn nút Kết quả ở cảnh thử để tránh che tiêu đề. Kiểm tra vùng chạm, chân bảng và hộp quà. Thử thêm bàn phím, tắt loa, giảm chuyển động, xoay màn hình và thoát khỏi Nhật ký khi tải chậm. |
| Hiệu năng khi chơi | Chromium và WebKit, 390 × 844, Tam thể ngày 17 có mưa, bật loa và chuyển động. Lần đầu Chromium mất 310 ms từ bấm đến khi hiện cảnh. Sau khi giữ phòng hiện tại trong lúc tải, cùng lượt chơi mất 24 ms trên Chromium và 25 ms trên WebKit. Đo thêm ba phiên mới mỗi trình duyệt được 14/23/25 ms và 24/27/26 ms. Mở bưu thiếp ở v1.7 mất 23/26 ms. |
| Độ mượt | Đo từ sự kiện bấm đến khung hình đầu tiên có thay đổi. Trung vị 7 lần đánh hơi, chọn dấu và mở quà là 14/13 ms trên Chromium/WebKit. Lật thiếp v1.7 là 15/13 ms. P95 giữa hai khung hình là 17,3/18 ms so với 17,4/18 ms. Không có khoảng trên 50 ms trong 491 và 492 mẫu, so với 2 và 0 ở lượt đầu v1.7. Đây là hai cảnh khác nhau. |
| Tốc độ tải | [Lighthouse](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100. Trung vị FCP/LCP 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính, TBT 0 ms và CLS 0,001. Tải đầu tăng 241 byte. JavaScript mở đầu sau gzip từ 88,82 lên 89,10 kB, phòng từ 38,28 lên 38,57 kB. Khi vào phòng chưa tải trò tìm quà. Mở trò lần đầu trên Chromium tải thêm 6.939 byte JS và CSS. |
| SEO | Giữ 100. Đã kiểm tra tiêu đề, mô tả, ngôn ngữ, quyền lập chỉ mục, phản hồi `/robots.txt` và `noindex` trên trang đo. |
| Best Practices | Giữ 100. Không có cảnh báo Lighthouse, lỗi console, lỗi HTTP hay yêu cầu thất bại khi chơi. Tắt loa không tải MP3. Chỉ đo preview cục bộ do chưa có điện thoại kết nối và chưa phát hành v1.8. Tiếp theo thử xoay máy giữa cú nhảy trên Safari iPhone và Chrome Android, đo lại bốn mục trên Vercel khi phát hành. |

### Lần trước · Bưu thiếp từ khu phố

| Kiểm tra | Kết quả v1.7 |
| --- | --- |
| `npm run check` | Node.js đạt 124/124 so với 118/118. Playwright đạt 36/36 trên mỗi trình duyệt, tổng 72/72 so với 64/64. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đều đạt. |
| [Bưu thiếp từ khu phố](artwork/postcard.png) | Thử 128 tổ hợp lựa chọn cùng hai màu dấu chân. Kiểm tra riêng trên Chromium cho 16 tranh khác nhau theo đèn và kỷ vật, 9 ngoại hình cho 9 hình mèo khác nhau. Đã thử nhận thư muộn, bản cũ, tải lại khi chưa hồi âm, gửi một lần, xuất PNG 1536 × 1152, tách bản thử và hai bé trùng tên khi chuyển nhà. |
| Giao diện | 15 kích thước từ 320 × 568 và 568 × 320 tới 1440 × 900 trên Chromium và WebKit. Phong bì, cửa sổ, khung ảnh và cây đều chạm được. Chân bảng không che thiếp. Đã sửa mặt chữ lật ngược che tranh trên WebKit bằng cách ẩn hẳn mặt khuất khi lật. Kiểm thử lại cả hai chiều, bàn phím, tắt loa và giảm chuyển động. |
| Hiệu năng khi chơi | Lần đầu đo thiếp trên Chromium và WebKit, 390 × 844, Tam thể ngày 17 có mưa, bật loa và chuyển động. Từ sự kiện bấm đến khung hình có tranh mất 23 và 26 ms. Trung vị 10 lần lật đến khi đổi trạng thái là 15 và 13 ms, đến khi mặt kia bắt đầu hiện là 148 và 146 ms, gồm 130 ms gập thiếp. P95 giữa hai khung hình là 17,4 và 18 ms. Cảnh gọi Tép ở v1.6 có P95 là 17,3 và 18 ms. |
| Khựng hình | Lượt đầu Chromium có hai khoảng trên 50 ms trong 383 mẫu (224 và 76 ms), WebKit không có trong 381 mẫu. V1.6 chưa gặp khoảng trên 50 ms khi gọi Tép. Đo lại ba lượt Chromium có theo dõi sự kiện chạm, khởi tạo âm thanh và tác vụ dài. Không lặp lại trong 386, 425 và 397 mẫu. Chưa xác định được nguyên nhân. Cần đối chiếu trên thiết bị thật khi mở phong bì lần đầu. |
| Tốc độ tải | [Lighthouse](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, FCP/LCP 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính, TBT 0 ms và CLS 0,001. Tải đầu tăng 249 byte. JavaScript mở đầu sau gzip từ 88,56 lên 88,82 kB, phòng từ 38,03 lên 38,28 kB. Đã tách lời nhắn và tranh khỏi cả hai gói. Khi mở thư lần đầu trên Chromium, riêng JS và CSS tải thêm 8.360 byte, gồm cả tranh dùng chung với Bạn bên cửa sổ. |
| SEO | Giữ 100. Kiểm tra tiêu đề, mô tả, ngôn ngữ, quyền lập chỉ mục, `/robots.txt` và `noindex` trên trang thử. |
| Best Practices | Giữ 100, không có cảnh báo Lighthouse. Không thấy lỗi console, HTTP hay yêu cầu thất bại khi thử. Tắt loa không tải MP3. Chỉ đo preview cục bộ do chưa có điện thoại kết nối và chưa phát hành v1.7. Tiếp theo thử lật thiếp và lưu ảnh trên Safari iPhone, Chrome Android, đo lại bốn mục trên Vercel khi phát hành. |

### Lần trước · Bạn bên cửa sổ

| Kiểm tra | Kết quả v1.6 |
| --- | --- |
| `npm run check` | Node.js đạt 118/118 so với 112/112. Playwright đạt 32/32 tình huống trên mỗi trình duyệt, tổng 64/64 so với 54/54. TypeScript, Vite, Prettier trên các tệp mã vừa sửa và `git diff --check` đều đạt. |
| [Bạn bên cửa sổ](artwork/neighbors.png) | Kiểm tra cả 128 tổ hợp lựa chọn sau khi tải lại. Bản lưu cũ, nghỉ nhiều ngày, tách bản thử và đón bé khác cùng tên đều giữ đúng tiến độ. Kiểm tra lượt chơi và khung ảnh của Mực, manh mối đang tìm, nội thất và ảnh đêm hội PNG 1440 × 816. |
| Giao diện | Kiểm tra 15 kích thước từ 320 × 568 và 568 × 320 tới 1440 × 900 trên Chromium và WebKit. Đã sửa bong bóng che cửa sổ khi xoay ngang. Các nút vẫn ở chân bảng, không che truyện. Thử riêng cả bảy lần gặp ở hai cỡ nhỏ nhất, tắt loa và chuyển động. Khi tải chậm, chạm phong bì hai lần chỉ mở một bảng. Sửa lỗi màn hình trống khi nhấn Escape trong lúc Nhật ký đang tải truyện. |
| Hiệu năng khi chơi | Đo lần đầu ở cảnh Tép ngày 10, Tam thể, 390 × 844, bật mưa, loa và chuyển động. Từ khi bấm phong bì đến khung hình có hai bé mất 23 ms trên Chromium và 26 ms trên WebKit. Trung vị 10 lần chạm tranh là 15,5 và 13,5 ms. P95 giữa hai khung hình là 17,3 và 18 ms. Không có khoảng trên 50 ms trong 229 và 233 mẫu. Cảnh trang trí ở v1.5 có P95 là 16,8 và 19 ms, cũng không có khoảng trên 50 ms. Hai cảnh dùng thao tác khác nhau. |
| Tốc độ tải | [Lighthouse](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, FCP/LCP 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính, TBT trung vị 0 ms và CLS 0,001. Tải đầu tăng 60 byte. JavaScript phòng sau gzip tăng từ 37,16 lên 38,03 kB. Phòng chưa tải tranh và bảng truyện. Mở phong bì lần đầu tải thêm 7.220 byte trên Chromium, gồm 3.364 byte mã truyện, 2.893 byte tranh và 963 byte CSS. |
| SEO | Giữ 100. Kiểm tra tiêu đề, mô tả, tiếng Việt, quyền lập chỉ mục của game, `noindex` của trang đo và phản hồi `/robots.txt`. |
| Best Practices | Giữ 100, không có cảnh báo Lighthouse. Không ghi nhận lỗi console, HTTP hay yêu cầu thất bại khi chơi. Đã thử tắt loa, tắt chuyển động, chuyển ứng dụng và tải lại. Chỉ đo cục bộ do chưa có điện thoại kết nối và chưa phát hành v1.6. Tiếp theo thử **Bạn bên cửa sổ** trên Safari và Chrome di động, đo lại bốn mục khi đưa lên Vercel. |

### Lần trước · Góc riêng của bé

| Kiểm tra | Kết quả v1.5 |
| --- | --- |
| `npm run check` | Node.js đạt 112/112 so với 107/107. TypeScript, Vite, Prettier trên các tệp vừa sửa và `git diff --check` đều đạt. Playwright qua 27/27 tình huống trên mỗi trình duyệt, tổng 54/54 so với 44/44. |
| [Góc riêng của bé](artwork/decor.png) | Đã thử dữ liệu cũ, xem trước, tải lại, đổi đồ miễn phí khi hết xu, giữ tiền ăn và cát, qua ngày, đón bé khác và tách bản thử. Kiểm tra khi tắt loa, tắt chuyển động hoặc bật giảm chuyển động. Chạm giỏ vẫn mở đúng góc. Trò cần câu dùng lại thảm và vẫn ghi điểm. |
| Giao diện | Chân bảng từng che mẫu trên màn hình ngang. Đã chia hai cột. Kiểm tra tự động ở 7 kích thước từ 320 × 568 và 568 × 320 đến 1440 × 900 trên cả hai trình duyệt. Không tràn ngang, chân bảng sát đáy và không che hàng mẫu. Có thể đóng cửa hàng khi đang tải chậm. |
| Hiệu năng khi chơi | Lần đầu đo tính năng này, 390 × 844, Tam thể ngày 3, mưa, loa và chuyển động bật. Trước và sau tối ưu trong phiên, từ lúc bấm Trang trí phòng tới khung hình có mèo xem trước giảm từ 314 xuống 30 ms trên Chromium và từ 319 xuống 24 ms trên WebKit. Trung vị 10 lần đổi mẫu là 13 và 11 ms. P95 giữa hai khung hình là 16,8 và 19 ms. Không có khoảng trên 50 ms trong 351 và 358 mẫu. Từ khi đặt tới lúc bé nằm trong giỏ cá voi mất 1,53 và 1,55 giây, gồm 1,4 giây đi tới giỏ. |
| Tốc độ tải | [Lighthouse](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, TBT 0 ms và CLS 0,001. FCP và LCP giữ 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính. Tải đầu tăng 43 byte. Phòng mặc định và Cửa hàng chưa tải tranh hay bảng trang trí. Mở Trang trí phòng lần đầu tải thêm 5.317 byte trên Chromium, gồm 1.284 byte giao diện, 960 byte CSS, 2.010 byte tranh đồ và 1.063 byte phông phòng dùng chung với Dạy bé. Mở lại phòng có đồ mới chỉ cần gói tranh đồ trong số này. |
| SEO và Best Practices | Cả hai giữ 100. Đã kiểm tra tiêu đề, mô tả, tiếng Việt, lập chỉ mục, `/robots.txt`, trang thử và tải sau lần chạm đầu. Không ghi nhận lỗi console, HTTP hay tải tài nguyên thất bại khi chơi. Chỉ có trình duyệt cục bộ nên chưa đo trên máy thật hoặc tên miền phát hành. Tiếp theo thử cảnh **Góc riêng của bé** trên Safari và Chrome di động rồi đo lại bốn mục trên Vercel khi phát hành. |

### Lần trước · Dạy bé và kỷ niệm ngày mưa

| Kiểm tra | Kết quả v1.4 |
| --- | --- |
| `npm run check` | Đạt 107/107 bài Node.js so với 101/101. TypeScript và Vite thành công. Playwright đạt 22/22 tình huống trên mỗi trình duyệt, tổng 44/44 so với 38/38. Prettier và `git diff --check` đạt. |
| [Dạy bé](artwork/skills.png) | Thử bản cũ chưa có kỹ năng, cử chỉ, bàn phím, lưu giữa buổi, đổi ngoại hình, giữ kỹ năng qua ngày và đón bé khác. Truyện ngày mưa tiếp tục sau khi tải lại, xem lại không ghi trùng. Khi no và có chuyển động, bé tự khoe trò và mở đúng bài khi chạm. Khi tắt chuyển động vẫn dùng được các nút. |
| Hiệu năng khi chơi | Lần đo đầu cho cảnh mới, chưa có số trước đó. 390 × 844, Tam thể ngày 3, mưa, bật loa và chuyển động. Tập 12 lần bằng nút vàng, hoàn thành 4 trò rồi đập tay trong truyện. Trung vị từ sự kiện bấm đến khung hình đầu có động tác mới là 14 ms trên Chromium và 12 ms trên WebKit. P95 giữa các khung hình là 16,7 và 19 ms. Không có khoảng trên 50 ms trong 823 và 840 mẫu. |
| Giao diện | Kiểm tra màn tập từ 320 × 568 đến 1440 × 900, cả dọc và ngang. Ở 568 × 320, chân bảng từng che yêu cầu ca cà phê và giao pate. Sau khi chia hai cột, cả sáu ca trên WebKit đều vừa khung. |
| Hiệu năng và tốc độ tải | Performance giữ 100, TBT giữ 0 ms và CLS 0,001. FCP và LCP giữ 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính. Tải đầu tăng 90 byte. Phần riêng của màn tập (3,86 kB JS và 1,01 kB CSS sau gzip) chỉ tải khi mở. Xem [mốc đo](#mốc-đo-màn-hình-mở-đầu). |
| SEO và Best Practices | Cả hai giữ 100. Kiểm tra tiêu đề, mô tả, ngôn ngữ, lập chỉ mục, `/robots.txt`, tải sau lần chạm đầu, tắt loa và chuyển động. Không ghi nhận lỗi console, HTTP hay yêu cầu thất bại trong các luồng thử. Chưa thử v1.4 trên máy thật hoặc tên miền phát hành do phiên này chỉ dùng trình duyệt cục bộ. Tiếp theo thử cả năm cảnh trên điện thoại và đo lại bốn mục khi phát hành. |

### Lần trước · Khôi phục âm thanh và đo trên điện thoại

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run check` | Đạt 101/101 bài Node.js, tăng từ 97. TypeScript và Vite thành công. Playwright đạt 19/19 tình huống trên mỗi trình duyệt, tổng 38 lượt so với 30 trước đó. Không bỏ qua bài nào. Prettier và `git diff --check` đều đạt. |
| Âm thanh | Mô phỏng chuyển ứng dụng trên Chromium và WebKit. Hai cặp sự kiện ẩn và hiện của trang và cửa sổ chỉ khởi động lại một vòng mưa và một tiếng chào mỗi lần quay lại. Khi tắt tiếng, không có lệnh phát mới. Thử riêng bằng AnalyserNode khi tạm ngưng AudioContext, có tín hiệu sau khi quay lại và khi chạm rung chuông, bằng 0 lúc ẩn hoặc tắt loa. Chưa xác nhận tiếng phát từ loa thật. |
| Dữ liệu và giao diện | Mở cảnh mẫu khi đã có cả bản chính và bản thử, đo ảnh rồi chơi cần câu. Cả hai bản lưu giữ nguyên. Chặn bộ nhớ phiên thì hiện thông báo, chặn clipboard thì có ô sao chép thủ công. Đã xem màn hình hẹp 320 × 568 và ngang 844 × 390. Không tải mã đo khi mở game thường. |
| Tìm nguyên nhân chậm mở ảnh | Khi bấm **Ảnh mới nhất**, JS và CSS của album về sau 2–10 ms nhưng giao diện chờ khoảng 300 ms để thay màn hình tạm. Dùng chung Suspense cho Nhật ký và Album, chuyển màn hình bằng useTransition. Ba lượt đo từ lúc bấm đến khi canvas xuất hiện trong DOM có trung vị từ 314 xuống 29 ms trên Chromium, từ 314 xuống 21 ms trên WebKit. Đã thử giữ yêu cầu tải album để đóng Nhật ký trong lúc chờ. |
| Đo khi chơi | 390 × 844, bật loa và chuyển động, Chromium rồi WebKit. Trang đo mới tính cả lúc mở cảnh và đóng bảng. Độ trễ phụ thuộc thời điểm chạm trong khung hình, các số dưới đây là một lượt mỗi trình duyệt. |
| Cần câu | Tam thể ngày 3 trời mưa, cả 6 chạm đều ghi điểm. Trung vị từ chạm đến khung hình có phản hồi từ 15,5 xuống 15 ms trên Chromium, từ 8 lên 11 ms trên WebKit. P95 khoảng cách khung hình từ 16,8 xuống 16,7 ms và từ 18 lên 20 ms. Không có khoảng trên 50 ms trong 518 và 519 mẫu. |
| Ảnh từ nhà mới | Ngày 115, mở ảnh lần đầu rồi lật và chuyển tuần 12 lần. Từ chạm đến khung hình đầu có ảnh giảm từ 316 xuống 34 ms và từ 313 xuống 25 ms so với trước khi sửa trong cùng phiên. P95 khoảng cách khung hình so với lần trước giữ 16,7 ms trên Chromium, từ 18 lên 19 ms trên WebKit. Không có khoảng trên 50 ms trong 280 và 321 mẫu. |
| Tải trang và SEO | So với bản trước, FCP và LCP giữ 0,75 s trên điện thoại mô phỏng, 0,20 s trên máy tính. Tải đầu tăng 246 byte. Performance và SEO giữ 100, TBT 0 ms, CLS 0,001. Đã kiểm tra tiêu đề, mô tả, ngôn ngữ, lập chỉ mục và `/robots.txt`. Xem [mốc đo](#mốc-đo-màn-hình-mở-đầu). |
| Best Practices | Giữ 100. Không gặp lỗi console, HTTP hay yêu cầu mạng thất bại trong các luồng thử. Đã thử tắt âm thanh, giảm chuyển động, tải lại rồi bật loa. Cần đối chiếu trên thiết bị thật và tên miền phát hành khi có thể. |

### Lần trước · Tự động kiểm tra giao diện

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run check` | Giữ 97/97 bài Node.js, TypeScript và Vite thành công. Thêm 15 tình huống Playwright 1.66.1, đạt 15/15 trên Chromium và 15/15 trên WebKit. Phần Playwright chạy trong khoảng một phút với hai tiến trình, không bỏ qua bài nào. Prettier và `git diff --check` đều đạt. |
| Tiến trình | Tải lại khi đang đặt tên, dọn cát, giữa từng cảnh trong 5 mốc gắn bó, giữa ca cà phê và trước khi nhận lương. Kiểm tra chữ ký, bốn chỉ số, xu, dấu chân và bên má bé thích. Đổi ngoại hình từ bản cũ, chuyển ngày trên bản thử rồi quay về, đối chiếu bản chính. |
| Album và PNG | Xem lại ảnh sau khi đón bé khác, đổi tuần, lật ảnh và tải lại trang. Đo cả hai mặt và thanh nút ở 12 kích thước từ 320 × 568 đến 1440 × 900. Hai trình duyệt đều giải mã được thẻ 1140 × 1300 và ảnh tuần 1024 × 880, tên tệp đúng và ảnh có nội dung. |
| Cần câu | Cùng điều kiện lần trước, Tam thể ngày 3 trời mưa, 390 × 844, bật loa và chuyển động. Sáu chạm luân phiên đều ghi điểm. Trung vị từ chạm đến khi mèo di chuyển giữ 15,5 ms trên Chromium, từ 9,5 xuống 8 ms trên WebKit. Phân vị 95 khoảng cách khung hình giữ 16,8 và 18 ms. Không có khoảng trên 50 ms trong 509 và 507 mẫu. Bài tự động còn kiểm tra xoay máy, mô phỏng `pagehide`, tải lại, tiếp tục ghi điểm với cùng bé. |
| Mở album | Ngày 115, 390 × 844, bật loa và chuyển động. Mở từ Nhật ký rồi lật và đổi tuần 12 lần. Phân vị 95 khoảng cách khung hình giữ 16,7 và 18 ms. Không có khoảng trên 50 ms trong 338 mẫu Chromium và 332 mẫu WebKit. Lượt đầu bản trước có một khoảng trên 50 ms trên WebKit. |
| Tốc độ tải và SEO | Tải đầu giữ 124.359 byte. FCP và LCP giữ 0,75 s trên điện thoại mô phỏng và 0,20 s trên máy tính. Đã kiểm tra tài nguyên trước và sau khi chạm, tiêu đề, mô tả, ngôn ngữ, chỉ thị lập chỉ mục và `/robots.txt`. Điểm SEO giữ 100. Xem [mốc đo](#mốc-đo-màn-hình-mở-đầu). |
| Best Practices | Giữ 100. Không ghi nhận lỗi console, phản hồi HTTP lỗi hay yêu cầu mạng thất bại khi chơi. Bài tự động kiểm tra mưa phủ màn hình, tải hai tệp âm thanh, tắt loa và chuyển động, tải lại rồi bật loa. Chưa kiểm tra âm phát ra từ loa thật hay bản phát hành trên Vercel vì phiên này dùng trình duyệt trên máy và bản build cục bộ. |

### Lần trước · Ảnh từ nhà mới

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

Lighthouse 13.9.1 trên bản build cục bộ v1.12, chưa có bản lưu. Mỗi cột là trung vị của ba lượt cho từng cấu hình. Các điểm tính trên thang 100. Các chỉ số trong bảng giữ nguyên so với v1.11 ở độ chính xác hiển thị.

| Cấu hình | Performance | FCP | LCP | TBT | CLS | SEO | Best Practices |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Điện thoại mô phỏng | 100 | 0,75 s | 0,75 s | 0 ms | 0,001 | 100 | 100 |
| Máy tính | 100 | 0,20 s | 0,20 s | 0 ms | 0,001 | 100 | 100 |

Dung lượng tải đầu trong Lighthouse tăng từ 126.035 lên 126.109 byte (74 byte, khoảng 0,06%). Trong lượt thử trên Chromium và WebKit, mỗi tệp phông chữ chỉ tải một lần. Sau lần chạm đầu tiên mới tải bảng chọn mèo, giấy hứa, hồ sơ, 260.157 byte tiếng mưa và 44.901 byte tiếng mèo. Mở lại khi đã tắt loa không tải MP3. Cả sáu lượt Lighthouse đều đạt 100 cho Performance, Accessibility, SEO và Best Practices. TBT 0 ms ở năm lượt và 0,5 ms ở lượt điện thoại đầu tiên.

Trước khi tối ưu âm thanh, bản có năm cảnh gắn bó đạt 97 điểm Performance trên mobile với TBT 202,5 ms. Hai lượt mở Chromium mới mất 76 và 86 ms chỉ để tạo `AudioContext`, ngay cả khi trình duyệt chặn tự phát. Nay game thử phát tiếng chào với `preload="none"` và mở Web Audio khi phát được hoặc khi người chơi chạm. Ở v1.6, năm lượt Lighthouse có TBT 0 ms và một lượt mô phỏng điện thoại có TBT 5 ms. Chỉ số này đo lúc tải trang. Trong lần đo trước, một lần chạm đầu trên Chromium mất 87 ms để khởi tạo âm thanh, trên WebKit dưới 1 ms. Khi có thiết bị thật, đo lại từ lúc chạm đến khi nghe tiếng và nhìn thấy phản hồi.

Tiêu đề, mô tả và ngôn ngữ `vi` có sẵn trong HTML. Trang game cho phép lập chỉ mục. Riêng trang đo `/?kiemtra=1` có thẻ `noindex` sau khi tải. Đường dẫn `/robots.txt` trả `text/plain` và không chặn đường dẫn nào. Người chơi đã xác nhận nghe được tiếng trên điện thoại ở bản trước. Phiên này chỉ đo bản preview cục bộ. Cần thử v1.12 trên máy thật và đo đủ bốn mục trên tên miền khi phát hành.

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
| 30/12/2026 | Thêm Playwright và `npm run check` cho 15 tình huống trên Chromium và WebKit, giữ ảnh chụp và bản ghi khi có lỗi | 97/97 bài Node.js, 30/30 lượt Playwright, build thành công. Performance, Accessibility, SEO và Best Practices giữ 100. Tải đầu giữ 124.359 byte, TBT 0 ms, FCP và LCP giữ 0,75 s và 0,20 s | Đo lại thao tác chạm, mở album và nghe loa sau khi chuyển ứng dụng trên điện thoại thật. Kiểm tra đủ bốn mục trên tên miền phát hành |
| 30/12/2026 | Sửa tiếng chào và chuông khi quay lại, thêm bốn cảnh đo riêng tại `/?kiemtra=1`, rút ngắn thời gian mở ảnh từ Nhật ký | 101/101 bài Node.js, 38/38 lượt Playwright. Khung hình đầu có ảnh từ 316/313 xuống 34/25 ms trên Chromium/WebKit. Lighthouse giữ 100 ở cả bốn hạng mục. Tải đầu tăng 246 byte, FCP/LCP và TBT giữ nguyên | Chưa có điện thoại kết nối. Thử bốn cảnh trên Safari iPhone và Chrome Android, đối chiếu độ trễ cần câu trên WebKit và nghe loa sau khi đổi ứng dụng. Đo lại bốn mục trên tên miền khi phát hành |
| 30/12/2026 | v1.4 · Dạy bé bốn trò, khoe kỹ năng, chờ bên cửa, kỷ niệm ngày mưa và cảnh thử riêng | 107/107 bài Node.js, 44/44 lượt Playwright. Lighthouse giữ 100 ở cả bốn hạng mục. Tải đầu +90 byte, FCP/LCP và TBT giữ nguyên. Không có khoảng trên 50 ms khi tập | Người chơi xác nhận âm thanh ở bản trước. Thử v1.4 trên điện thoại, đo lại khi phát hành. Tiếp theo là trang trí phòng và tương tác với nội thất |
| 30/12/2026 | v1.5 · Góc riêng của bé, sáu món mới, xem trước, đặt đồ và cảnh đo trên điện thoại | 112/112 bài Node.js, 54/54 lượt Playwright. Lighthouse giữ 100 ở cả bốn hạng mục. Tải đầu +43 byte, FCP/LCP và TBT giữ nguyên. Đổi mẫu mất 13/11 ms trên Chromium/WebKit | Thử v1.5 trên điện thoại thật và đo lại khi phát hành. Đề xuất v1.6 gặp bạn mới qua cửa sổ |
| 30/12/2026 | v1.6 · Bạn bên cửa sổ, ba bạn mèo, bảy lần gặp, ảnh đêm hội và cảnh đo trên điện thoại | 118/118 bài Node.js, 64/64 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu +60 byte, trung vị FCP/LCP và TBT giữ nguyên. Chạm gọi Tép mất 15,5/13,5 ms trên Chromium/WebKit | Thử v1.6 trên điện thoại thật và đo lại khi phát hành. Đề xuất v1.7 với bưu thiếp từ Mực |
| 30/12/2026 | v1.7 · Bưu thiếp từ khu phố, lật thiếp, dấu chân hồi âm, ảnh PNG, lưu trong Album và cảnh thử điện thoại | 124/124 bài Node.js, 72/72 lượt Playwright. Lighthouse giữ 100 ở cả bốn hạng mục. Tải đầu +249 byte, FCP/LCP và TBT giữ nguyên. Hai khoảng khựng Chromium chưa lặp lại sau ba lượt đo thêm | Đo lại lần mở thư đầu tiên trên thiết bị thật và kiểm tra bốn mục khi phát hành. Đề xuất v1.8 theo dấu chân Mực trong phòng |
| 30/12/2026 | v1.8 · Theo dấu chân Mực, hai tuyến tìm quà trong phòng, lưu từng dấu, chơi ngược và xem lại quà trong Album | 130/130 bài Node.js, 80/80 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu +241 byte, trung vị FCP/LCP và TBT giữ nguyên ở độ chính xác hiển thị. Tối ưu mở trò trên Chromium từ 310 xuống 24 ms trong hai lượt đo cục bộ | Thử xoay máy lúc bé chạy trên điện thoại thật và đo lại khi phát hành. Đề xuất v1.9 Mơ cùng bé |
| 30/12/2026 | v1.9 · Mơ cùng bé, Cá bông lên trăng và Chòm sao dấu chân, bốn lời kể theo lựa chọn và hai cảnh thử | 135/135 bài Node.js, 86/86 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu +503 byte. Trung vị FCP/LCP và TBT giữ nguyên ở độ chính xác hiển thị. Mở giấc mơ đầu mất 31/29 ms trên Chromium/WebKit | Thử cả hai giấc mơ trên điện thoại thật và đo lại khi phát hành. Đề xuất v1.10 Vườn sao bên cửa sổ |
| 30/12/2026 | v1.10 · Vườn sao bên cửa sổ, bốn loại hạt theo giấc mơ, tưới hai ngày, trưng chậu và lưu hoa trong Album | 141/141 bài Node.js, 92/92 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu +258 byte. FCP/LCP và TBT giữ nguyên ở độ chính xác hiển thị. Mở vườn mất 18/29 ms trên Chromium/WebKit | Thử gieo hạt và hoa nở trên điện thoại thật. Đo lại bốn mục khi phát hành. Đề xuất v1.11 Khách ghé vườn |
| 30/12/2026 | v1.11 · Khách ghé vườn, ảnh Bướm Mơ và Sẻ Nâu trong Album, sửa nút Kết quả che điều khiển sau trò tìm quà | 144/144 bài Node.js, 98/98 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu giảm 14 byte. FCP/LCP và TBT giữ nguyên ở độ chính xác hiển thị. Mở vườn 28/27 ms trên Chromium/WebKit | Thử trên điện thoại thật và đo lại bốn mục khi phát hành. Đề xuất v1.12 Hành trình của bé |
| 30/12/2026 | v1.12 · Hành trình của bé, 6 mốc và Nhật ký đọc theo trang | 149/149 bài Node.js, 108/108 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu +74 byte. Trung vị FCP/LCP và TBT giữ nguyên ở độ chính xác hiển thị. Nhật ký 1.000 dòng từ sự kiện bấm đến khung hình đầu giảm từ 344/62 xuống 7/9 ms trên Chromium/WebKit | Đo nhịp khựng khi bật âm thanh lần đầu trên máy thật, đo lại bốn mục khi phát hành. Đề xuất v1.13 Thư mời từ khu vườn |
