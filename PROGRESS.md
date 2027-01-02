# Mèo Ơi! — Tiến trình phát triển

**Cập nhật ngày 02/01/2027** · [Đập tay và vồ bướm giấy](#đập-tay-và-vồ-bướm-giấy), [Chăm trực tiếp trong nhà](#chăm-trực-tiếp-trong-nhà), [Chuyến tàu giấy](#chuyến-tàu-giấy), [Điều khiển FPP](#điều-khiển-fpp), [Rê chuột và găng chân mèo](#rê-chuột-và-găng-chân-mèo), [Chạm sàn và cầm đồ](#chạm-sàn-và-cầm-đồ), [Chăm bé bằng đôi tay](#chăm-bé-bằng-đôi-tay), [Dạo nhà](#dạo-nhà-bằng-góc-nhìn-thứ-nhất), [Khi bé rảnh](#khi-bé-rảnh), [Tiếng gọi dưới mưa](#tiếng-gọi-dưới-mưa), [Game 3D](#game-3d), [Bé đỡ bóng](#bé-đỡ-bóng), [Bóng len đôi](#bóng-len-đôi), [Dấu chân về thảm](#dấu-chân-về-thảm), [Mười lăm giây cuối](#mười-lăm-giây-cuối), [Bụi trên lông và khay đầy](#bụi-trên-lông-và-khay-đầy), [Bé dẫn tới khay](#bé-dẫn-tới-khay), [Nét mặt khi cần chăm](#nét-mặt-khi-cần-chăm), [Nhảy đệm](README.md#nhảy-đệm), [Tập thử và Hội chân mèo](README.md#tập-thử-và-hội-chân-mèo), [Bé tìm chỗ nghỉ](README.md#bé-tìm-chỗ-nghỉ), [Bé đạp sữa](#bé-đạp-sữa) và [Nối bong bóng](README.md#nối-bong-bóng) đã có trong game chính. [Phòng 3D](README.md#phòng-3d) đã có [chế độ nhẹ tự động](#phòng-3d-tự-giảm-tải). Bé đã có thể cùng bạn ghé [sáu phòng](artwork/nha-v169.mp4), [xoay theo tay](artwork/xoay-v170.mp4) và [khám phá mười cảnh](#mười-cảnh-khám-phá--v171). Có 76 [cảnh thử trên điện thoại](README.md#thử-trên-điện-thoại) ở `/?kiemtra=1` dùng dữ liệu riêng. Bộ [kiểm thử trước khi phát hành](README.md#kiểm-tra-trước-khi-phát-hành) có 235 tình huống trên mỗi trình duyệt Chromium và WebKit.

## Bắt đầu phiên tiếp theo

**Hướng phát triển đã chốt** — Giữ FPP theo [quy ước điều khiển](AGENTS.md#hướng-chơi-đã-chốt). Từ v2.24, mỗi chương cần có hành động ngay trong nhà, lựa chọn của người chơi, phản hồi của bé, kết thúc và kỷ vật theo bản lưu. Các mục dưới đây là kế hoạch sau Chuyến tàu giấy, chưa phát hành.

1. **Phòng có ký ức** — Cho bé tự đến ngắm huy hiệu đã tìm được. Chạm kỷ vật để xem lại chuyến đi, đổi đầu tàu và đọc nhật ký theo từng bé.
2. **Lá thư gửi Mực** — Từ tấm vé thứ hai, chọn lời nhắn và tự mang thư tới cửa. Lời đáp phụ thuộc chuyến đi và quan hệ đã có với Mực. Giữ thư nếu bé đang ngủ hoặc cần khám.
3. **Ngày hội ở nhà** — Dùng đồ kiếm được từ ca làm, chuẩn bị bữa và đón bạn. Lưu từng việc, mở ảnh kỷ niệm theo lựa chọn, kiểm tra chống nhận quà trùng.
4. **Điều kiện hoàn thành mỗi chặng** — Áp dụng [bốn mục kiểm tra](#kiểm-tra-cho-mỗi-thay-đổi), đo P95 và số khoảng trên 50 ms khi mưa, loa, chuyển động bật, so tải đầu và tải 3D. Thử chuột, chạm, bàn phím, xoay máy, thu nhỏ, hủy, tải lại, tắt hiệu ứng, bản lưu cũ và bản thử. So tốc độ tải, SEO và Best Practices trên bản phát hành.

**Việc tiếp theo** — Thử mở `/` lần đầu, tiếp tục bản lưu cũ và kiểm tra Bé tìm chỗ nghỉ trên Safari iOS và Chrome Android thật. Xem thời gian vào phòng, nhiệt máy khi chơi lâu, xoay ngang, vuốt khi bé đang đi, vỗ tay, kéo bóng lúc có mưa, chuyển ứng dụng rồi trở lại. Kiểm tra lại [hiệu năng, tốc độ tải, SEO và Best Practices](#kiểm-tra-cho-mỗi-thay-đổi) trên tên miền khi phát hành.

**Tiếp theo sau v2.21** — Thử rê chuột bằng bàn di, giữ chuột phải để đi và thả ngoài khung chơi. Kiểm tra tầm nhìn khi cầm đồ trên điện thoại thật. Thử chạm sàn, cầm đồ qua cửa, rời tầm với, quay lại, hủy rót và chải hai má trên thiết bị thật. Kiểm tra hiệu năng, tốc độ tải, SEO và Best Practices khi phát hành. Thử [Chăm bé bằng đôi tay](README.md#chăm-bé-bằng-đôi-tay) với chuột và cảm ứng. Đối chiếu P95 khi rót nước, đổi hướng khi cầm lược, xoay máy giữa lượt và kiểm tra tiến độ sau khi tải lại. Thử [Dạo nhà](README.md#dạo-nhà-bằng-góc-nhìn-thứ-nhất) trên điện thoại thật. Vừa kéo cần vừa đổi hướng, đi sát cửa, xoay màn hình và kiểm tra bữa ăn sau khi trở về. So độ mượt, tải đầu và tải khi vào nhà. Chạy Lighthouse để đối chiếu hiệu năng, SEO và Best Practices trên bản phát hành. Thử [Khi bé rảnh](README.md#khi-bé-rảnh) khi trời nắng, mưa và ban đêm. So một và hai lần dụi má. Thử thả len gần tô, xoay máy và kiểm tra vùng bấm. Gọi bé dưới mưa ba lần, xoay ngang, thử khi tắt loa và giảm chuyển động. Đối chiếu thời gian tải phố mưa và vào phòng từ bản lưu. [Thử một lượt](README.md#phòng-3d) trên Safari iOS và Chrome Android thật. Thử cuộn len dở, chuyển ứng dụng, tải lại, cuộn tiếp và đổi màu trên thảm. Chạm bóng trên thảm, kéo qua lại ba lần, xem ảnh và treo lên tường. Bật loa và chuyển động khi trời mưa, kéo bóng, đổi hướng rồi mở bảng ăn. Thử xoay máy và tải lại. Ghi P95, số khoảng trên 50 ms, thời gian hiện phòng và nhiệt máy. Lau một dấu chân, thử hủy, xoay máy rồi tải lại và lau tiếp ở thanh Sạch. Quan sát hai má khi bé đổi hướng. Thử chạm bé khi thanh Sạch đếm ngược. Kiểm tra đường đi từ hai phía và khi đang chơi. Chờ hết giờ rồi kiểm tra vết ướt, xẻng và góc dọn sàn 3D. Thử chạm bé lúc khều khay, xúc một phần rồi tải lại, kiểm tra giọng gọi và vị trí khay sau khi xoay. So nét mặt ở hai cảnh **Bé tìm khay cát** và **Bé cần đi gấp** với bản chơi thật, cả khi giảm chuyển động. Thử Nhảy đệm, xem lại giữa chuỗi, kéo ra ngoài và xoay máy. Thử tập, tạm dừng, tải lại, thi cả hai trò Hội và vuốt ba lá cờ. So nhịp khung hình từng trò ở Cài đặt. Kiểm tra bước chuyển từ ngủ sang thức, vuốt ba chỗ, đạp sữa, nối bóng khi xoay máy, bữa ăn, hồi phục, ca làm, tải lại giữa truyện Sỏi và gõ mật hiệu, đổi hướng lúc kéo và vuốt bộ ảnh Sỏi. Lặp lại [hai lượt mở Nhà và Album](README.md#đo-hai-lượt-chơi-liên-tiếp-trên-máy-tính). Đo P95, số khoảng trên 50 ms, nhiệt máy, bộ nhớ GPU, thời gian mở lại Album. Đo tốc độ tải đầu, thời gian hiện phòng 3D, FCP, LCP, TBT, CLS, SEO và Best Practices trên tên miền phát hành.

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
| [x] | v2.24.2 · [Đập tay và vồ bướm giấy](#đập-tay-và-vồ-bướm-giấy) | [Chuyển động](src/model/pawPlay.ts), [thao tác](src/model/walkView.ts), [lưu lượt](src/model/directCare.ts) |
| [x] | v2.24.1 · [Chăm trực tiếp trong nhà](#chăm-trực-tiếp-trong-nhà) | [Luật chăm sóc](src/model/directCare.ts), [đồ dùng](src/model/careProps.ts), [kiểm thử FPP](tests/e2e/fpp.spec.ts) |
| [x] | v2.24 · [Chuyến tàu giấy](#chuyến-tàu-giấy) | [Kịch bản](src/railway.ts), [vật trong nhà](src/model/paperTrain.ts), [vé](src/model/RailChapter.tsx), [kiểm thử](tests/railway.test.ts) |
| [x] | v2.23 · [Điều khiển FPP](#điều-khiển-fpp) | [Khóa chuột](src/model/firstPerson.ts), [camera và tương tác](src/model/walkView.ts), [kiểm thử](tests/e2e/fpp.spec.ts) |
| [x] | v2.22 · [Trạng thái và thao tác trong nhà](#trạng-thái-và-thao-tác-trong-nhà) | [Giao diện](src/model/Visit.tsx), [góc nhìn](src/model/walkView.ts), [kiểm thử](tests/e2e/model.spec.ts) |
| [x] | v2.21 · [Rê chuột và găng chân mèo](#rê-chuột-và-găng-chân-mèo) | [Tay và dụng cụ](src/model/hands.ts), [điều khiển](src/model/walkView.ts), [kiểm thử](tests/e2e/model.spec.ts) |
| [x] | v2.20 · [Chạm sàn và cầm đồ](#chạm-sàn-và-cầm-đồ) | [Di chuyển](src/model/walk.ts), [bàn tay](src/model/hands.ts), [điều khiển](src/model/walkView.ts), [kiểm thử](tests/e2e/model.spec.ts) |
| [x] | v2.19 · [Chăm bé bằng đôi tay](#chăm-bé-bằng-đôi-tay) | [Tay và dụng cụ](src/model/hands.ts), [tiến độ](src/model/directCare.ts), [điều khiển](src/model/walkView.ts), [kiểm thử](tests/directCare.test.ts) |
| [x] | v2.18 · [Dạo nhà](#dạo-nhà-bằng-góc-nhìn-thứ-nhất) | [Căn nhà](src/model/cottage.ts), [đường đi](src/model/walk.ts), [camera](src/model/walkView.ts), [điều khiển](src/model/Visit.tsx), [kiểm thử](tests/walk.test.ts) |
| [x] | v2.17 · [Khi bé rảnh](#khi-bé-rảnh) | [Chọn hành vi](src/room.ts), [chuyển động](src/model/curiosity.ts), [bóng len](src/model/roll.ts), [kiểm thử](tests/e2e/model.spec.ts) |
| [x] | v2.16 · [Tiếng gọi dưới mưa](#tiếng-gọi-dưới-mưa) | [Phố mưa](src/Intro.tsx), [mèo](src/model/kitten.ts), [phòng](src/model/homePainter.ts), [kiểm thử](tests/e2e/browser.spec.ts) |
| [x] | v2.15 · [Game 3D](#game-3d) | [Khởi động](src/main.tsx), [phòng chính](src/model/Game3D.tsx), [phố mưa](src/model/Backdrop3D.tsx), [kiểm thử](tests/e2e/model.spec.ts) |
| [x] | v2.14 · [Bé đỡ bóng](#bé-đỡ-bóng) | [Lăn theo tay](src/YarnRoll.tsx), [ảnh kỷ niệm](src/room.ts), [kiểm thử](tests/e2e/yarn.spec.ts) |
| [x] | v2.13 · [Bóng len đôi](#bóng-len-đôi) | [Cuộn len](src/WoolGame.tsx), [luật](src/wind.ts), [hủy kéo](src/useCarry.ts), [đo khung hình](src/model/view.ts), [kiểm thử](tests/e2e/wool.spec.ts) |
| [x] | v2.12 · [Dấu chân về thảm](#dấu-chân-về-thảm) | [Tiến độ](src/floor.ts), [cảnh dọn sàn](src/FloorCleanup.tsx), [nhắc ở thanh Sạch](src/careFace.ts), [kiểm thử](tests/e2e/floor.spec.ts) |
| [x] | v2.11 · [Phòng 3D tự giảm tải](#phòng-3d-tự-giảm-tải) | [Nhịp khung](src/model/resolution.ts), [mô hình](src/model/art.ts), [len](src/model/yarn.ts), [phòng](src/model/view.ts), [kiểm thử](tests/roomQuality.test.ts) |
| [x] | v2.10 · [Mười lăm giây cuối](#mười-lăm-giây-cuối) | [Thời gian chờ](src/useSpillTimer.ts), [đường tới khay](src/RoomStage.tsx), [dọn sàn 3D](src/FloorCleanup.tsx), [kiểm thử](tests/e2e/floor.spec.ts) |
| [x] | v2.09 · [Bụi trên lông và khay đầy](#bụi-trên-lông-và-khay-đầy) | [Dấu hiệu](src/careFace.ts), [thanh Sạch](src/CareMeters.tsx), [thời gian chờ](src/useSpillTimer.ts), [lau sàn](tests/e2e/floor.spec.ts) |
| [x] | v2.08 · [Bé dẫn tới khay](#bé-dẫn-tới-khay) | [Chọn hoạt động](src/room.ts), [cử chỉ](src/careFace.ts), [khay 3D](src/model/sandTray.ts), [giọng gọi](src/audio.ts), [kiểm thử](tests/e2e/guide.spec.ts) |
| [x] | v2.07 · [Nét mặt khi cần chăm](#nét-mặt-khi-cần-chăm) | [Nhu cầu](src/careFace.ts), [pixel](src/pixels.ts), [3D](src/model/kitten.ts), [khay cát](src/CareTools.tsx), [kiểm thử](tests/careFace.test.ts) |
| [x] | v2.04–2.06 · [Nhảy đệm và lịch Hội](#nhảy-đệm-và-lịch-hội) | [Luật chơi](src/stepGame.ts), [đệm](src/stepArt.ts), [chuyển động](src/toyMotion.ts), [lượt chơi](src/match.ts), [kiểm thử](tests/steps.test.ts) |
| [x] | v2.00–2.03 · [Tập thử và Hội chân mèo](#tập-thử-và-hội-chân-mèo) | [Sân chơi](src/PlayRoom.tsx), [lịch thi](src/rally.ts), [cờ](src/RallyAlbum.tsx), [đo khung hình](src/phoneMeter.ts), [kiểm thử](tests/rally.test.ts) |
| [x] | v1.97–1.99 · [Nối bong bóng và tối ưu sân chơi](#nối-bong-bóng-và-tối-ưu-sân-chơi) | [Đường vuốt](src/bubbles.ts), [vẽ bóng](src/bubbleArt.ts), [sân chơi](src/PlayRoom.tsx), [kiểm thử](tests/bubbles.test.ts) |
| [x] | v1.94–1.96 · [Bé đạp sữa](#bé-đạp-sữa) | [Luật vuốt](src/cuddles.ts), [bảng Chơi](src/Care.tsx), [phòng 3D](src/model/Contact.tsx), [kiểm thử](tests/cuddles.test.ts) |
| [x] | v1.91–1.93 · [Mật hiệu cửa sổ và bộ ảnh Sỏi](#mật-hiệu-cửa-sổ-và-bộ-ảnh-sỏi) | [Luật chơi](src/knocks.ts), [ô cửa](src/WindowKnocks.tsx), [ảnh](src/SoiPhotos.tsx), [phép đo](src/phoneMeter.ts), [kiểm thử](tests/knocks.test.ts) |
| [x] | v1.83–1.90 · [Nếp sinh hoạt và Chiếc chuông cuối hẻm](#nếp-sinh-hoạt-và-chiếc-chuông-cuối-hẻm) | [Cử động](src/model/restMotion.ts), [nội thất](src/model/visits.ts), [truyện Sỏi](src/bellStory.ts), [kiểm thử](tests/roomLife.test.ts) |
| [x] | v1.82 · [Bé rình cuộn len](#bé-rình-cuộn-len--v182) | [Chuyển động](src/model/curiosity.ts), [phòng 3D](src/model/view.ts), [kiểm tra chân chạm bóng](tests/curiosity.test.ts) |
| [x] | v1.81 · [Vuốt ảnh bạn, bưu thiếp và đo hai lượt liên tiếp](README.md#đo-hai-lượt-chơi-liên-tiếp-trên-máy-tính) | [Vuốt](src/usePageTurn.ts), [ảnh](src/PhotoTurn.tsx), [kịch bản dài](tests/soak/album.spec.ts) |
| [x] | v1.80 · [So sánh hai lượt chơi, chuẩn bị lần chuyển phòng đầu](README.md#phòng-3d) | [Phòng](src/model/ModelLayer.tsx), [bộ đo](src/phoneMeter.ts), [kết quả](src/model/SessionMeter.tsx) |
| [x] | v1.79 · [Chuẩn bị phòng kế tiếp, mở lại album và đo độ mượt](README.md#phòng-3d) | [Phông và ảnh](src/model/portraits.ts), [cuộn len](src/model/room.ts), [phép đo](src/model/SessionMeter.tsx) |
| [x] | v1.78 · [Mở phòng 3D và đổi cảnh](README.md#phòng-3d), thu hồi mô hình sau khi xem ảnh | [Tải phòng](src/model/Preview.tsx), [bộ nhớ](src/model/portraits.ts), [kiểm thử](tests/e2e/model.spec.ts) |
| [x] | v1.77 · [Kéo xẻng](artwork/khay-cat-v177.png), thả bóng len và xem lại ảnh | [Dụng cụ](src/CareTools.tsx), [quán tính](src/model/roll.ts), [ảnh](src/picture.ts), [rạp bóng](src/TheatrePrint.tsx) |
| [x] | v1.76 · [Vuốt ảnh tuần](README.md#ảnh-từ-nhà-mới), nghỉ và trở lại phòng 3D | [Ảnh](src/Album.tsx), [cử chỉ](src/usePageTurn.ts), [chuyển động](src/model/damped.ts), [phòng](src/model/view.ts) |
| [x] | v1.75 · [Bé đi dạo rồi quay về thảm](artwork/dang-di-v175.mp4) | [Gáy và vai](src/model/kitten.ts), [bàn chân](src/model/legs.ts), [nhịp bước](src/model/stride.ts), [trò chơi](src/model/portraits.ts) |
| [x] | v1.74 · [Bé cuộn đuôi ngủ](artwork/ngu-v174.png), rạp bóng, ngoài hiên và ảnh lưu | [Tư thế](src/model/kitten.ts), [chân](src/model/legs.ts), [phông](src/model/sets.ts), [ảnh rạp bóng](src/TheatrePrint.tsx) |
| [x] | v1.73 · [Gọi bé dậy](README.md#mơ-cùng-bé) và [phòng 3D](README.md#phòng-3d) | [Bước chân](src/model/stride.ts), [phòng tập](src/model/lesson.ts), [đạo cụ](src/model/extras.ts), [phông cảnh](src/model/sets.ts) |
| [x] | v1.72 · [Vồ và chuyền bóng](README.md#chơi-cùng-bé) | [Chuyển động](src/toyMotion.ts), [trò chơi](src/playArt.ts), [clip](artwork/can-cau-v172.mp4) |
| [x] | v1.71 · [Mười cảnh khám phá](README.md#phòng-3d) | [Cảnh](src/model/MomentStage.tsx), [tranh nền](src/model/memoryArt.ts), [đạo cụ](src/model/clues.ts), [kiểm thử](tests/e2e/moments.spec.ts) |
| [x] | v1.70 · [Xoay theo tay và chuyển phòng](README.md#phòng-3d) | [Chuyển động](src/model/turn.ts), [đạo cụ](src/model/props.ts), [clip](artwork/xoay-v170.mp4) |
| [x] | v1.69 · [Chuyển động và sáu phòng trong Nhà](README.md#phòng-3d) | [Mèo](src/model/kitten.ts), [bảng](src/model/portraits.ts), [phông cảnh](src/model/interior.ts), [clip](artwork/nha-v169.mp4) |
| [x] | v1.68 · [Cuộn len, bữa ăn và trò chơi 3D](README.md#phòng-3d) | [Vật lý](src/model/roll.ts), [chân](src/model/legs.ts), [mô hình dùng chung](src/model/portraits.ts), [thước nước](src/CareMeters.tsx), [clip](artwork/len-3d-v168.mp4) |
| [x] | v1.67.2 · Bé tự đi dạo, vuốt lông và vỗ tay gọi bé | [Bước chân](src/model/legs.ts), [tương tác](src/model/Contact.tsx), [clip](artwork/bon-chan-3d.mp4) |
| [x] | v1.67.1 · Dáng đi bốn chân và ánh sáng trong [phòng 3D](README.md#phòng-3d) | [Nhịp bước](src/model/stride.ts), [mèo](src/model/kitten.ts), [bối cảnh](src/model/backdrop.ts), [kiểm thử](tests/stride.test.ts) |
| [x] | v1.67 · [Bé tìm chỗ nghỉ](README.md#bé-tìm-chỗ-nghỉ) và [Phòng 3D](README.md#phòng-3d) tùy chọn | [RoomStage.tsx](src/RoomStage.tsx), [mô hình](src/model), [bài thử](tests/e2e/model.spec.ts) |
| [x] | v1.66 · [Bé dẫn đường](README.md#bé-dẫn-đường). Bé chờ bên tô, đẩy đồ chơi ưa thích và cho bạn bắt giữa đường | [room.ts](src/room.ts), [RoomStage.tsx](src/RoomStage.tsx), [pixels.ts](src/pixels.ts), [MatToy.tsx](src/MatToy.tsx), [bài thử](tests/e2e/guide.spec.ts) |
| [x] | v1.64.1 · Dấu hiệu đói, khát, dơ, mệt trên mèo. Thước nước theo bữa, giữ lịch chăm khi tắt hiệu ứng | [game.ts](src/game.ts), [pixels.ts](src/pixels.ts), [CareMeters.tsx](src/CareMeters.tsx), [home.css](src/home.css) |
| [x] | v1.65 · Bưu thiếp rạp bóng. Mỗi cảnh giữ một ảnh theo bé, có thể tải PNG từ Album | [TheatrePrint.tsx](src/TheatrePrint.tsx), [theatre.ts](src/theatre.ts), [Album.tsx](src/Album.tsx), [houseState.ts](src/houseState.ts) |
| [x] | v1.61 · Sân khấu rối bóng, căn theo tay hoặc bàn phím từ ngày đầu | [ShadowStage.tsx](src/ShadowStage.tsx), [theatreArt.ts](src/theatreArt.ts), [theatre.css](src/theatre.css) |
| [x] | v1.62 · Trăng rơi xuống ao, lưu từng cảnh và tính lần chơi trong ngày | [theatre.ts](src/theatre.ts), [houseState.ts](src/houseState.ts), [save.ts](src/save.ts) |
| [x] | v1.63 · Hai đoạn kết, đèn cá và đèn trăng bên gối | [NightLight.tsx](src/NightLight.tsx), [RoomStage.tsx](src/RoomStage.tsx) |
| [x] | v1.64 · Vá diễn thêm cùng bé, ngôi sao trên đèn, lối tắt từ lều và Nhật ký | [WeaveRoom.tsx](src/WeaveRoom.tsx), [DayHouse.tsx](src/DayHouse.tsx), [Life.tsx](src/Life.tsx) |
| [x] | v1.53 · Đo lần mở Nhà đầu và mở lại, hoãn khởi tạo AudioContext sau tiếng chào trên Chromium | [audio.ts](src/audio.ts), [phoneMeter.ts](src/phoneMeter.ts), [PhoneCheck.tsx](src/PhoneCheck.tsx) |
| [x] | v1.54 · Giữ bóng chậm, vồ bóng nhanh, nằm khều khi mệt. Bắt lại bóng trên đường về | [MatToy.tsx](src/MatToy.tsx), [RoomStage.tsx](src/RoomStage.tsx) |
| [x] | v1.55–v1.58 · Ba lối gặp Vá, lau nước, chọn chỗ cho bạn mới, bữa ăn và hai nhịp kéo len | [WeaveRoom.tsx](src/WeaveRoom.tsx), [RugHands.tsx](src/RugHands.tsx), [weave.css](src/weave.css) |
| [x] | v1.59 · Ca vá thuê 40 xu có thể tạm nghỉ. Thảm trong truyện được vá miễn phí | [Work.tsx](src/Work.tsx), [weave.ts](src/weave.ts), [houseState.ts](src/houseState.ts) |
| [x] | v1.60 · Hai nơi đặt thảm, lưu ảnh theo bé, tải lại PNG trong Album | [RugArt.tsx](src/RugArt.tsx), [Album.tsx](src/Album.tsx), [kiểm thử](tests/e2e/weave.spec.ts) |
| [x] | v1.45 · Bé rình sau tủ, leo lên bậu, ngủ trên ghế, nằm duỗi, hé một mắt và giơ chân khi vuốt lâu. Dấu chân sau tắm và cuộn giấy lúc tan ca | [RoomStage.tsx](src/RoomStage.tsx), [Care.tsx](src/Care.tsx), [house.ts](src/house.ts) |
| [x] | v1.46 · [Chơi trên thảm](README.md#ra-hiên) bằng bóng len, tay áo hoặc lá. Hất bóng, bắt lại khi còn lăn, kéo món bé tha tới. Bé nhớ sáu lượt gần nhất | [MatToy.tsx](src/MatToy.tsx), [room.css](src/room.css) |
| [x] | v1.47 · Mèo con, trưởng thành từ ngày 30, lớn tuổi từ ngày 120. Dáng, tiếng kêu và nhịp chơi dựa trên thời gian sống cùng bé | [pixels.ts](src/pixels.ts), [audio.ts](src/audio.ts), [houseState.ts](src/houseState.ts) |
| [x] | v1.48 · Chăm chút gồm cân, gỡ lông, chăm móng, lau vành tai, xem lại bảy lần cân và ghé phòng tắm | [PorchHub.tsx](src/PorchHub.tsx), [porch.ts](src/porch.ts) |
| [x] | v1.49 · [Khu phố mèo](artwork/porch-days.png) có Đốm, Mận và Muối. Sáu việc luân phiên, giữ tiến độ riêng cho mỗi địa điểm | [StreetArt.tsx](src/StreetArt.tsx), [porch.ts](src/porch.ts) |
| [x] | v1.50 · [Góc chủ tiệm](README.md#tiệm-nhỏ) có kệ, đồ trưng bày, khách quen và chỗ ngồi cho bé phụ gói | [Everyday.tsx](src/Everyday.tsx), [living.ts](src/living.ts) |
| [x] | v1.51 · Ngày về nhà, tuần đầu, hội phố và sinh nhật với Mực. Tặng bù, lưu ảnh PNG, xem lại từ Album | [Album.tsx](src/Album.tsx), [StreetArt.tsx](src/StreetArt.tsx) |
| [x] | v1.52 · [Tiếng chuông ngoài hiên](README.md#tiếng-chuông-ngoài-hiên) nối hai kết thúc truyện chìa khóa. Năm chương và ba đoạn kết | [Life.tsx](src/Life.tsx), [PorchHub.tsx](src/PorchHub.tsx), [porch.ts](src/porch.ts) |
| [x] | v1.37 · Bé ngáp, duỗi người, ngủ, liếm lông, uống nước, chạy tới cửa sổ và cùng bạn ra đón khi tan ca | [RoomStage.tsx](src/RoomStage.tsx), [pixels.ts](src/pixels.ts), [HouseGuests.tsx](src/HouseGuests.tsx) |
| [x] | v1.38 · [Chơi đôi](artwork/living.png) cùng Mực hoặc bạn cùng nhà. Đuổi bắt, chuyền bóng, giận dỗi, làm hòa và ngủ chung | [Everyday.tsx](src/Everyday.tsx), [living.ts](src/living.ts) |
| [x] | v1.39 · Tám trải nghiệm gần nhất ảnh hưởng đến năm nét tính nết. Các lựa chọn cũ và bốn nhánh kỷ niệm vẫn giữ nguyên | [room.ts](src/room.ts), [houseState.ts](src/houseState.ts) |
| [x] | v1.40 · Ăn ké, vụn hạt, nhai, uống nước, ngửi món trước khi ăn, giũ lông và vuốt má | [CareTools.tsx](src/CareTools.tsx), [Snack.tsx](src/Snack.tsx), [Care.tsx](src/Care.tsx), [audio.ts](src/audio.ts) |
| [x] | v1.41 · [Bé hôm nay](README.md#bé-hôm-nay) khi hắt hơi, mệt, căng thẳng, sợ sấm hoặc vừa về từ phòng khám. Quà dưới gối mỗi ba ngày | [Everyday.tsx](src/Everyday.tsx), [living.ts](src/living.ts) |
| [x] | v1.42 · Sắp xếp năm món, bốn màu tường. Bóng lăn theo chiều kéo, bé ghé ngửi đồ mới | [ArrangeRoom.tsx](src/ArrangeRoom.tsx), [houseArt.ts](src/houseArt.ts), [everyday.css](src/everyday.css) |
| [x] | v1.43 · [Tiệm nhỏ](README.md#tiệm-nhỏ), bốn bậc công việc, đơn gói quà và khách đặc biệt. Ca thường, quầy bánh và tiệm dùng chung sổ ca | [Work.tsx](src/Work.tsx), [game.ts](src/game.ts), [stall.ts](src/stall.ts), [save.ts](src/save.ts) |
| [x] | v1.44 · [Chiếc chìa khóa thứ ba](README.md#chiếc-chìa-khóa-thứ-ba) nối ba kết thúc ở lều. Bốn chương, hai kết thúc, gặp lại Mây và lưu lựa chọn trong Kỷ vật | [living.ts](src/living.ts), [DayHouse.tsx](src/DayHouse.tsx), [Life.tsx](src/Life.tsx) |
| [x] | v1.29 · [Bé bày trò](artwork/house.png), bảy trò trong phòng, cuộn giấy thu theo tay và bóng xoay theo quãng đường | [house.ts](src/house.ts), [HouseStage.tsx](src/HouseStage.tsx), [RoomStage.tsx](src/RoomStage.tsx) |
| [x] | v1.30 · Ghi nhớ vuốt đầu, bóng len, pate, hồi phục và ngày xa nhà. Bé chủ động tìm đồ chơi hoặc đưa chân | [houseState.ts](src/houseState.ts), [room.ts](src/room.ts) |
| [x] | v1.31 · [Nhà của bé](README.md#nhà-của-bé), sáu phòng vuốt qua lại, dùng chung giờ ăn và chải lông | [DayHouse.tsx](src/DayHouse.tsx), [houseArt.ts](src/houseArt.ts) |
| [x] | v1.32 · Suối đá, Vườn bướm và Đồi cỏ. Mỗi đường ba chặng và một kỷ vật | [house.ts](src/house.ts), [houseArt.ts](src/houseArt.ts) |
| [x] | v1.33 · Tủ đồ theo từng bé. Hai món có sẵn, hai món mở qua dã ngoại và dự hội | [pixels.ts](src/pixels.ts), [shared.tsx](src/shared.tsx) |
| [x] | v1.34 · Đón tối đa hai bạn. Năm việc chăm riêng mỗi ngày, giữ tiến độ của bé đầu | [HouseGuests.tsx](src/HouseGuests.tsx), [houseState.ts](src/houseState.ts) |
| [x] | v1.35 · Bốn mùa đổi sau bảy ngày nuôi. Bốn lễ hội và huy hiệu xem lại trong Kỷ vật | [house.ts](src/house.ts), [DayHouse.tsx](src/DayHouse.tsx) |
| [x] | v1.36 · [Căn cứ bí mật](README.md#căn-cứ-bí-mật), tám chương, lều trong phòng, ảnh hai bé và ba kết thúc | [Life.tsx](src/Life.tsx), [house.ts](src/house.ts), [houseArt.ts](src/houseArt.ts) |
| [x] | v1.28 · [Nghe tim bé](artwork/paper-fish.png), dừng đồng hồ sự cố khi chờ tải, mang hai tô sau khám và ghi chuyện sáng hôm sau | [Checkup.tsx](src/Checkup.tsx), [FloorSpot.tsx](src/FloorSpot.tsx), [CareTools.tsx](src/CareTools.tsx), [game.ts](src/game.ts) |
| [x] | v1.28 · [Cá giấy đưa thư](README.md#cá-giấy-đưa-thư), ba thư nối đêm hoa đăng và trò Vồ cá giấy. Tách Nhật ký, giảm lượt vẽ mèo và thời gian mở đồ chơi | [events.ts](src/events.ts), [boatState.ts](src/boatState.ts), [PlayRoom.tsx](src/PlayRoom.tsx), [playArt.ts](src/playArt.ts), [kiểm thử](tests/e2e/aftercare.spec.ts) |
| [x] | v1.27 · [Đêm hoa đăng](artwork/paper-boat.png), chọn điều ước, thả đèn, xem lại thư và lưu ảnh từng bé | [BoatPond.tsx](src/BoatPond.tsx), [BoatPhoto.tsx](src/BoatPhoto.tsx), [Album.tsx](src/Album.tsx), [albumPage.ts](src/albumPage.ts) |
| [x] | v1.26 · [Đua thuyền cùng Mực](artwork/paper-boat.png), năm nhịp chèo, cờ theo hình đã gửi và kỷ lục riêng | [BoatRace.tsx](src/BoatRace.tsx), [boatGame.ts](src/boatGame.ts), [boatArt.ts](src/boatArt.ts), [boat.css](src/boat.css) |
| [x] | v1.25 · [Chiếc thuyền giấy của Mực](artwork/paper-boat.png), kéo thuyền, tạo sóng, đọc thư theo bữa trưa và gửi hình | [BoatStory.tsx](src/BoatStory.tsx), [BoatPond.tsx](src/BoatPond.tsx), [boatState.ts](src/boatState.ts), [boat.test.ts](tests/boat.test.ts), [boat.spec.ts](tests/e2e/boat.spec.ts) |
| [x] | v1.24 · [Bữa trưa bên cửa sổ](artwork/window-lunch.png), mời Mực, trượt tô, cụng trán hoặc đổi phần và lưu kỷ niệm | [Lunch.tsx](src/Lunch.tsx), [lunchGame.ts](src/lunchGame.ts), [lunchArt.ts](src/lunchArt.ts), [lunch.css](src/lunch.css), [lunch.test.ts](tests/lunch.test.ts), [lunch.spec.ts](tests/e2e/lunch.spec.ts) |
| [x] | v1.23 · [Món tủ của bé](artwork/flavors.png), hai vị hạt, kéo muỗng và lưu sở thích trong Nhật ký | [flavor.ts](src/flavor.ts), [Snack.tsx](src/Snack.tsx), [snack.css](src/snack.css), [flavor.test.ts](tests/flavor.test.ts), [flavor.spec.ts](tests/e2e/flavor.spec.ts) |
| [x] | v1.22 · [Ba bữa cùng bé](artwork/meals.png), đói và khát sau vận động hoặc sau 3 giờ, lưu từng tô | [game.ts](src/game.ts), [CareTools.tsx](src/CareTools.tsx), [meals.test.ts](tests/meals.test.ts), [meals.spec.ts](tests/e2e/meals.spec.ts) |
| [x] | v1.22 · [Vệt nắng trên thảm](artwork/meals.png), kéo rèm, tha gối, ngắm mưa và ghi Nhật ký | [Curtain.tsx](src/Curtain.tsx), [curtainArt.ts](src/curtainArt.ts), [curtain.css](src/curtain.css), [curtain.test.ts](tests/curtain.test.ts), [curtain.spec.ts](tests/e2e/curtain.spec.ts) |
| [x] | v1.21 · [Góc nghỉ của bé](artwork/rest.png), kéo khăn hoặc gối, phản ứng theo tính cách, kỷ niệm sáng hôm sau | [RestCorner.tsx](src/RestCorner.tsx), [BeddingArt.tsx](src/BeddingArt.tsx), [restArt.ts](src/restArt.ts), [useCarry.ts](src/useCarry.ts), [rest.test.ts](tests/rest.test.ts), [rest.spec.ts](tests/e2e/rest.spec.ts) |
| [x] | v1.20 · [Bé đi ngoài khay](artwork/floor.png), có 15 giây để giúp bé, hai cách dọn, khám trả dần và lưu từng bước qua ngày | [floor.ts](src/floor.ts), [FloorSpot.tsx](src/FloorSpot.tsx), [FloorCleanup.tsx](src/FloorCleanup.tsx), [floorArt.ts](src/floorArt.ts), [floor.test.ts](tests/floor.test.ts), [floor.spec.ts](tests/e2e/floor.spec.ts) |
| [x] | v1.19 · [Sổ bánh của bé](artwork/recipes.png), sáu lời nhắn, kéo khuôn và món trang trí, lật thẻ, giữ từng bước theo bạn | [recipes.ts](src/recipes.ts), [RecipeBook.tsx](src/RecipeBook.tsx), [recipeArt.ts](src/recipeArt.ts), [recipes.css](src/recipes.css), [recipes.spec.ts](tests/e2e/recipes.spec.ts) |
| [x] | v1.19 · Đổi cặp khách trong ảnh hội, nhận thẻ khi lĩnh lương và khôi phục ca cũ có đủ dữ liệu | [Work.tsx](src/Work.tsx), [stall.ts](src/stall.ts), [guestBook.ts](src/guestBook.ts), [stall.test.ts](tests/stall.test.ts) |
| [x] | v1.18 · [Quầy bánh chợ đêm](artwork/stall.png), hai khách trong ảnh hội, ba khuôn, kéo ca bột, canh lửa, giao bánh, lưu đơn và nhận lương một lần | [stallState.ts](src/stallState.ts), [stall.ts](src/stall.ts), [NightStall.tsx](src/NightStall.tsx), [stallArt.ts](src/stallArt.ts), [stall.css](src/stall.css), [stall.test.ts](tests/stall.test.ts) |
| [x] | v1.18 · Đoán chiếc hộp với ba hộp giống nhau và ba mức trộn, hai cảnh đo mới | [play.ts](src/play.ts), [playArt.ts](src/playArt.ts), [PlayRoom.tsx](src/PlayRoom.tsx), [PhoneCheck.tsx](src/PhoneCheck.tsx), [play.test.ts](tests/play.test.ts), [stall.spec.ts](tests/e2e/stall.spec.ts) |
| [x] | v1.17 · [Ngày hội khu phố](artwork/fair.png), sáu bạn, 18 lời kể theo quà, giăng cờ, treo quà, đổi chỗ và lưu cách bày | [fairGame.ts](src/fairGame.ts), [Fair.tsx](src/Fair.tsx), [fair.css](src/fair.css), [fair.test.ts](tests/fair.test.ts) |
| [x] | v1.17 · Gọi bé giơ chân chào, chụp và lật ảnh nhóm trong Album, thêm cảnh thử trên điện thoại | [fairArt.ts](src/fairArt.ts), [FairPhoto.tsx](src/FairPhoto.tsx), [phoneMeter.ts](src/phoneMeter.ts), [fair.spec.ts](tests/e2e/fair.spec.ts) |
| [x] | v1.16 · [Sang nhà bạn chơi](artwork/outing.png), sáu lá thư, kéo quà, mở rèm, tìm manh mối, lưu và tiếp tục theo từng bạn | [visitGame.ts](src/visitGame.ts), [PackGift.tsx](src/PackGift.tsx), [Outing.tsx](src/Outing.tsx), [visitArt.ts](src/visitArt.ts), [visit.test.ts](tests/visit.test.ts) |
| [x] | v1.16 · Ảnh chuyến đi trong Album tình bạn, hai cảnh thử và đo thời gian phản hồi khi tặng quà và tìm đồ | [VisitPrint.tsx](src/VisitPrint.tsx), [FriendPhoto.tsx](src/FriendPhoto.tsx), [phoneMeter.ts](src/phoneMeter.ts), [outing.spec.ts](tests/e2e/outing.spec.ts) |
| [x] | v1.15 · Bóng len xoay theo quãng đường lăn trên thảm, mèo vươn chân đón và trả bóng. Lưu ngay từng lượt, tôn trọng giảm chuyển động | [YarnRoll.tsx](src/YarnRoll.tsx), [RoomPanels.tsx](src/RoomPanels.tsx), [yarn.spec.ts](tests/e2e/yarn.spec.ts) |
| [x] | v1.15 · [Mời bạn đến nhà](artwork/playdate.png), sáu lời hẹn, ba hoạt cảnh, Album tình bạn theo từng bé và hai cảnh thử có nút Kết quả trong hộp thoại | [playdateGame.ts](src/playdateGame.ts), [Playdate.tsx](src/Playdate.tsx), [FriendPhoto.tsx](src/FriendPhoto.tsx), [playdate.spec.ts](tests/e2e/playdate.spec.ts) |
| [x] | v1.14 · [Khách quen của bé](artwork/regulars.png), sáu dấu, thư theo ca, gặp lại tại quán và trưng kỷ vật trong phòng. Khôi phục dấu từ biên nhận v1.13 | [guestBook.ts](src/guestBook.ts), [regulars.ts](src/regulars.ts), [RegularsPanel.tsx](src/RegularsPanel.tsx), [JobCharm.tsx](src/JobCharm.tsx), [regulars.spec.ts](tests/e2e/regulars.spec.ts) |
| [x] | v1.14 · Giảm khựng khi chạm bật tiếng lần đầu trên Chromium. WebKit tiếp tục mở Web Audio trong sự kiện chạm | [audio.ts](src/audio.ts), [main.tsx](src/main.tsx), [audioGesture.test.ts](tests/audioGesture.test.ts) |
| [x] | v1.13 · [Bảng việc](artwork/work.png), [sáu cảnh làm thêm](artwork/shifts.png), chuỗi làm đúng, tạm nghỉ và nhận lương | [Work.tsx](src/Work.tsx), [WorkScene.tsx](src/WorkScene.tsx), [workArt.ts](src/workArt.ts), [shift.ts](src/shift.ts), [work.spec.ts](tests/e2e/work.spec.ts) |
| [x] | v1.13 · [Kéo dụng cụ](artwork/care.png), vuốt lưng bé, lăn bóng theo lực tay, dây cần câu đung đưa, bỏ nền vuông ở bọt, dấu chân và tô | [CareTools.tsx](src/CareTools.tsx), [care.css](src/care.css), [toyMotion.ts](src/toyMotion.ts), [PlayRoom.tsx](src/PlayRoom.tsx), [Wand.tsx](src/Wand.tsx), [trail.css](src/trail.css) |
| [x] | v1.13 · [Thư của Mực](artwork/garden-letter.png), gợi ý theo vị khách và chỗ đậu, hai món treo cửa, ảnh chung trong Album | [gardenMail.ts](src/gardenMail.ts), [GardenLetter.tsx](src/GardenLetter.tsx), [SillCharm.tsx](src/SillCharm.tsx), [GardenPhoto.tsx](src/GardenPhoto.tsx), [gardenLetter.spec.ts](tests/e2e/gardenLetter.spec.ts) |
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
| [x] | Dùng lại mèo và cảnh phòng khách trong cả sáu trò. Vùng chạm theo đồ đạc khi xoay máy. Vẽ lại cần câu, tư thế vồ và đẩy bóng. Đồng hồ, điểm và nút điều khiển ở hai mép màn hình | [RoomStage.tsx](src/RoomStage.tsx), [Wand.tsx](src/Wand.tsx), [furniture.ts](src/furniture.ts), [playLayout.ts](src/playLayout.ts), [playLayout.test.ts](tests/playLayout.test.ts) |

Dùng [pixel.css](src/pixel.css) để chỉnh giao diện chung và [icons.tsx](src/icons.tsx) để thêm biểu tượng. Mèo và bối cảnh được vẽ bằng [pixels.ts](src/pixels.ts) và [scenes.tsx](src/scenes.tsx). Tranh cũ lưu tại [artwork/original](artwork/original). [audio.ts](src/audio.ts) phát hai tệp MP3 trong [public/sounds](public/sounds). Chỉnh mã trong `src/` và tài nguyên trong `public/`. Thư mục `dist/` được tạo lại khi build.

## Những điểm cần giữ khi sửa

- Theo [hướng dẫn hình ảnh và tương tác](AGENTS.md#hình-ảnh-và-cảm-giác-tương-tác). Vật phẩm pixel có nền trong suốt. Mỗi thao tác nắm, kéo, trượt hoặc lăn đều cần phản hồi theo tay. Khi thả hụt, chỉ hình trượt về, vùng chạm sẵn sàng cho lần kéo kế tiếp. Thử cả hủy và kéo lại ngay trên màn hình nhỏ.
- Nhà lưu trong `cat.house`. Khi sang ngày, xóa tiến độ việc trong ngày và nhu cầu của các bạn, giữ lều, bước dựng lều, kỷ vật, thói quen và đồ đang đeo. Khi bé về nhà mới, lưu các bạn theo hồ sơ cũ. Chỉ nhận xu, điểm danh và gắn bó theo luật của bé đầu.
- Góc nghỉ là lựa chọn miễn phí trong ngày. Lưu từ lúc thả đúng chỗ, sáng hôm sau ghi một dòng riêng cho bé. Không thay đổi lượt chăm, giấc mơ, bước dọn sàn hay tự cho bé ngủ qua ngày.
- Gắn bó chỉ tăng khi người chơi tự chăm đủ bốn chỉ số. Xu không mua được gắn bó. Bỏ lỡ một ngày không xóa dấu chân.
- Cả ba cách đón đều tốn tổng cộng 600 xu. Xuất xứ chỉ ảnh hưởng giai đoạn đầu. Bác sĩ cho khám trước kể cả khi hết xu.
- Hậu quả phải có cảnh báo. Khi người chơi vắng lâu, hạn chờ hồi sinh 7 ngày bắt đầu **từ lúc mở lại game**. Không thu tiền thật để cứu mèo.
- Dữ liệu nằm trong `localStorage` với khóa `meo-oi-v1` cho bản chính và `meo-oi-trial-v1` cho bản thử. Khi thay cấu trúc `Game` hoặc `Cat`, kiểm tra khả năng đọc bản lưu cũ và chuyển qua lại giữa hai bản. Chưa có đồng bộ giữa thiết bị.
- Mỗi góc chỉ ảnh hưởng tính cách một lần mỗi ngày. Lượt trò chơi kết thúc với ít nhất một điểm được tính cho mục Vui nếu chưa chơi hôm đó. Chơi lại không cộng thêm xu, gắn bó hay dấu chân. Qua ngày xóa lượt dở và danh sách góc đã ghé, giữ ảnh, khung, thói quen và kỷ lục.
- Bữa đầu đủ hạt và nước mới tính phần Bụng cho ngày chăm. Mỗi bữa đủ hai tô, vận động hoặc chờ 3 giờ mới mở bữa kế. Tối đa ba bữa, giữ 20 xu cả ngày. Hai bữa phụ không chặn đi ngủ, không ảnh hưởng dấu chân hoặc phí khám. Lưu riêng hai tô, qua ngày đặt lại.
- Rèm giữ vị trí và thời tiết riêng trong ngày. Chọn mưa hay nắng không thay đổi thời tiết chung hoặc làm mất tiến độ khám phá cửa sổ. Chỉ ghi Nhật ký lần đầu kéo hết rèm của mỗi bé.
- Riêng cuộc tìm quà lưu từng dấu đúng và ngày mở quà trên bưu thiếp của bé. Sang ngày vẫn giữ được các dấu đã tìm. Chơi ngược chỉ là một lượt xem lại, không ghi đè quà hay thêm dòng vào Nhật ký.
- Giấc mơ chỉ mở khi bé đã nhận quà và ngủ sau khi được chăm đủ. Giữ từng bước trong đêm. Sang ngày, chỉ ghi chuyện nếu người chơi đã hoàn thành cả ba bước, rồi xóa tiến độ đêm cũ.
- Mỗi kết thúc giấc mơ mở một hạt cho đúng bé, kể cả khi chỉ có lời kể v1.9. Sau ba giọt đầu, phải sang ngày khác mới tưới tiếp để hoa nở. Không trừ xu, không mất cây nếu bỏ lỡ ngày và không ghi trùng hoa khi mơ lại.
- Mỗi chậu đã nở giữ một ảnh. Có thể đổi chỗ đậu trước khi chụp. Lưu ngày, màu lông, chậu và vị trí để vẽ lại ảnh khi cần. Không lưu dữ liệu PNG vào bản chơi. Nút Kết quả chỉ có ở trang đo và phải chạm được cả trong lẫn sau trò tìm quà.

## Chơi cùng bé · v1.72

- Cả sáu trò dùng thời gian khung hình của trình duyệt khi đang chơi. Thanh thời gian cập nhật trực tiếp. Khi giảm chuyển động, bé giữ tư thế tĩnh và đồng hồ cập nhật theo giây. Khi ẩn trang, game tạm dừng và lưu lại.
- [Bé vồ lông vũ](artwork/can-cau-v172.mp4) có lấy đà, giơ hai chân trước và hạ vai khi tiếp đất. Bé 3D quay theo đúng hướng chạy, bóng đổ ở sàn. Cần câu đổi hướng lúc lấy đà, giữ thời lượng cú nhảy. Khi đang trên không, bé ghi nhớ điểm mới cho lượt tiếp theo. Cá giấy nghiêng theo nhịp bơi, đom đóm đậu thoáng qua khi bắt trúng.
- Bé ló ra rồi rụt xuống ở Trốn tìm và Đoán chiếc hộp. Khi hủy kéo len, bóng trở về giữa thảm mà không tính lượt. Chuỗi trúng lưu cùng ván, không tăng thưởng hoặc thay đổi điểm chăm sóc.
- Clip dùng đồng hồ mô phỏng, 270 khung ở 60 hình/giây. Các phép đo trên trình duyệt bên dưới thực hiện riêng, không quay clip.

## Mười cảnh khám phá · v1.71

- [Bóng len](artwork/ball-v171.png), [Tủ gỗ](artwork/snack-v171.png) và [Giờ ngủ](artwork/dream-v171.png) cùng bảy cảnh còn lại dùng phông minh họa vẽ một lần, đạo cụ trong suốt và bé 3D. Bé nhìn theo vật, giơ chân khi chơi và nhắm mắt nằm trong giỏ khi ngủ. Vị trí chạm và hình gợi ý cùng dùng tọa độ của cảnh. Dấu chân trên cây cào di chuyển theo ngón tay.
- Ảnh trong Khoảnh khắc và trên tường được vẽ tĩnh, không chạy hoạt ảnh cho từng ảnh nhỏ. Năm cảnh Gắn bó tăng độ nét của bé trong bản thử. Bản pixel ở `/` vẫn dùng tranh gốc.
- Dùng cùng cơ chế chuyển bảng với Nhà để giữ cảnh cũ trong khi chờ mã bảng. Kiểm tra WebGL trước khi khôi phục bảng để máy thiếu WebGL dùng hình và vùng chạm pixel cùng lúc.

## Xoay theo tay và chuyển phòng · v1.70

- Vào **Chơi → Dạy bé → Xoay vòng**. Vẽ theo một trong hai chiều. Vệt vẽ bám tay, hủy khi nhấn Esc, đổi kích thước hoặc rời trang. Bài tập có thể dùng nút và bàn phím. Bé bước tới, quay nửa vòng rồi học xoay trọn vòng. Chân trụ đi theo cung tròn, đầu quay trước và đuôi theo sau. Khi tự khoe bài xoay, bé dùng cùng động tác.
- Phòng tập 3D giữ dấu chân kỷ niệm trên cửa kính. [Clip hai chiều](artwork/xoay-v170.mp4) không tiếng, ghi 30 hình/giây theo đồng hồ mô phỏng. Thêm cá, thịt gà, nồi, tô, khăn, vòi sen, máy sấy và bình tưới. Đạo cụ dùng hình trong suốt dựng một lần. Khi khôi phục bảng, bộ vẽ sẵn sàng trước khi chọn kích thước canvas.
- Bản 3D tranh thủ dựng trước nền phòng khi rảnh. Sau khi chuyển phòng, chuẩn bị phòng kế tiếp theo chiều vừa đi. Giữ tối đa ba phông. Khi đổi hướng nhanh, hủy công việc đang chờ. Trang chính vẫn dùng pixel và chung luật chăm bé.

## Từ vai lên cằm và sáu phòng trong Nhà · v1.69

- Trong bản 3D, đầu đi theo đường cong của vai, cằm đưa ra trước khi cúi, vòng cổ ôm nghiêng và bo mép. Vị trí đầu, thân và bàn chân dùng chung tiến trình đứng lên. Khi ăn, bé chuyển dần giữa ngửi, nhai và ngẩng đầu.
- Bảng mở bằng chuyển động liên tục. Hoạt ảnh mèo dùng thời gian thực và mỗi bé giữ tư thế riêng, kể cả khi hai bé chung màu lông. Cảnh phòng chính dừng khi bị che. Khi chuyển tab, tắt chuyển động hoặc bật giảm chuyển động trên thiết bị, hình mèo trong bảng ngừng chạy.
- Sáu phòng trong Nhà và các cảnh đi suối, đồi cỏ, cánh đồng và hội mùa dùng phông dựng từ mô hình. Dùng lại hai phông gần đây, dùng chung bộ vẽ với mèo. Vị trí vật phẩm, màu tường, mùa và luật chơi giữ nguyên. Thêm hình 3D cho trụ cào, cây, gối, giỏ, chim, gói hạt, xà phòng và dùng lại các mẫu len, hộp, bàn chải.
- Chiều cao bảng giữ ổn định khi chuyển phòng. [Ảnh bé bước đi](artwork/dang-di-v169.png) và [clip không tiếng 25 hình/giây](artwork/nha-v169.mp4) được chụp riêng với lượt đo hiệu năng.

## Cuộn len, bữa ăn và trò chơi 3D · v1.68

- [Xem clip](artwork/len-3d-v168.mp4) và [ảnh trong phòng](artwork/len-3d-v168.png). Clip không tiếng dùng đồng hồ mô phỏng 30 Hz. Số đo bên dưới lấy riêng khi chơi trên trình duyệt.
- Chân có bề mặt cong liền từ vai hoặc hông qua gối đến cổ chân. Mỗi bàn chân có ba ngón. Sau khi thả, len rơi, nảy, xoay theo quãng lăn và dừng tại vị trí mới. Nếu bước đi chạm bóng, bé đá bóng theo hướng đang đi. Cú đá không cộng thêm lượt chăm. Có thể bắt lại, hủy kéo, dùng phím hoặc xoay máy.
- Mèo và các dụng cụ dùng chung mô hình trong phòng, bảng chăm sóc, ảnh và các trò nhỏ. Phòng vẫn hiện sau sân chơi. Mô hình dụng cụ được vẽ một lần trên nền trong suốt, dùng lại khi kéo. Các cảnh truyện, đồ trang trí riêng và giao diện vẫn có phần vẽ pixel.
- Cả hai chế độ có hai lớp sóng. [Bốn thước](README.md#nhìn-bé-đoán-ý) thay đổi theo giờ ăn và giờ chăm. Bản lưu thiếu giờ chăm không bị trừ điểm. Trạng thái hoàn thành, tiền và lịch bệnh giữ nguyên.

## Bé đi dạo, vuốt lông và vỗ tay · v1.67.2

- Bé tự chọn lúc đi dạo, xen giữa những lần nghỉ và hoạt động trong phòng. Đã bỏ đuổi theo con trỏ trong cả hai chế độ. Kéo đồ chơi vẫn thu hút bé.
- Phòng 3D có tư thế đứng riêng. Hông nâng lên, lưng duỗi ra, cổ và vòng chuông đi theo vai. Mỗi chân có hai đoạn, nhấc bàn chân khi vung và đặt xuống khi chịu lực. Nhịp dựa vào quãng đường và thời gian.
- Vuốt trực tiếp hoặc chọn **Vuốt lông** để bé dụi má. Nút **Vỗ tay** phát tiếng gọi và bé về thảm. Không dùng micro, không đổi bản lưu hay lượt chơi.
- [Ảnh trong phòng](artwork/bon-chan-3d.png) và [clip không tiếng](artwork/bon-chan-3d.mp4) dùng 500 khung hình theo đồng hồ mô phỏng 60 Hz. Đo P95 riêng khi chơi.

## Dáng đi và ánh sáng phòng 3D · v1.67.1

- Bé đổi hướng theo đà, di chuyển bốn chân theo quãng đường và kích thước trên màn hình. Vai, hông, đuôi và đầu lệch nhịp tự nhiên. Bé giơ chân, rửa mặt, ngáp và duỗi mình. Tắt chuyển động hoặc xoay máy sẽ bỏ quán tính cũ.
- Nền tường, phối cảnh sàn gỗ và vệt nắng được vẽ khi dựng lại bối cảnh. Đồ đạc có thêm chi tiết, bóng đổ và màu theo ánh sáng ngoài cửa. Biểu tượng đồ chăm bé chỉ tải trong bản thử.
- [Xem chuyển động](artwork/dang-di-3d.mp4) và [ảnh trong game](artwork/phong-3d-v1671.png). Clip dùng đồng hồ mô phỏng 60 khung hình/giây. Độ mượt thực tế được đo riêng trong trình duyệt.

## Bé tìm chỗ nghỉ và phòng 3D · v1.67

- Khi mệt từ ngày thứ hai, bé tới giỏ, giẫm khăn rồi cuộn mình. Chạm bé hoặc giỏ để mở Góc nghỉ. Game lưu lựa chọn trong ngày riêng với quá trình hồi phục sau khám.
- Mở **Cài đặt → Thử 3D** hoặc `/?3d=1`. Mỗi thẻ có một bản sao riêng, dùng cùng luật và nút điều khiển. [Ảnh chụp trong game](artwork/phong-3d.png). Bảng chăm sóc, trò nhỏ và một số cảnh đặc biệt vẫn là pixel.
- Phòng 3D vẽ sẵn phần tĩnh. Bé và bóng dùng thời gian thực, độ phân giải tối đa 1,25 triệu điểm ảnh mỗi lớp. Tạm dừng khi có bảng che hoặc ẩn trang, hỗ trợ giảm chuyển động và dự phòng pixel khi thiếu hoặc mất WebGL 2.

## Bé dẫn đường · v1.66

- [x] Bé ưu tiên bữa ăn và nước trước khi rủ chơi. Chào bạn và khám phá đồ vừa đặt xong, bé đi đến bên tô, nhìn xuống rồi ngẩng đầu. Tô đỏ đổi sang xanh khi chỉ còn thiếu nước. Có thể chạm tô ngay cả khi bé chưa ra khỏi thùng.
- [x] Bé dùng món quen trong sáu lượt gần nhất hoặc món đang có trên thảm. Khi bóng lăn, quãng đường và góc xoay dùng cùng nhịp. Tay áo trượt, lá nghiêng. Bắt giữa chừng giữ vị trí đang thấy. Nếu bạn không đáp lại, trò chơi không ghi lượt, không trừ xu và không đổi tiến độ.
- [x] Hai cảnh thử riêng ở đầu `/?kiemtra=1`. Chơi bằng chuột, chạm, Tab, Enter hoặc phím mũi tên. Khi tắt chuyển động, có thể chạm thẳng vào tô và đồ chơi.
- [x] So [hiệu năng, tốc độ tải, SEO và Best Practices](#kiểm-tra-cho-mỗi-thay-đổi) với v1.65. Đo P95 và số khoảng trên 50 ms khi có loa, mưa, thước nước và chuyển động. Thử thu nhỏ, xoay máy, kéo trúng, thả hụt, hủy và tải lại.

## Nhìn bé, đoán ý · v1.64.1 và Bưu thiếp sau buổi diễn · v1.65

- [x] Đưa dấu hiệu đói, khát, dơ và mệt lên chính bé. Giữ nét riêng từng bộ lông, phân biệt bé đang ốm, vừa đi khám, ngủ và được vuốt.
- [x] Bốn thước nước pixel đọc được trên màn hình nhỏ, mực Bụng theo giờ bữa tiếp hoặc sau vận động. Giữ đúng lịch chăm, kiểm tra chạm, phím, tắt chuyển động và xoay máy.
- [x] Chọn cảnh đã diễn, giữ nguyên phụ kiện, đèn và khách mời trên bưu thiếp. Mở lại từ Album, thử tải ảnh, đổi bé và nạp bản cũ.
- [x] Đối chiếu [hiệu năng, tốc độ tải, SEO và Best Practices](#kiểm-tra-cho-mỗi-thay-đổi) với v1.64. Đo P95 và số khoảng trên 50 ms khi bật loa, mưa và chuyển động. Thử kéo trúng, hụt, hủy, tải lại, lưu ảnh, kiểm tra phần tải sau lần chạm, console và mạng.

## Rạp bóng tí hon · v1.61–v1.64

| Mốc | Kế hoạch | Cách kiểm tra |
| --- | --- | --- |
| [x] v1.61 | Chơi rối bóng từ ngày đầu, dùng đúng bé đang nuôi. Kéo que cho hình khớp với bóng trên màn. | Nhấc, thả hụt, hủy, kéo đúng, chạm, phím, xoay và giảm chuyển động. |
| [x] v1.62 | Ba cảnh Thỏ, Cá và Thuyền. Mỗi bước lưu theo bé, lần khớp đầu tính vào niềm vui trong ngày. | Sang ngày, tải lại, chơi lại và kiểm tra dấu chân, xu, bữa ăn. |
| [x] v1.63 | Chọn một trong hai kết thúc và giữ chiếc đèn giấy cạnh bé khi ngủ. | Kiểm tra cả hai đèn với quà của Mực, bản cũ và khi đổi mèo. |
| [x] v1.64 | Màn diễn thêm với Vá, gắn với vị trí đặt tấm thảm. Mở lại từ Nhật ký. | Thử cả hai lối vào, hai vị trí thảm, không chiếm chỗ bạn cùng nhà. |

Áp dụng [bốn mục kiểm tra](#kiểm-tra-cho-mỗi-thay-đổi) cho các mốc này. Đo hiệu năng kéo khi bật loa, mưa và chuyển động, P95 và số khoảng trên 50 ms. So tải đầu, FCP, LCP, TBT và CLS với v1.60. Kiểm tra SEO, robots, Best Practices, console, mạng, dữ liệu chính và cảnh thử trên Chromium cùng WebKit.

## Một chỗ trên thảm · v1.53–v1.60

### Nội dung đã triển khai

**Cú đẩy thứ hai.** Bạn lăn bóng qua mép thảm. Bé đẩy trả rồi nằm xuống, hai chân vẫn ôm đuôi. Quả bóng lại lăn về phía bạn. Lần này, một sợi len màu xanh mắc ở đầu bóng. Ai vừa đẩy nó?

Bé đã biết chặn bóng từ ngày đầu. Câu chuyện của Vá tiếp nối Tiếng chuông ngoài hiên. Mở [hướng dẫn chơi](README.md#một-chỗ-trên-thảm) hoặc [xem bốn cảnh](artwork/va-rug.png).

| Mốc | Trải nghiệm | Cách kiểm tra |
| --- | --- | --- |
| [x] v1.53 · Mở Nhà | Đo riêng lần mở đầu và mở lại khi có và không có tiếng. Lời chào phát ngay, còn bước tạo AudioContext trên Chromium thực hiện sau khi bảng đã hiện. | So thời gian mở lẫn độ mượt trong giây kế tiếp. Giữ tiếng sau chạm, khi quay lại ứng dụng và khi máy buộc phát bằng tệp. Xem [mốc đo](#đo-trước-v153). |
| [x] v1.54 · Bé chặn bóng | Ngay ngày đầu, hất bóng chậm để bé ghì dưới chân, hất nhanh để bé vồ rồi đẩy trả. Bé nhìn theo đường bóng và chọn chân gần nhất. Khi mệt, bé nằm khều bóng. | Bắt lại giữa đường không giật về điểm xuất phát. Chạm vẫn mở Bóng len. Thử cả hai hướng, mèo con và mèo lớn tuổi. |
| [x] v1.55 · Cú đẩy thứ hai | Sau Tiếng chuông ngoài hiên, một cú trả bóng lạ dẫn tới bé mèo có một tai vá màu kem, tên là Vá. Ba kết thúc trước cho ba cách gặp. | Bản lưu cũ mở đúng đầu mối. Có thể xem lại ở hiên nếu bỏ lỡ hoặc tắt chuyển động. Không cần thắng trò bóng. |
| [x] v1.56 · Chỗ khô bên cửa | Bạn kéo khăn qua vệt nước, trải khăn ở chỗ kín hoặc bên cạnh bé. Vá chỉ ló tai, rồi tự bước tới khi bạn buông tay. | Lần sau Vá tìm đúng chỗ đã chọn. Hủy khi đang lau, đổi hướng màn hình và mở lại giữ nguyên bước đã xong. |
| [x] v1.57 · Bữa ăn cách một viên gạch | Đặt bát phụ ở khoảng cách Vá thấy dễ chịu. Hai bé dần ăn cùng nhau. Khi bé nhà mệt, Vá đẩy chiếc khăn lại gần rồi nằm chờ. | Giữ ba bữa và phí 20 xu của ngày, không trừ thêm bữa hay bắt chăm khách. Ưu tiên ăn, nghỉ và khám của bé nhà. |
| [x] v1.58 · Hai đầu sợi len | Mở trò kéo len khi hai bé đã quen. Nới lỏng dây để Vá bước ra, dừng kéo để bé nhà chặn cuộn len. Cả hai vô tình kéo ra một mảnh thảm rách. | Dây chùng và căng theo tay, cuộn xoay theo quãng đường. Chạm hoặc dùng phím để kéo từng nhịp. Thả hụt không mất lượt. |
| [x] v1.59 · Ca vá thảm | Ở tiệm, xoay mảnh vải cho khớp hoa văn, luồn sợi và vuốt phẳng. Bé dùng chân giữ mép vải. Ca thường chơi riêng, còn mảnh thảm trong truyện được vá miễn phí. | Tạm nghỉ rồi tiếp tục đúng mũi khâu. Hết ca hoặc chưa mở tiệm vẫn đi tiếp truyện. Lương ca thường chỉ được nhận một lần. |
| [x] v1.60 · Một chỗ trên thảm | Đặt thảm ở nhà hoặc dưới mái hiên. Vá ghé ngủ cạnh bé hoặc cùng Mây đón khách. Ảnh cuối giữ màu vải, vị trí thảm, màu lông và phụ kiện của bé. | Thử cả ba lối vào với hai nơi đặt thảm. Nhà đã đủ hai bạn vẫn xem được kết. Mở Album sau khi đổi phụ kiện hay chuyển nhà vẫn đúng ảnh. |

**Ba lối vào truyện** dựa trên [lựa chọn đã lưu](src/porch.ts). Ở *Mái hiên không khóa*, bóng lăn ra từ dưới thảm. Ở *Bến đợi ở tiệm cá*, Muối mang trả quả bóng ướt trong giỏ. Ở *Ca trực của Mây*, Mây rung chuông hai lần, lần sau có tiếng bóng nảy đáp lại. Sợi len xanh theo người chơi tới khi vá xong tấm thảm.

**Tiến độ.** Nhật ký và hiên cho phép gặp lại Vá, kể cả khi bạn không hất bóng. Câu chuyện lưu riêng theo từng bé và đợi khi bỏ một ngày. Ca thuê giữ mũi khâu trong ngày, trả 40 xu và tính một ca lúc nhận tiền.

**Giữ phong cách hiện tại.** Dùng đúng bé mèo của người chơi, vẽ vật dụng pixel nền trong suốt ngay trong cảnh. Kéo bằng ngón tay hoặc chuột, có phản hồi khi nhấc, tới đích và thả. Hủy thì vật trở về nhẹ nhàng. Dùng transform khi kéo, tránh dựng lại cả phòng mỗi khung hình. Tôn trọng cả hai chế độ giảm chuyển động, có cách chạm và dùng bàn phím. Nút hành động ở chân bảng.

**Kiểm tra bản lưu.** Thử từ bản trước khi mở tiệm, bản có bạn cùng nhà và bản đã xong Chiếc chìa khóa thứ ba. Dùng **Chơi thử nhiều ngày** để đi qua mốc 30 và 120 ngày, các dịp đã lỡ và cả ba kết thúc của Tiếng chuông. Giữ lịch thật của bản chính. Trên điện thoại, nghe lại giọng ở từng độ tuổi và thử hất bóng, bắt lại giữa đường, kéo lá từ miệng bé và lưu ảnh sinh nhật.

### Đo trước v1.53

Chạy bản build cục bộ `0445ed0` (v1.52) ở 390 × 844 với mèo tam thể ngày 10, cửa sổ có 6 vệt mưa, bật chuyển động. Từng trình duyệt chạy 9 phiên bật loa và 9 phiên tắt loa, xen kẽ thứ tự. Mỗi phiên dùng hồ sơ riêng, mở Nhà, đóng lại rồi mở lần hai. Đo từ click vào Nhà tới khung hình có cuộn giấy. Bảng ghi trung vị của 72 lượt mở, đơn vị ms.

| Trình duyệt mô phỏng | Lần đầu bật loa | Lần đầu tắt loa | Mở lại bật loa | Mở lại tắt loa |
| --- | ---: | ---: | ---: | ---: |
| Chromium | 48,1 | 27,6 | 30,9 | 31,2 |
| WebKit | 28 | 20 | 13 | 13 |

Lần đầu bật loa ở v1.52 từng đo 48,5/25 ms trên Chromium/WebKit. Đợt này là 48,1/28 ms. Trong 5/8 lượt theo dõi riêng trên Chromium, việc tạo AudioContext kéo dài 22–24 ms sau khi cuộn giấy đã có trong DOM và trước lần gọi requestAnimationFrame kế tiếp. Đây là giả thuyết cần kiểm tra bằng hai bản chạy cùng điều kiện. Chưa kết luận âm thanh là nguyên nhân duy nhất.

Cảnh **Cuộn giấy trốn chạy** mở sẵn bảng để thử kéo. Hai cảnh **Đo mở Nhà** bắt đầu từ phòng chính. [Bộ đo](src/phoneMeter.ts) ghi lần mở đầu và trung vị các lần mở lại, bỏ mẫu đang chờ khi ẩn trang. [Trang thử](src/PhoneCheck.tsx) dùng bản riêng.

**Bốn mục kiểm tra cho từng mốc** theo [quy trình chung](#kiểm-tra-cho-mỗi-thay-đổi). Các số dưới đây đo lại v1.52 để đối chiếu khi bắt đầu làm. Chênh lệch trên cùng bản build có thể do dao động giữa các lượt.

| Mục | Mốc v1.52 vừa kiểm tra | Khi hoàn thành từng mốc |
| --- | --- | --- |
| Hiệu năng | P95 Chromium/WebKit khi kéo giấy 17,6/18 ms, hất bóng 17,5/18 ms. Có 0/608 khoảng trên 50 ms. Lần trước đo nhiều cảnh khác, cao nhất 17,4/18 ms và 0/1.765 khoảng trên 50 ms. | Thử đúng, hụt, hủy, nắm lại, xoay và tải lại. Đo P95 và số khoảng trên 50 ms với loa, mưa, chuyển động. So cả lần đầu và lần sau, kiểm tra riêng giây đầu sau chạm. |
| Tốc độ tải | Lighthouse 13.9.1, trung vị ba lượt mỗi cấu hình trên trang mở đầu chưa có bản lưu. FCP và LCP điện thoại 754,4 → 751,5 ms, máy tính 203,8 → 201,7 ms. Tải đầu giữ 133.308 byte, Performance 100, TBT 0 ms, CLS 0,001. | Đo lại ba lượt điện thoại và ba lượt máy tính. Kiểm tra riêng tài nguyên tải sau chạm. Chỉ tải tranh và mã truyện mới khi cần. |
| SEO | Giữ 100. Tiêu đề và mô tả tiếng Việt, ngôn ngữ vi. Trang chính cho phép lập chỉ mục, trang thử noindex, robots.txt trả 200 text/plain và không chặn. | Kiểm tra lại trên preview và trên tên miền khi phát hành. |
| Best Practices | Giữ 100, Accessibility 100, sáu lượt không có cảnh báo. Không thấy lỗi console hay mạng trong luồng đã thử. Tắt loa và chuyển động thì mở cuộn giấy không tải MP3 và không có hoạt ảnh đang chạy. | Thử cả âm thanh, chuyển động và chế độ tắt. Kiểm tra console, mạng, vùng bấm và cách ly bản lưu. Chạy kiểm thử luật chơi, build, Chromium và WebKit. |

Chưa đo trên điện thoại thật hay tên miền phát hành vì đợt này chỉ dùng trình duyệt mô phỏng với preview cục bộ. Bước tiếp theo là đối chiếu trên Safari iOS và Chrome Android, nghe tiếng mèo lúc chạm, đổi ứng dụng rồi trở lại, thử kéo và lưu ảnh sinh nhật.

## Khi có thiết bị và tên miền phát hành

- [ ] **Kiểm tra lại thời gian chặn trên điện thoại.** Ghi hiệu năng lúc mở cảnh mưa và chạm gọi mèo trên thiết bị thật. Tìm nguyên nhân nếu thời gian chặn tăng cao như ở lượt mô phỏng đầu tiên.
- [ ] **Kiểm tra lại tên miền khi phát hành.** Đo đủ bốn mục ở trên, kiểm tra phản hồi `/robots.txt` và chính sách lập chỉ mục trên Vercel. Bản cục bộ đã có [robots.txt](public/robots.txt) dạng văn bản.

## Kiểm tra gần nhất · 02/01/2027

### Đập tay và vồ bướm giấy

- **v2.24.2** · [Cách chơi](README.md#đập-tay-và-vồ-bướm-giấy). Nhấn 4 rồi R trong FPP hoặc chọn trò trong Hoạt động. Đáp đúng bên bé giơ chân hoặc ra hiệu khi bướm xuống thấp. Bé nhìn theo bướm, vươn chân và đáp lại bạn. Ba lần đúng tính một việc Chơi. Hai trò lưu lượt dở riêng trên từng bé, chơi lại không cộng trùng. Giảm chuyển động cho phép bắt bướm đứng yên.
- Dùng lại vòng vẽ và vật liệu của căn nhà. Chỉ tạo bướm khi cần. Đồ nội thất cố định giữ nguyên ma trận, tâm ngắm dùng lại kết quả khi đứng yên, mỗi lần dùng vẫn kiểm tra tia mới. Khi máy chậm, giảm chi tiết khối tròn dùng chung trên bé theo mức giảm độ phân giải. Không đổi hình học mặt và chân. Giữ nguyên vị trí bộ đếm khi lời nhắc thay đổi. Hủy lần thả nếu kích thước canvas vừa đổi.

| Kiểm tra | So với v2.24.1 |
| --- | --- |
| Hiệu năng | Chromium Metal/WebKit ngoại tuyến, 1000 × 620, ngày 3 mưa, loa và chuyển động bật. Mẫu cuối 6,5 giây, 391 khoảng mỗi cảnh. P95 góc chung 16,7/18 → 16,8/18 ms. Vồ bướm đủ ba lượt 16,7/18 ms so với 16,8/18 ms của dọn sàn trước đây. Không có khoảng trên 50 ms. Hai thao tác khác nhau nên chưa kết luận máy chạy nhanh hơn. CLS Chromium giữ 0 sau khi cố định bộ đếm, WebKit không có layout-shift. |
| Tốc độ tải | JS gzip đầu 241,59 → 241,64 kB, góc chung 305,92 → 305,98 kB, vào nhà 330,03 → 330,89 kB. Visit theo Vite 22,72 → 24,64 kB JS và 2,23 → 2,33 kB CSS. Three.js giữ 124,04 kB. FCP 100/189 → 52/113 ms, LCP 188/221 → 116/135 ms. Từ sự kiện nhấp trong trang đến hai nhịp vẽ sau khi hiện canvas 338/376 ms, mốc cũ 395/409 ms. Toàn bộ lệnh Playwright gồm chờ nút và kiểm tra canvas mất 856/876 ms. Số liệu từng lượt có dao động. |
| SEO | Cả hai trình duyệt tiếp tục đạt kiểm tra tiêu đề, mô tả, ngôn ngữ, lập chỉ mục và robots.txt tại trang đầu. |
| Best Practices | Node 366 → 368 ca đạt. TypeScript, build, git diff --check đạt. Playwright liệt kê 470 → 476 ca. Kiểm thử chọn lọc trên bản build 44/44 → 50/50 lượt đạt, không lỗi console hay yêu cầu thất bại. Gồm sai bên, bấm sớm, hủy, tạm dừng, đổi trò, xoay màn hình, kéo trúng và hụt, chơi lại sau tải trang, giảm chuyển động và chăm trọn ngày. |

Chưa chạy đủ 476 ca hoặc đo điểm Lighthouse, TBT và nhiệt máy vì lần này dùng tệp build ngoại tuyến, không chạy localhost. Cần thử lại trên điện thoại thật và đo Lighthouse trên tên miền phát hành.

### Chăm trực tiếp trong nhà

- **v2.24.1** · [Phím và thao tác](README.md#chăm-đủ-một-ngày-trong-nhà). C hoặc Thêm đổi thanh dụng cụ. G hoặc nhấn con lăn dẫn tới vật cần dùng. Chăm đủ bảy việc trong FPP, kể cả khám bệnh và dỗ bằng pate. Có thể tự dọn sự cố và dấu chân, trải chăn, đặt gối, đổi vị bữa phụ, tắt đèn và gọi dậy. Bảng Hoạt động giữ các lựa chọn mở rộng như trả viện phí, thuê người trông và trò chơi riêng.
- Chạy trên tệp build ngoại tuyến. Trước khi phát hành cần chạy đủ E2E, thử cảm ứng, khóa chuột, xoay màn hình, nhiệt máy trên thiết bị thật và đo lại Lighthouse trên tên miền công khai.

| Kiểm tra | So với v2.24 |
| --- | --- |
| Hiệu năng | Chromium Metal/WebKit 1000 × 620, ngày 3 mưa, loa và chuyển động bật. Mỗi mẫu 6,5 giây, 391–392 khoảng. P95 góc chung 16,8/18 → 16,7/18 ms. Dọn sàn bằng chuột trái 16,8/18 ms, mốc cũ khi chạy tàu 16,8/18 ms. Không có khoảng trên 50 ms. Đã xác nhận bốn lần dùng liên tiếp khi giữ nguyên hướng ngắm đều được ghi vào bản lưu. |
| Tốc độ tải | JS gzip trang đầu 241,55 → 241,59 kB, góc chung 305,89 → 305,92 kB, vào nhà 325,12 → 330,03 kB. Visit theo Vite 19,59 → 22,72 kB JS và 2,27 → 2,23 kB CSS. Three.js 124,03 → 124,04 kB. Nhấp đến hai nhịp vẽ sau khi hiện canvas 830/825 → 395/409 ms. FCP đầu 60/140 → 100/189 ms, LCP 124/161 → 188/221 ms. Hai lượt mới dao động nhiều, lượt đầu FCP 60/67 ms và LCP 140/232 ms, cần đo lặp trên thiết bị thật. |
| SEO | Hai trình duyệt đạt kiểm tra tiêu đề, mô tả, ngôn ngữ vi, lập chỉ mục và robots.txt. Không thêm tuyến URL. |
| Best Practices | Node 361 → 366 ca đều đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 466 → 470 ca. Chạy 40/40 → 44/44 lượt chọn lọc đạt, gồm chơi đủ ngày, dỗ bé, kéo đúng, hụt, hủy, xoay, tải lại và tắt hiệu ứng. Không có lỗi console hay yêu cầu mạng thất bại trong các ca này. CLS Chromium giữ 0, WebKit thiếu layout-shift. Chưa đo điểm Lighthouse. |

### Chuyến tàu giấy

- **v2.24** · [Cách chơi](README.md#chuyến-tàu-giấy). Mở vé bằng J hoặc Hoạt động. Tìm vé và hộp sữa, gắn huy hiệu, cho tàu chạy rồi vuốt bé. Mỗi tuyến có hoạt ảnh, đoạn kết và dấu nhật ký riêng. Vật phẩm chỉ dựng khi cần, dùng lại huy hiệu làm kỷ vật. Khôi phục từng chặng, bỏ riêng vé không hợp lệ. Đã sửa vùng chạm của giường che huy hiệu và lá cây xuyên tường.
- **Trước khi phát hành** — Chạy đủ bộ E2E, thử màn hình nhỏ, rê chuột và cầm đồ trên thiết bị thật. So P95 và thời gian vào nhà trên iOS và Android, kiểm tra lại Lighthouse trên tên miền phát hành. Lần này dùng tệp build qua Playwright ngoại tuyến, không mở localhost hay cập nhật bản công khai.

| Kiểm tra | So với v2.23 |
| --- | --- |
| Hiệu năng | Chromium Metal/WebKit, 1000 × 620, ngày 3 mưa, bật loa và chuyển động. Mỗi mẫu 6,5 giây, 391 khoảng. P95 góc chung 16,7/18 → 16,8/18 ms. Khi tàu chạy 16,8/18 ms, bằng mốc xoay cầm lược trước đây nhưng khác thao tác. Cả 4 mẫu đều không có khoảng trên 50 ms. |
| Tốc độ tải | JS gzip đầu 241,39 → 241,55 kB, góc chung 305,72 → 305,89 kB, vào nhà 321,12 → 325,12 kB. Visit theo Vite 15,64 → 19,59 kB JS và 2,06 → 2,16 kB CSS. Three.js giữ 124,03 kB. Nhấp tới hai nhịp sau khi hiện canvas 913/873 → 830/825 ms. Một lượt riêng đo FCP 104/64 → 60/140 ms và LCP 184/161 → 124/161 ms. Mẫu đơn có dao động, cần đo lặp lại. |
| SEO | Cả hai trình duyệt đạt kiểm tra tiêu đề, mô tả, ngôn ngữ vi, quyền lập chỉ mục và robots.txt. Giữ URL hiện tại. |
| Best Practices | Node 357 → 361 ca đều đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 462 → 466 ca. Chạy chọn lọc 36/36 → 40/40 đạt, gồm hai tuyến, tải lại, trả chuột, kéo hụt, hủy, xoay màn hình, giảm chuyển động và chơi lại. Không có lỗi console hay yêu cầu thất bại trong các ca này. CLS trang đầu Chromium 0, WebKit không hỗ trợ chỉ báo layout-shift trong phép đo. Chưa có điểm Lighthouse hay số đo máy thật. |

### Điều khiển FPP

- **v2.23** · [Cách thử](README.md#dạo-nhà-bằng-góc-nhìn-thứ-nhất). Nhấp vào cảnh hoặc nhấn F để khóa chuột. Tay giữ vị trí theo camera khi nhìn quanh. Tia từ tâm camera chọn mục tiêu, chuột trái hoặc E tương tác, 1–5 đổi dụng cụ, Q cất, Tab mở Hoạt động, Esc thả chuột. Giữ thao tác kéo riêng cho cảm ứng. Khi trình duyệt từ chối khóa, dùng tâm ngắm và quãng rê trong cửa sổ.

| Kiểm tra | So với v2.22 |
| --- | --- |
| Hiệu năng | Bản dựng ngoại tuyến, ngày 3 mưa, loa và chuyển động bật, 6,5 giây mỗi mẫu. Lần này dùng màn hình máy tính 1000 × 620 thay cho điện thoại mô phỏng 320 × 568 để đo chuột. P95 góc chung và chải lông 16,7/18 ms trên Chromium Metal/WebKit, bằng số đo trước ở kích thước khác. Xoay khi cầm lược 16,8/18 ms, chưa có mốc FPP. Cả 6 mẫu có 390–391 khoảng mỗi mẫu, không có khoảng trên 50 ms. CLS ghi nhận 0. Chromium khóa chuột thật, WebKit dùng chế độ giới hạn trong cửa sổ. |
| Tốc độ tải | JS gzip trang đầu giữ 241,39 kB, góc chung 305,74 → 305,72 kB, sau khi vào nhà 319,71 → 321,12 kB. Three.js giữ 124,03 kB. Visit theo Vite 14,17 → 15,64 kB JS và 1,82 → 2,06 kB CSS. Từ nhấp tới hai nhịp vẽ sau khi hiện canvas 910/877 → 913/873 ms. FCP đầu trang 56/97 → 104/64 ms, LCP 112/112 → 184/161 ms. Mỗi trình duyệt đo một lượt, khác kích thước màn hình nên chưa thể kết luận xu hướng. |
| SEO | Giữ tiêu đề, mô tả, ngôn ngữ vi, robots.txt và quyền lập chỉ mục trang chính. Không thêm URL mới. |
| Best Practices | Node giữ 357/357. TypeScript, build, git diff --check đạt. Playwright liệt kê 458 → 462 ca. Chạy chọn lọc 32/32 → 36/36 đạt trên hai trình duyệt, gồm kiểm tra ảnh vùng lược trước và sau khi xoay, nhấp hụt, thao tác theo tâm, mất tiêu điểm, đóng mở menu, thả chuột, xoay màn hình và tải lại. Không ghi nhận lỗi console hay yêu cầu tải thất bại trong các ca đạt. |

Thử ngoại tuyến theo yêu cầu. Cần đo Lighthouse Performance, TBT, SEO và Best Practices trên bản phát hành, kiểm tra khóa chuột với chuột thật, bàn di và trình duyệt nhúng, thử cảm ứng trên điện thoại thật.

### Trạng thái và thao tác trong nhà

- **v2.22** · [Cách thử](README.md#dạo-nhà-bằng-góc-nhìn-thứ-nhất). Gộp quãng rê và vuốt trước mỗi khung hình. Dùng cùng tọa độ cho găng, vật đang cầm và điểm chạm. Khi nhả bóng nhanh, lấy vị trí lúc thả. Chạm đồ vật để khám phá, kéo để xoay. Giữ chuột phải để đi, nhấn M để đổi chế độ.
- Dùng chung bảng chỉ số, lời nhắn và ca làm với góc chung. Bảng Hoạt động tạm dừng cảnh và đồng hồ cảnh báo khay cát. Nhớ vị trí và góc nhìn khi trò chơi hoặc thử thách của Mực cần dùng bàn riêng. Tải lại vẫn vào góc chung theo thiết kế cũ.

| Kiểm tra | So với v2.21 |
| --- | --- |
| Hiệu năng | Bản dựng ngoại tuyến 320 × 568, ngày 3 mưa, loa và chuyển động bật. Góc chung, đi xuyên nhà và chải lông đều giữ P95 16,7 ms trên Chromium Metal và 18 ms trên WebKit. Mỗi mẫu 6,5 giây có 390–394 khoảng, vẫn không có khoảng trên 50 ms. CLS trang đầu và góc chung vẫn 0 trong phép đo Chromium. |
| Tốc độ tải | JS gzip trang đầu 241,36 → 241,39 kB, góc chung 305,56 → 305,74 kB, sau khi vào nhà 317,85 → 319,71 kB. Three.js giữ 124,03 kB. Visit theo Vite 12,46 → 14,17 kB JS và 1,39 → 1,82 kB CSS. Từ thao tác vào nhà đến hai nhịp vẽ sau khi hiện canvas, Chromium/WebKit 882/849 → 910/877 ms. FCP đầu trang 56/97 ms, LCP 112/112 ms trong một lượt, chưa đủ so xu hướng với trung vị ba lượt 88/46 và 172/129 ms. |
| SEO | Vẫn có tiêu đề, mô tả, ngôn ngữ vi, robots.txt và trang chủ cho phép lập chỉ mục. Không thêm đường dẫn cho POV. |
| Best Practices | Node 356/356 → 357/357, TypeScript, build và git diff --check đạt. Playwright liệt kê 450 → 458 ca. Chạy ngoại tuyến các ca chọn lọc trên Chromium và WebKit, 24/24 → 32/32 đạt. Thử cả khi tắt loa và chuyển động, kéo hụt, hủy, xoay máy, tải lại, mở tủ, kiểm tra con trỏ, chỉ số, gãi tai và trở về từ dấu chân Mực. Không ghi nhận lỗi console hay tải thất bại trong các ca đạt. |

Chưa đo Lighthouse Performance, TBT, SEO và Best Practices vì chỉ thử bản dựng ngoại tuyến. Đo lại ba lượt Mobile và Desktop trên bản phát hành, kiểm tra chuột, bàn di, Safari iOS và Chrome Android trên máy thật.

### Rê chuột và găng chân mèo

- **v2.21** · [Cách thử](README.md#dạo-nhà-bằng-góc-nhìn-thứ-nhất). Quay ngang dọc theo quãng rê chuột ở giữa khung cảnh. Bỏ tự xoay sát mép. Giữ chuột phải để bước theo hướng nhìn, thả để dừng. M chuyển sang nhấn kéo. Khi cầm dụng cụ, rê chuột tự do để chọn chỗ chăm. Giữ chuột phải vẫn vừa đi vừa nhìn được.
- Găng kem có đệm hồng, ngón cái và đầu găng co quanh cán. Thu gọn tay áo và thay đổi tư thế theo kích thước khung nhìn. Đưa thông báo lên cao khi cầm đồ để nhìn thấy bình và dòng nước. Tái sử dụng kích thước canvas giữa hai lần đổi cỡ, bỏ cập nhật bóng nằm yên và nội dung tô, khay khi không thay đổi.

| Kiểm tra | So với v2.20 |
| --- | --- |
| Hiệu năng | Bản dựng ngoại tuyến 320 × 568, ngày 3 có mưa, bật loa và chuyển động, 6,5 giây mỗi cảnh. Theo thứ tự Chromium Metal và WebKit, P95 góc chung, đi xuyên nhà, chuyền bóng và chải lông từ 16,8/18 thành 16,7/18 ms. Đổ hạt và rót nước từ 16,7/18 thành 16,8/18 ms. Giữ chuột phải đi và rê chuột đạt 16,7/19 ms, chưa có mốc so sánh. Cả năm mẫu mỗi trình duyệt đều không có khoảng trên 50 ms, mỗi mẫu có 390–398 khoảng. CLS trang đầu và góc chung giữ ở 0. |
| Tốc độ tải | JS gzip trang đầu giữ 241,36 kB, khi mở nhận nuôi 244,94 kB. Three.js giữ 124,03 kB. Góc chung 305,57 → 305,56 kB, trong nhà 317,73 → 317,85 kB. Gói Visit theo Vite 12,34 → 12,46 kB JS, 1,31 → 1,39 kB CSS. Từ chạm tới hai nhịp vẽ sau khi canvas hiện 884/874 → 882/849 ms. Trung vị ba lượt mở trang đầu FCP 76/88 → 88/46 ms và LCP 188/220 → 172/129 ms. FCP Chromium tăng trong mẫu dao động 56–192 ms. |
| SEO | Giữ tiêu đề, mô tả, ngôn ngữ vi, robots.txt và khả năng lập chỉ mục trang chính. Bàn thử riêng giữ noindex. |
| Best Practices | Node giữ 356/356 đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 448 → 450 ca. Chạy 12 tình huống trên mỗi trình duyệt, 24/24 đạt so với 22/22. Bổ sung giữ chuột phải, dừng hẳn sau khi thả, rê dọc và ngang ở giữa màn hình, đổi chế độ bằng M. Không ghi nhận lỗi console hay yêu cầu tải thất bại trong các lượt đạt. |

Kiểm thử ngoại tuyến, chưa đo Lighthouse Performance, TBT, SEO và Best Practices trên tên miền phát hành. Cần đo lại khi phát hành và thử máy thật với chuột, bàn di, Safari iOS và Chrome Android.

### Chạm sàn và cầm đồ

- **v2.20** · [Cách thử](README.md#dạo-nhà-bằng-góc-nhìn-thứ-nhất). Giữ tầm mắt ở 1,25 m khi đi ngang qua bé. Chạm sàn đi thẳng, dừng trước vật cản. Cần có vùng nghỉ ở giữa, vận tốc tăng dần. Chuột quay khi rê sát mép và dừng khi trở về giữa. Có thể đi khi đang cầm dụng cụ, tự chọn góc trong tầm với hoặc bấm **Lại gần**.
- Bỏ chấm giữa màn hình và vòng đích. Tay có cổ tay, ngón co theo cán và tay áo. Tô đầy dần, chọn được thứ tự xúc cát, vuốt lược qua lông, vuốt hướng nào bé đỡ bóng bên ấy. Quả bóng chuyển từ tay vào phòng 3D rồi về tay. Nút hành động vẫn hỗ trợ chạm và bàn phím. Xoay máy hoặc hủy trước khi hoàn tất sẽ giữ nguyên bản lưu.
- Đã xem màn hình dọc 320 × 568 và 390 × 844, ngang 568 × 320 và 920 × 550. Đã chỉnh tay đỡ túi để thấy dòng hạt rơi, nhấc cát theo xẻng và chừa chỗ cho cần điều khiển ở màn ngang nhỏ.

| Kiểm tra | So với v2.19 |
| --- | --- |
| Hiệu năng | Đo bản dựng ngoại tuyến ở 320 × 568, ngày 3 có mưa, bật loa và chuyển động, 6,5 giây mỗi cảnh. Theo thứ tự Chromium Metal và WebKit, P95 góc chung, đi xuyên nhà, chuyền bóng và chải lông từ 16,8/19 xuống 16,8/18 ms. Đổ hạt và rót nước đạt 16,7/18 ms. Số khoảng trên 50 ms ở lượt cuối là 0/391 và 0/390 ở góc chung, 0/391 và 0/392 khi đi, 0/391 và 0/398 khi chơi và chải, 0/391 ở cả hai khi rót. Lượt trước khi thêm đi lại lúc cầm đồ ghi nhận 1/391 trên WebKit khi chơi và chải. CLS trang đầu và góc chung bằng 0. |
| Tốc độ tải | JS gzip trang đầu 241,31 → 241,36 kB, sau khi chạm Lại gần 244,94 kB. Three.js giữ 124,03 kB. Góc chung 305,50 → 305,57 kB, sau khi vào nhà 316,12 → 317,73 kB. Riêng gói Visit theo Vite 10,62 → 12,34 kB JS và 1,43 → 1,31 kB CSS. Từ chạm tới hai nhịp vẽ sau khi canvas hiện 900/871 → 884/874 ms. Trung vị ba lượt mở trang đầu FCP 176/138 → 76/88 ms, LCP 176/158 → 188/220 ms. LCP tăng trong mẫu này, cần đo lại trên thiết bị thật. |
| SEO | Trang chính giữ tiêu đề, mô tả, ngôn ngữ vi, robots.txt và cho phép lập chỉ mục. Bàn thử riêng vẫn có noindex. |
| Best Practices | Node 354 → 356 ca đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 446 → 448 ca. Chạy ngoại tuyến 11 tình huống trên mỗi trình duyệt, tổng 22/22 đạt so với 20/20, gồm chạm sàn, cầm đồ đi xa rồi quay lại, hủy rót, vuốt lược, xúc đúng cục, đổi hướng, giảm chuyển động, xoay máy, tải lại và mất WebGL. Không ghi nhận lỗi console hay yêu cầu tải thất bại trong các lượt đạt. |

Chưa đo điểm Lighthouse Performance, TBT, SEO hay Best Practices vì kiểm tra ngoại tuyến, không chạy localhost. Cần đo lại trên tên miền phát hành và kiểm tra độ mượt, tầm với, cảm ứng, nhiệt máy trên Safari iOS và Chrome Android thật.

### Chăm bé bằng đôi tay

- **v2.19** · [Cách thử](README.md#chăm-bé-bằng-đôi-tay). Trong nhà, rê chuột để nhìn quanh, nhấn M để chuyển sang nắm kéo. Điện thoại vẫn dùng cần và vuốt. Khi cầm dụng cụ, camera giữ yên. Có thể kéo, chạm vòng hoặc dùng nút hành động. Tay, dụng cụ và hạt rơi dùng chung bộ dựng hình của căn nhà. Vòng tương tác chiếu từ vị trí vật thật trong phòng.
- Đổ hạt, rót nước, chải lông, xúc cát và chuyền len trực tiếp. Dùng chung luật chăm sóc và bản lưu. Chỉ tính khi kết thúc động tác. Xúc dở có thể tiếp tục, lượt bóng đang chơi kết thúc khi cất bóng. Khám và các trò khác vẫn dùng bảng riêng.

| Kiểm tra | So với v2.18 |
| --- | --- |
| Hiệu năng | Đo ngoại tuyến ở 320 × 568, ngày 3 có mưa, bật loa và chuyển động, mỗi lượt 6,5 giây. Trên Chromium Metal và WebKit, P95 góc chung và đi xuyên nhà lần lượt từ 16,7/18 lên 16,8/19 ms. Số khoảng trên 50 ms ở góc chung là 0/391 và 0/391, trong nhà 0/391 và 0/392. Chuyền bóng và chải lông đạt 16,8/19 ms, 0/391 và 0/398 khoảng trên 50 ms. CLS Chromium trang đầu giữ 0, góc chung từ 0 lên 0,00061. |
| Tốc độ tải | JS gzip trang đầu 241,29 → 241,31 kB, Three.js giữ 124,03 kB. Góc chung 305,52 → 305,50 kB. Vào nhà mới tải thêm 10,62 kB JS và 1,43 kB CSS, tổng JS 312,57 → 316,12 kB. Thời gian chạm tới hai nhịp vẽ sau khi canvas hiện từ 881/880 thành 900/871 ms. Trung vị FCP ba lượt mở trang đầu là 176/138 ms và LCP 176/158 ms, mốc cũ một lượt là 84/79 và 144/212 ms. LCP dao động 120–536 và 135–387 ms. Cần đo lại cùng điều kiện trên máy thật. |
| SEO | Giữ tiêu đề, mô tả, tiếng Việt, robots.txt và khả năng lập chỉ mục trang chính. Bàn thử riêng vẫn có noindex. |
| Best Practices | 351 → 354 kiểm thử Node đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 442 → 446 ca. Đã chạy ngoại tuyến 10 tình huống trên mỗi trình duyệt Chromium và WebKit, so với 18 ở lượt trước với phạm vi khác. Cả 20 lượt đều đạt, gồm rê chuột, kéo đúng và hụt, hủy, xoay, tải lại, giảm chuyển động, dùng phím, kiểm tra tải chậm và mất WebGL. Không ghi nhận lỗi console hoặc yêu cầu tải thất bại trong các lượt đạt. |

Chưa đo Lighthouse Performance, TBT, SEO hay Best Practices vì dùng bản dựng ngoại tuyến. Cần đo trên tên miền phát hành và thử cảm ứng, độ mượt, nhiệt máy trên Safari iOS và Chrome Android thật.

### Dạo nhà bằng góc nhìn thứ nhất

- **v2.18** · [Cách thử](README.md#dạo-nhà-bằng-góc-nhìn-thứ-nhất). Từ sảnh, tự đi qua cửa hoặc chọn phòng để đến thảm của bé, bếp và phòng ngủ. Camera hạ thấp khi đến gần bé. Vuốt má, gọi bé dậy, chạm tô, len, giường và khay cát. Dùng cùng mèo, chỉ số và tiến độ với góc chung. Bản này giữ bé trên thảm phòng khách. Những hoạt động ở **Các phòng** vẫn có lối vào riêng.
- Chỉ tải cảnh khi chọn **Vào nhà**. Gộp đồ nội thất theo hình học, giới hạn độ phân giải và kiểm tra vùng chạm theo tia nhìn. Tạm dừng khi mở bảng hoặc ẩn trang. Khi giảm chuyển động, chuyển phòng ngay và chỉ vẽ khi cần. Đã xem màn hình dọc 320 × 568, 390 × 844 và ngang 568 × 320, 844 × 390, 1000 × 630. Đã sửa chồng nút trên màn ngang nhỏ và thêm kiểm thử vị trí.

| Kiểm tra | So với v2.17 |
| --- | --- |
| Hiệu năng | Ngoại tuyến, 320 × 568, bản lưu ngày mưa thứ 3, bật loa và chuyển động. Mỗi lượt 6,5 giây. Góc chung giữ P95 16,7 ms trên Chromium Metal và 18 ms trên WebKit, số khoảng trên 50 ms từ 0/391 và 0/390 thành 0/391 và 0/393. Đi từ sảnh đến bếp rồi sang phòng ngủ đạt P95 16,7 và 18 ms, 0/391 và 0/395 khoảng trên 50 ms. CLS Chromium giữ 0. Thử đường đi và va chạm ở 30, 60, 120 Hz. |
| Tốc độ tải | JS gzip phố mưa 241,20 → 241,29 kB, Three.js 124,01 → 124,03 kB. Lại gần vẫn thêm 3,57 kB. Bản lưu vào góc chung 305,21 → 305,52 kB. Vào nhà tăng lên 312,57 kB, thêm 1 kB CSS. Từ thao tác chạm tự động tới hai nhịp vẽ sau khi canvas hiện mất 881/880 ms. Trên Chromium/WebKit, FCP phố mưa 112/95 → 84/79 ms, LCP 112/112 → 144/212 ms. Đây là một lượt ngoại tuyến, cần đo lại LCP nhiều lần trên thiết bị thật. |
| SEO | Kiểm tra tiêu đề, mô tả, lang vi, robots.txt và khả năng lập chỉ mục ở trang chính. Giữ liên kết cũ cùng bản lưu. Bàn thử vẫn có noindex. |
| Best Practices | 348 → 351 kiểm thử Node đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 438 → 442 ca. Chạy 18 tình huống chọn lọc trên mỗi trình duyệt so với 14 trước đây. Kiểm tra đi, kéo, hủy khi xoay, phím, bữa ăn, khay cát, ngủ, giảm chuyển động, loa, tải lại và mất WebGL. Một ca khều khay trượt thời điểm trên Chromium, đã tạm dừng đồng hồ mô phỏng lúc kiểm tra, chạy lại đạt trên cả hai trình duyệt. Không ghi nhận lỗi console hay tải tài nguyên trong các lượt đạt. |

Chưa đo Lighthouse Performance, TBT, SEO, Best Practices và nhiệt máy vì chạy trực tiếp bản dựng ngoại tuyến, chưa có thiết bị thật. Trước phát hành, chạy Lighthouse trên tên miền triển khai và đối chiếu thao tác hai ngón, xoay màn hình, thời gian vào nhà và P95 trên Safari iOS, Chrome Android.

### Khi bé rảnh

- **v2.17** · [Cách thử](README.md#khi-bé-rảnh). Sau lần chào và đi dạo, bé chọn thứ tự tìm đồ chơi, dụi má và nằm sưởi nắng theo tính cách, độ thân và thời tiết. Bé vẫn ưu tiên bữa ăn, khay cát và nghỉ khi mệt. Chạm bé khi sưởi nắng để gãi cằm, chạm lúc làm nũng để xoa má. Chỉ thao tác của người chơi mới được ghi vào bản lưu.
- Dùng lại vị trí bóng, lựa chọn đồ chơi gần đây và bên má đã vuốt. Bóng len tính va chạm với tô hoặc khay theo vùng bấm lưu lúc đo bố cục. Đã xem cảnh sưởi nắng ở 390 × 844, 844 × 390, 1200 × 740 và kiểm tra lại khoảng trống cạnh tô ở 390 × 844 sau khi chỉnh.

| Kiểm tra | So với v2.16 |
| --- | --- |
| Hiệu năng | Đo phòng ngày 3 ngoại tuyến ở 320 × 568, mưa, loa và chuyển động bật trong 6,5 giây. P95 Chromium Metal từ 16,8 xuống 16,7 ms, WebKit giữ 18 ms. Khoảng trên 50 ms lần lượt là 0/391 và 0/390, trước đó đều 0/391. CLS Chromium giữ 0. Kiểm thử riêng nhịp dụi má, phơi nắng và va chạm ở 30, 60, 120 Hz. |
| Tốc độ tải | JS gzip phố mưa từ 241,18 lên 241,20 kB, Three.js giữ 124,01 kB, chọn Lại gần thêm 3,57 kB. Vào phòng từ bản lưu từ 304,31 lên 305,21 kB. Một lượt mở phố mưa trên Chromium/WebKit, FCP từ 60/50 lên 112/95 ms và LCP từ 136/156 xuống 112/112 ms. Cần lặp lại qua mạng di động để đánh giá thời gian tải. |
| SEO | Giữ tiêu đề, mô tả, lang vi, robots.txt, trang chính có thể lập chỉ mục. Liên kết cũ mở cùng bản lưu, bàn thử giữ noindex. |
| Best Practices | Node từ 344 lên 348 ca đạt, TypeScript, build và git diff --check đạt. Playwright liệt kê 432 → 438 ca. Đã chạy ngoại tuyến 14 tình huống trên mỗi trình duyệt, gồm ba hành vi mới, dùng phím, kéo đúng, hủy, thả hụt, xoay, giảm chuyển động, tải lại, mất WebGL và âm thanh. Tất cả đều đạt. Bản trước chạy 15 tình huống với phạm vi khác. |

Chưa thử trên điện thoại thật hoặc đo Lighthouse vì chỉ dùng bản build ngoại tuyến, không chạy localhost. Trước khi phát hành cần đo lại nhiệt máy, P95, tải lạnh, TBT, CLS, SEO và Best Practices trên Safari iOS, Chrome Android và tên miền phát hành.

### Tiếng gọi dưới mưa

- **v2.16** · Chạm **Meo...** hoặc nhấn Enter để thấy bé vểnh tai, chớp mắt chậm rồi đưa chân. Vùng bấm đứng yên khi bong bóng trôi. Khi giảm chuyển động, bé đáp bằng tư thế tĩnh và lời kể. Chọn **Lại gần** bất cứ lúc nào. Các lần gọi chỉ thuộc cảnh này, không ghi thêm vào bản lưu.
- Phố mưa và màn chọn bé dùng bộ dựng hình chung. Phần điều khiển phòng và bóng len tải khi vào nhà hoặc mở Cài đặt. Khi mất gói Home, chọn **Thử lại** để đọc lại đúng bé và ngày chơi.

| Kiểm tra | So với v2.15 |
| --- | --- |
| Hiệu năng | Đo ngoại tuyến trong phòng ngày 3 ở 320 × 568, có mưa, loa và chuyển động, 6,5 giây mỗi trình duyệt. P95 Chromium Metal giữ 16,8 ms, WebKit từ 19 xuống 18 ms. Cả hai giữ 0/391 khoảng trên 50 ms. Chromium ghi nhận CLS 0 khi mở phố mưa. |
| Tốc độ tải | JS gzip phố mưa từ 266,00 xuống 241,18 kB, giảm 9,3%. Three.js giữ 124,01 kB. Chọn Lại gần thêm 3,58 kB như trước. Mở trực tiếp bản lưu trong nhà từ 304,77 xuống 304,31 kB. Lượt cuối ngoại tuyến trên Chromium/WebKit, FCP phố mưa từ 52/101 thành 60/50 ms, LCP từ 108/121 lên 136/156 ms. Dung lượng giảm nhưng chưa xác nhận thời gian vào game nhanh hơn. |
| SEO | Giữ tiêu đề, mô tả, ngôn ngữ vi và robots.txt. Đã thử trang chính, liên kết cũ và bàn kiểm tra. Bàn kiểm tra vẫn có noindex. |
| Best Practices | Node từ 343 lên 344 ca đạt, gồm kiểm tra mắt và chân ở 30, 60 và 120 Hz. TypeScript, build và git diff --check đạt. Playwright liệt kê 428 → 432 ca. Chạy ngoại tuyến 15 tình huống mỗi trình duyệt gồm nhận bé, lưu và tải lại, mất gói, WebGL, kéo bóng, hủy và giảm chuyển động. Sau chỉnh vùng chạm và tải trước, chạy lại 7 tình huống mỗi trình duyệt gồm cả âm thanh khi quay lại trang. Các lượt này đều đạt. |

Không chạy localhost. Chưa đo trên điện thoại thật hay tên miền phát hành. Thử mở lạnh qua mạng di động, đo lại LCP nhiều lượt, theo dõi nhiệt máy và chạy Lighthouse để đối chiếu TBT, CLS, SEO, Best Practices trước khi phát hành.

### Game 3D

- **v2.15** · Mở `/` để chơi 3D. Liên kết `/?3d=1` được chuẩn hóa về cùng địa chỉ, giữ tham số khác và phần sau dấu #. Dùng bản lưu hiện có. Không tự nhập dữ liệu trong thẻ thử cũ. Chơi thử nhiều ngày và `/?kiemtra=1` vẫn tách khỏi bản lưu chính.
- Phố mưa, phòng và phông thẻ kỷ niệm dùng chung bộ dựng hình. Bé ngoài mưa chưa đeo vòng. Khi về nhà, mô hình thể hiện đúng màu lông và bộ đồ đã chọn. Bỏ nút đổi chế độ và bộ vẽ mèo pixel. Giữ chữ, biểu tượng và một số tranh minh họa pixel. Nếu tải gói lỗi, thiếu WebGL 2 hoặc mất ngữ cảnh, game hiện hướng dẫn và cho tải lại.
- Bé chuyền bóng sau khi hạ chân. Khi người chơi thả lên khu vực điều khiển hoặc hủy, bóng về chỗ vừa nhấc. Bóng lăn tự do vẫn dừng ở nơi hết đà.

| Kiểm tra | So với v2.14 |
| --- | --- |
| Hiệu năng | Đo ngoại tuyến ở phòng ngày 3, 320 × 568, có mưa, loa và chuyển động. Mỗi trình duyệt đo 6,5 giây. P95 của Chromium Metal/WebKit từ 16,7/18 ms lên 16,8/19 ms ở bản cuối. Cả hai đều có 0/391 khoảng trên 50 ms. Một lượt trước khi sửa chuyền bóng là 16,7/18 ms. Chromium ghi nhận CLS 0 lúc mở. Chưa đo nhiệt máy hoặc TBT theo Lighthouse. |
| Tốc độ tải | Tổng JS gzip khi mở phố mưa 104,16 → 266,00 kB, gồm 124,01 kB Three.js trước đây chỉ tải khi chọn 3D. Sau khi chọn Lại gần thêm 3,58 kB. Mở thẳng bản lưu trong phòng tải tổng 304,77 kB, riêng Home + match 45,19 → 38,27 kB. Một lượt ngoại tuyến Chromium/WebKit, FCP 52/101 ms và LCP 108/121 ms ở phố mưa. Số đo này không phản ánh độ trễ mạng di động. |
| SEO | Tiêu đề và mô tả nêu rõ 3D. Giữ lang vi và robots.txt cho phép thu thập. Trang chính và liên kết cũ mở cùng game có thể lập chỉ mục. Bàn kiểm tra vẫn noindex. |
| Best Practices | Node 341 → 343 ca đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 426 → 428 ca. Tổng hợp các lượt ngoại tuyến qua cả quá trình sửa, 43 tình huống chọn lọc trên mỗi trình duyệt đều đã đạt sau khi thử lại, gồm nhận bé, lưu, tải lại, kéo trúng, hụt, hủy, xoay, phím, giảm chuyển động, mất gói và mất WebGL. Lần cuối chạy lại riêng 5 tình huống liên quan đến bóng và phòng trên mỗi trình duyệt. Vòng trước chạy 34 ca với phạm vi khác. |

Chưa dùng máy thật, máy chủ hay tên miền công khai theo yêu cầu kiểm tra ngoại tuyến. Trước khi phát hành, đo tải lạnh qua mạng di động, kiểm tra trên Safari iOS và Chrome Android rồi chạy Lighthouse cho Performance, TBT, CLS, SEO và Best Practices.

### Bé đỡ bóng

- **v2.14** · Bóng len trong cảnh khám phá lăn sang phải, trái rồi phải. Kéo qua 38% đường chuyền rồi thả trên thảm, bóng tiếp tục từ chỗ thả. Bước cuối bé đẩy bóng về. Chạm, Enter, Space và mũi tên đúng hướng đều chơi được. Hỗ trợ giảm chuyển động, hủy và xoay máy. Dùng transform và vị trí đo lúc nhấc bóng, không cập nhật React theo từng lần rê.
- Lần đầu chơi đủ ba lượt bằng bóng cùng màu lông, lưu riêng ngày chụp và một mẩu Nhật ký. Ảnh Chuyền bóng dùng màu của bé trong Khoảnh khắc, trên tường và trong Album kể cả khi đã chọn lại bóng tím. Giữ ngày mở ảnh gốc và số lượng ảnh. Không thay đổi tiền, luật ăn uống hay điều kiện hoàn thành ngày.

| Kiểm tra | So với v2.13 |
| --- | --- |
| Hiệu năng | Bản dựng ngoại tuyến, 320 × 568, ngày 3 có mưa, bật chuyển động và âm thanh. Mỗi lượt 6,5 giây. P95 Chromium Metal/WebKit khi ở phòng pixel và 3D đều từ 16,8/18 xuống 16,7/18 ms. Kéo bóng ba lượt đạt 16,8/18 ms ở cả hai bản. Vòng trước kéo con thoi là 16,7/18 ms, thao tác khác nhau. Không có khoảng trên 50 ms trong tám lượt. Đo trước khi chỉnh dòng hướng dẫn cuối. |
| Tốc độ tải | JS gzip tải đầu 104,11 → 104,16 kB. Home + match 45,05 → 45,19 kB. woolArt giữ 0,62 kB. Preview 37,59 → 37,60 kB và Three.js giữ 124,01 kB. Mã lăn bóng nằm trong Life tải sau, 15,18 kB. Từ click bóng tới khung đầu có bóng trong bảng, một lượt Chromium Metal/WebKit ở pixel 30/43 ms, 3D 58/83 ms. Chưa có mốc cùng cảnh của v2.13. |
| SEO | Như lần trước, HTML chính tiếng Việt có tiêu đề, mô tả, cho lập chỉ mục, robots.txt cho phép thu thập. Hai trang thử có noindex. Không tải sẵn mã 3D hoặc Life ở trang chính. |
| Best Practices | Node 340 → 341 ca đạt, TypeScript, build và git diff --check đạt. Playwright liệt kê 422 → 426 ca. 34/34 ca chọn lọc ngoại tuyến đạt trên Chromium và WebKit, gồm kéo trúng, hụt, hủy, xoay, tải lại, dùng phím, giảm chuyển động, tắt tiếng, kiểm tra màu sợi len trên ảnh và dữ liệu 3D riêng. Không ghi nhận lỗi console hay yêu cầu thất bại ngoài thao tác hủy. Lượt trước chọn 86 ca với phạm vi khác. |

Chưa chạy đủ 426 ca hay Lighthouse vì lượt này dùng bản dựng ngoại tuyến, không mở localhost. Trước phát hành, chạy toàn bộ, đo FCP, LCP, CLS, TBT, SEO và Best Practices trên tên miền thật. Đo lại kéo bóng, số khoảng trên 50 ms, P95, nhiệt và bộ nhớ trên Safari iOS và Chrome Android thật.

### Bóng len đôi

- **v2.13** · Sau khi chải lông, kéo con thoi lên bóng ba lần hoặc dùng nút ở chân bảng. Sợi len chùng theo tay, bóng xoay và lớn dần. Lưu từng vòng qua ngày, ghi một kỷ niệm khi hoàn thành. Bóng trên thảm và trong cảnh khám phá có chín phối màu theo lông bé, đổi lại bóng tím được. Dùng chung luật ở hai bản, giữ nguyên xu, dấu thưởng và điều kiện qua ngày.
- Khi cầm khăn, con thoi hoặc vật dùng chung `useCarry`, Esc, đổi ứng dụng, mất quyền giữ con trỏ và đổi kích thước đều hủy lượt đang kéo. Chỉ lắng nghe các sự kiện này trong lúc cầm.
- **Độ mượt 3D** tách nhịp vẽ mèo ở mức thường và mức nhẹ. Bỏ qua thời gian mở bảng, ẩn trang hay dừng chuyển động. Đo khoảng giữa các khung đã gửi vẽ theo đồng hồ trình duyệt, chưa đo thời gian GPU hoàn tất. Đổi màu len dùng lại lưới và vị trí 15 vòng sợi.

| Kiểm tra | So với v2.12 |
| --- | --- |
| Hiệu năng | Bản dựng ngoại tuyến ở 320 × 568, ngày 3 có mưa, bật loa và chuyển động, 6,5 giây mỗi cảnh. P95 Chromium Metal/WebKit trong phòng pixel và 3D vẫn là 16,8/18 ms như v2.12. Kéo con thoi ba lần trong cùng khoảng đo, P95 cả hai bản 16,7/18 ms. Không có khoảng trên 50 ms trong cả tám lượt. |
| Tốc độ tải | JS gzip ban đầu 104,06 → 104,11 kB. Home + match 44,98 → 45,05 kB, thêm woolArt dùng chung 0,62 kB khi vào phòng. Preview 37,28 → 37,59 kB, Three.js giữ 124,01 kB. CareTools 5,32 kB. WoolGame chỉ tải khi mở, JS 1,85 kB và CSS 0,59 kB. Giữ cảnh chải lông bằng useTransition khi tải. Từ sự kiện click đến requestAnimationFrame đầu sau khi con thoi vào DOM, Chromium Metal/WebKit pixel 301/313 → 32/12 ms và 3D 308/307 → 32/13 ms. Mỗi cấu hình một lượt trước và sau tối ưu trong v2.13, sau khi bảng chải lông ổn định. Chưa tính mạng thật. |
| SEO | Như trước, HTML tiếng Việt có tiêu đề, mô tả, cho lập chỉ mục và robots.txt. Hai trang thử có noindex. HTML chính không tải sẵn Three.js, Preview, CareTools hay WoolGame. |
| Best Practices | Node 337 → 340 ca đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 414 → 422 ca. Qua các lượt kiểm tra bản dựng ngoại tuyến, 86/86 ca chọn từ wool, yarn, model, floor, care và guide đạt trên Chromium và WebKit sau khi chạy lại, phạm vi đợt trước 40 ca. Đã kiểm tra kéo đúng, hụt, hủy, xoay, tải lại, phím, giảm chuyển động, tắt loa và tách dữ liệu 3D. Ca cố ý chặn gói Preview chạy riêng để kiểm tra đường về pixel. |

So vệt xẻng theo từng kênh màu nếu PNG khác byte. Chromium Metal có lần lệch tối đa 1/255 trên nền khay. Cho phép đúng mức làm tròn đó, chạy lại ba lượt mỗi trình duyệt đều đạt.

Chưa chạy toàn bộ 422 ca, Lighthouse hay đo trên máy thật vì đợt này dùng bản dựng ngoại tuyến, không mở localhost. Trước phát hành, chạy cả bộ, đo lại P95, khoảng trên 50 ms, nhiệt và bộ nhớ GPU trên Safari iOS và Chrome Android. Đo FCP, LCP, TBT, CLS, SEO và Best Practices trên tên miền phát hành theo bốn mục kiểm tra.

### Dấu chân về thảm

- **v2.12** · Sau khi lau khô sàn, có thể [lau ba dấu chân](README.md#khi-bé-đi-ngoài-khay) theo thứ tự bất kỳ. Khăn bám tay, nghiêng khi đến gần dấu và trở về khi hụt. Có thể chạm dấu, chạm khăn hoặc dùng bàn phím. Bé nhìn theo dấu vừa lau. Hai góc phòng có hai mẩu Nhật ký, chỉ ghi một lần mỗi lượt hoàn thành.
- Lưu từng dấu đến hết ngày. Khay đầy và sự cố còn ướt vẫn được nhắc trước. Khi khay sạch, thanh Sạch mở lại phần lau dấu. Dọn cát cũng có lối vào. Không đổi xu, số dấu thưởng, bệnh, trạng thái dỗi hay điều kiện hoàn thành ngày. Bản lưu đã dọn xong trước v2.12 giữ nguyên.

| Kiểm tra | So với v2.11 |
| --- | --- |
| Hiệu năng | Build ngoại tuyến, 320 × 568, ngày 3 có mưa, bật âm thanh và chuyển động. Mỗi cảnh đo 6,5 giây. Trong phòng, P95 pixel Chromium Metal/WebKit 16,7/18 → 16,8/18 ms, 3D 16,8/18 → 16,8/18 ms. Cả bốn lượt đều không có khoảng trên 50 ms. Lượt này dùng bé đã chăm xong, lần trước đang đếm ngược. |
| Tốc độ tải | JS gzip tải đầu 103,96 → 104,06 kB. Home + match 44,81 → 44,98 kB. Preview 37,28 kB và Three.js 124,01 kB giữ nguyên. FloorCleanup chỉ tải khi mở, JS 3,59 kB và CSS 1,08 kB. So hai bản dựng trong bộ nhớ bằng cùng gzipSync, phần này tăng 702 byte JS và 115 byte CSS. |
| SEO | Như trước, HTML tiếng Việt có tiêu đề, mô tả, cho lập chỉ mục và robots.txt. Hai trang thử có noindex. Trang chính không nạp sẵn mã 3D, trò chơi hay dụng cụ dọn sàn. |
| Best Practices | Node 335 → 337 ca đều đạt. TypeScript, build và git diff --check đạt. Playwright liệt kê 410 → 414 ca. Chạy ngoại tuyến 40/40 ca thuộc floor, care, guide trên Chromium/WebKit, không ghi nhận lỗi console hay yêu cầu thất bại ngoài thao tác hủy. Lượt trước 62 ca với phạm vi khác. Đã thử kéo trúng, hụt, hủy, xoay, tải lại, dùng phím, giảm chuyển động, tắt tiếng và kiểm tra bản lưu riêng. |

**Kéo khăn qua cả ba dấu.** P95 Chromium Metal/WebKit đều là 16,8/18 ms trên cả hai bản. Số khoảng trên 50 ms của pixel là 1/383 và 0/396, 3D là 0/391 và 0/397. Từ lúc bắt đầu thao tác chạm thanh Sạch đến khi Playwright thấy khăn, pixel mất 77/75 ms và 3D mất 119/119 ms. Đây là mốc đầu tiên cho cảnh này, có cả thời gian thao tác tự động.

**Cần đo tiếp.** Không mở localhost, chưa có thiết bị thật hay phép đo Lighthouse trên bản phát hành. Đo lại FCP, LCP, TBT, CLS, chi phí vào 3D và điểm Performance, SEO, Best Practices trên tên miền phát hành. Trên Safari iOS và Chrome Android, thử kéo sát mép, xoay khi cầm khăn và trở lại sau khi khóa màn hình.

### Phòng 3D tự giảm tải

- **v2.11** · [Bóng len](src/model/yarn.ts) dùng một lệnh vẽ cho cả 15 vòng sợi. Các vòng giữ nguyên màu và vị trí tương đối. [Phòng](src/model/view.ts) giữ khung cuối dưới bảng ăn, gộp thay đổi thức ăn và nước khi đóng bảng. Trả bộ đệm riêng của sợi len sau khi chép phông, kể cả khi còn giữ vật liệu cho phòng tiếp theo.
- [Theo dõi nhịp khung](src/model/resolution.ts) khi phòng hoạt động. Khi đã hạ về mật độ chuẩn hoặc giới hạn diện tích, nếu hơn nửa số khoảng vượt 45 ms trong ít nhất 900 ms và đủ sáu mẫu, hạ thêm 20% mỗi chiều và dùng [lưới đơn giản hơn](src/model/art.ts). Giữ đầu, tai, vòng cổ và các khớp chân đã tạo hình. Thử phục hồi một lần sau sáu giây ổn định. Khi tạm nghỉ, bỏ mẫu đang đo. Đổi kích thước màn hình bắt đầu lại.
- Thử riêng bằng cách tăng khoảng thời gian báo cho game trong giây đầu trên Chromium và WebKit. Chiều rộng bộ đệm 320 → 256 → 320, số tam giác 31.586 → 21.490 → 31.586. Đây là kiểm tra chuyển mức bằng thời gian mô phỏng. Các lượt đo bên dưới dùng nhịp thật.

| Kiểm tra | So với v2.10 |
| --- | --- |
| Hiệu năng | Bản build ngoại tuyến, 320 × 568, ngày 3, bật tiếng, mưa và chuyển động, 6,5 giây. Cảnh 3D có bóng len giảm 85 → 71 lệnh vẽ mỗi khung. Chromium Metal P95 16,7 → 16,8 ms, 0/391 khoảng trên 50 ms. WebKit 3D 18 → 18 ms, 0/390. Pixel Chromium 16,8 → 16,7 ms, 0/391. Pixel WebKit 18 → 18 ms, 0/390. |
| Tốc độ tải | JS gzip tải đầu 103,96 kB, Home + match 44,81 kB và CSS Preview 4,88 kB giữ nguyên. Preview 36,72 → 37,28 kB, Three.js 123,23 → 124,01 kB. Hai gói tăng tổng cộng 1,34 kB khi chọn 3D. Trong lượt Chromium ngoại tuyến, FCP/LCP của pixel 32/344 ms, 3D 56/192 ms. Chưa có số so cùng cách đo ở v2.10. |
| SEO | Như v2.10, kiểm tra HTML bản build có lang vi, tiêu đề, mô tả, cho lập chỉ mục và robots.txt. PhoneCheck và Preview có noindex. Không nạp trước Three.js, Preview hoặc PlayRoom trên trang chính. |
| Best Practices | Node 331 → 335 ca đều đạt. TypeScript, build và git diff --check đạt. Playwright vẫn có 410 ca. Chạy ngoại tuyến đạt 62/62 ca thuộc ba nhóm model, floor và guide trên Chromium/WebKit, lượt trước 38/38 thuộc ba nhóm có phạm vi khác. Thử kéo đúng, hụt, hủy, xoay, tải lại, mất WebGL, tắt tiếng, giảm chuyển động và kiểm tra phòng ngừng vẽ khi đổi cả hai tô. |

**SwiftShader** dao động mạnh. Lượt đầu trong cảnh đếm ngược trước khi thêm lưới nhẹ có P95 100 ms và 30/147 khoảng trên 50 ms. Dựng lại v2.10 từ Git trong bộ nhớ và chạy xen kẽ với v2.11 ở cảnh khay đầy, tắt tình huống khẩn để tránh đổi cảnh giữa phép đo. Hai lượt mỗi bản đều cho P95 16,8 ms. Số khoảng trên 50 ms của v2.10 là 2/373 và 0/371, v2.11 là 0/388 và 0/389. Chưa đủ để kết luận hết giật trên máy yếu.

**Cần đo khi phát hành.** Không mở localhost. Trong lượt Chromium ngoại tuyến, tổng phần thời lượng tác vụ vượt 50 ms ở pixel/3D là 0/115 ms và tổng dịch chuyển bố cục ghi nhận dưới 0,001. Đây là số quan sát trong phiên chơi. Cần đo TBT, CLS, tốc độ tải qua mạng và chạy đủ Lighthouse trên tên miền phát hành. Mốc cũ Performance, SEO và Best Practices đều 100. Đo thêm P95, nhiệt và độ nét trên Safari iOS, Chrome Android thật trước khi cân nhắc bật 3D mặc định.

### Mười lăm giây cuối

- **v2.10** · Trong [15 giây cuối](README.md#khi-bé-đi-ngoài-khay), thanh **Sạch** chuyển đỏ và hiện số giây còn lại. Đồng hồ chỉ đổi chữ tại chỗ, thông báo cho trình đọc màn hình khi bắt đầu giai đoạn gấp. Không ghi từng giây vào bản lưu.
- Bé khỏe quay về khay từ vị trí đang đứng và đợi người chơi. Chạm bé, lời nhắc hoặc thanh Sạch để mở khay. Khi giảm chuyển động vẫn có nét mặt và thao tác chạm. Giữ nguyên thời hạn 60 giây, quy tắc riêng cho bé ốm hoặc dỗi và cách tạm dừng.
- Trong phòng 3D, dùng lại tủ và bộ nhớ đệm cảnh cho hai góc dọn sàn. Vẽ vết tè, phân và vệt còn ẩm trên nền trong suốt. Xẻng hốt giữ nguyên dáng và màu khi mang sang túi. Tách hình này khỏi thìa thức ăn.

| Kiểm tra | So với v2.09 |
| --- | --- |
| Hiệu năng | Bản build ngoại tuyến, 320 × 568, ngày 3, bật tiếng, mưa và chuyển động. Đo nhịp requestAnimationFrame 6,5 giây mỗi lượt. Pixel Chromium/WebKit P95 16,8/18 ms, số khoảng trên 50 ms là 0/391 và 1/395. Mốc cũ 16,7/18 ms ở ngày 10. WebKit 3D P95 18 → 18 ms, lượt này 0/396 trên 50 ms. Xem so sánh Chromium 3D bên dưới. |
| Tốc độ tải | JS gzip tải đầu 103,96 → 103,96 kB. Home + match 44,13 → 44,81 kB. Preview 36,23 → 36,72 kB. CSS Preview 4,86 → 4,88 kB. Three.js 123,23 kB giữ nguyên. |
| SEO | Tĩnh đạt như trước, trang chính có ngôn ngữ vi, tiêu đề, mô tả, cho lập chỉ mục và robots.txt. Hai trang thử có noindex. HTML không tải trước 3D hay PlayRoom. |
| Best Practices | Node 331/331 như trước, TypeScript, build và git diff --check đạt. Playwright liệt kê 203 → 205 ca mỗi trình duyệt. Chạy ngoại tuyến 38/38 ca của floor, expressions và guide trên Chromium/WebKit. Không ghi nhận lỗi console trong các ca này. Đã thử kéo trúng, hụt, hủy, xoay, tải lại giữa các bước, tắt tiếng và giảm chuyển động. |

**Chromium 3D.** Dựng lại mã v2.09 từ Git trong bộ nhớ để so với v2.10. WebGL qua Metal trên Apple M4 cho P95 16,7 → 16,7 ms, mỗi lượt 0/391 khoảng trên 50 ms. Chromium headless dùng SwiftShader rất chậm ở cả hai bản. P95 383,3 → 750 ms với 28/73 và 24/25 khoảng trên 50 ms. Một lượt khác của v2.10 là 483,4 ms với 43/44 khoảng trên 50 ms. Mẫu phần mềm ít khung, lượt 750 ms còn đi qua lúc phát sinh sự cố nên chưa thể quy chênh lệch cho mã mới.

Chưa chạy trọn bộ E2E hoặc Lighthouse. Tệp được trả thẳng từ bản build, không mở localhost. Đo lại mạng, FCP, LCP, TBT, CLS, thời gian hiện canvas 3D (mốc 48/60 ms) và Lighthouse trên tên miền phát hành, mốc Performance, SEO và Best Practices đều 100. Trên Safari iOS và Chrome Android thật, kiểm tra lại độ mượt khi đang đi dạo mà phải quay về khay. Giữ 3D tùy chọn.

### Bụi trên lông và khay đầy

- **v2.09** · Giữ bụi trên lông độc lập với nét mặt khi bé đi, nằm, quay lại và làm trò. Vẽ thêm vết nhỏ trên má bên kia trong 3D. Chải lông hoặc dọn xong khay thì sạch bụi.
- Sau bữa ăn đủ thức ăn và nước, bé khỏe có thể [đi ngoài khay](README.md#khi-bé-đi-ngoài-khay) nếu chờ đủ 60 giây trong phòng với cả ba cục cát. Xúc một cục để có chỗ. Tạm dừng khi mở bảng hay ẩn trang. Giữ mốc 15 giây riêng khi bé ốm hoặc dỗi và cần đi gấp. Chỉ đặt một hẹn giờ, không cập nhật React từng khung hình.
- Thanh **Sạch** báo khay đầy, cần đi gấp, hốt, bỏ túi hoặc lau. Chạm để mở đúng việc. Thay cát trước vẫn phải lau sàn. Mỗi ngày tối đa một sự cố, lưu bước dở qua ngày, không thay đổi phí hay định dạng bản lưu.

| Kiểm tra | So với v2.08 |
| --- | --- |
| Hiệu năng | Bản build ngoại tuyến, mô phỏng 320 × 568, ngày 10, bật loa, mưa và chuyển động. Mỗi lượt 6,5 giây, 390–391 khoảng khung hình. P95 Chromium/WebKit cho pixel 16,7/18 ms, 3D 16,8/18 ms. Không có khoảng trên 50 ms trong cả bốn lượt. Mốc cũ 18/17 ms và 0/0 đo ở điều kiện khác. Đo nhịp requestAnimationFrame, chưa đo GPU trên điện thoại. |
| Tốc độ tải | JS gzip tải đầu 103,43 → 103,96 kB. Home + match 43,75 → 44,13 kB. Preview 36,22 → 36,23 kB. CSS Preview 4,86 kB và Three.js 123,23 kB giữ nguyên. |
| SEO | Kiểm tra tĩnh đạt như trước. Đúng ngôn ngữ, tiêu đề, mô tả và robots.txt. Trang chính cho lập chỉ mục, hai trang thử có noindex. HTML không nạp trước 3D hay PlayRoom. |
| Best Practices | Node 327/327 → 331/331. TypeScript, build và git diff --check đạt. Playwright liệt kê 202 → 203 ca mỗi trình duyệt. Thử riêng trên Chromium và WebKit bằng cách trả tệp từ dist, không mở localhost. Không thấy lỗi console trong các lượt thử. |

Đã thử bụi pixel khi chào, đi và tới khay, dọn một phần rồi xoay máy, dọn hết khay. Kiểm tra các bộ phận 3D khi bước hai chiều và nằm. Với cả hai loại sự cố, thử ẩn và hiện trang, mở bảng, tắt loa và chuyển động, kéo hụt, hủy, kéo trúng, xoay và tải lại giữa các bước. Chưa chạy toàn bộ E2E hoặc Lighthouse. Vì thử ngoại tuyến nên chưa có số tải mạng, FCP, LCP, TBT, CLS và thời gian hiện canvas 3D tương đương mốc 48/60 ms. Đo lại [bốn mục](#kiểm-tra-cho-mỗi-thay-đổi) trên tên miền phát hành và Safari iOS, Chrome Android thật. Mốc Lighthouse Performance, SEO và Best Practices đều 100.

### Bé dẫn tới khay

- **v2.08** · Sau bữa ăn, bé khỏe ưu tiên [dẫn tới khay](README.md#bé-dẫn-đường) trước khi rủ chơi. Bé khều hai lần rồi ngoái nhìn. Chạm bé lúc đợi hoặc chạm khay, dùng được cả bàn phím. Khi giảm chuyển động vẫn có khay để chọn. Tiếng gọi dùng lại mẫu âm và lịch đang có. Giữ nguyên luật đi ngoài khay, thời gian và chi phí.
- Khay hiện thay tô đến khi dọn xong hoặc sang bữa tiếp. Mỗi mức cát dùng một hình 3D trong bộ nhớ đệm, tối đa ba hình 112 × 112, không mã hóa PNG. Hoãn cập nhật hình khi đang đứng sau bảng dọn. Phòng 3D bỏ qua đo vị trí đồ chơi đứng yên nếu mô hình bóng đang ẩn và bỏ qua phép xoay khi góc không đổi.

| Kiểm tra | So với v2.07 |
| --- | --- |
| Hiệu năng | Node 26.15.1, trung vị 7 lượt sau 3 lượt làm nóng, 100.000 lần. Bốn tư thế pixel cũ 14,02 → 14,33 ms. Riêng khung pixel lúc khều khay 11,16 ms, tính chuyển động khều của Curiosity 1,70 ms. Chỉ đo CPU, chưa gồm dựng hình. Kiểm tra hai nhịp khều và lúc ngoái nhìn ở bước thời gian 30/60/120 Hz. |
| Tốc độ tải | JS gzip tải đầu 103,25 → 103,43 kB. Home + match 43,42 → 43,75 kB. Preview 35,82 → 36,22 kB. CSS Preview 4,86 kB và Three.js 123,23 kB giữ nguyên. Chưa đo FCP, LCP, TBT, CLS hay thời gian hiện canvas 3D (mốc 48/60 ms). |
| SEO | Kiểm tra tĩnh đạt như trước. Tiếng Việt, tiêu đề, mô tả và robots.txt đúng. Trang chính cho phép lập chỉ mục, hai trang thử có noindex. HTML không nạp trước 3D hay PlayRoom. |
| Best Practices | Node 324/324 → 327/327. TypeScript, build và git diff --check đạt. Kiểm tra thứ tự ưu tiên, giọng gọi, hình học cả ba mức cát. Playwright liệt kê 200 → 202 tình huống mỗi trình duyệt. |

Theo yêu cầu không chạy localhost, chưa chạy E2E hay Lighthouse, chưa xem console, mạng và bố cục thực tế. Lượt kiểm tiếp theo trên Safari iOS và Chrome Android cần thử **Bé tìm khay cát** ở `/?kiemtra=1` và phòng `/?3d=1` sau bữa ăn. Bật loa, mưa, chuyển động. So P95 và số khoảng trên 50 ms với mốc Chromium/WebKit 18/17 ms và 0/0. Kéo xẻng đúng, hụt, hủy, xoay máy, tải lại khi còn hai cục. Kiểm tra bóng lăn và mèo nhìn theo đồ chơi khác. Lặp lại khi tắt loa và giảm chuyển động. Đo [bốn mục](#kiểm-tra-cho-mỗi-thay-đổi) trên tên miền phát hành, mốc Lighthouse Performance, SEO và Best Practices đều 100.

### Nét mặt khi cần chăm

- **v2.07** · Bé [xin ăn, nhăn mũi, đảo mắt tìm khay và cúi mặt sau sự cố](README.md#nhìn-bé-đoán-ý). Cả hai chế độ đọc cùng trạng thái. Cảnh báo sắp đi ngoài khay được ưu tiên. Bé khỏe đã ăn uống và chưa có khay sạch chỉ nhắc dọn. Giữ nguyên điều kiện phát sinh sự cố, thời gian và giá thay cát.
- Hình bé trong bảng Dọn cát chỉ vẽ lại theo thao tác. Nút ngoài phòng, mô tả cho trình đọc màn hình và tiến độ đã lưu phản ánh số cục còn lại. Chải lông hết bụi nhưng vẫn cần dọn khay. Thêm hai cảnh thử riêng ở `/?kiemtra=1`.

| Kiểm tra | So với v2.06 |
| --- | --- |
| Hiệu năng | Dùng lại các dãy chuyển động pixel, hình khối và vật liệu 3D, dùng đồng hồ hiện có. Node 26.15.1, trung vị 7 lượt sau 3 lượt làm nóng, 100.000 lần trên 4 trạng thái. Đọc riêng `isTired` mất 1,01 ms so với 9,82 ms khi dựng cả mô tả ở cùng bản. Tính khung pixel trước và sau khi tách dãy chuyển động mất 14,44 và 14,02 ms. Đây là phép đo CPU, chưa gồm vẽ hay GPU. |
| Tốc độ tải | JS gzip tải đầu 102,12 → 103,25 kB. Home + match 43,07 → 43,42 kB. Preview 35,19 → 35,82 kB, CSS 4,86 kB và Three.js 123,23 kB giữ nguyên. Chưa đo FCP, LCP, TBT, CLS và thời gian hiện canvas 3D (mốc 48/60 ms). |
| SEO | Kiểm tra tĩnh bản build đạt như trước. Đã kiểm tra tiếng Việt, tiêu đề, mô tả, quyền lập chỉ mục, robots.txt, noindex ở hai trang thử và HTML không nạp trước 3D hay PlayRoom. |
| Best Practices | Node 318/318 → 324/324, TypeScript và build đạt. Kiểm tra trạng thái khay, tải lại, dữ liệu trùng, tư thế khi ngủ và vuốt, hai loại sự cố, mô hình 3D ở bước thời gian 30/60/120 Hz. Playwright liệt kê 199 → 200 tình huống mỗi trình duyệt. |

Theo yêu cầu không chạy localhost, chưa chạy E2E, Lighthouse, kiểm tra console, mạng hay đo khung hình trên máy thật. Lần thử tiếp trên Safari iOS và Chrome Android cần bật loa, mưa và chuyển động, thử kéo đúng, hụt, hủy, xoay màn hình, tải lại giữa các lần xúc. So P95 và số khoảng trên 50 ms với mốc Chromium/WebKit 18/17 ms và 0/0. Lặp lại với loa và chuyển động tắt. Đo lại [bốn mục](#kiểm-tra-cho-mỗi-thay-đổi) trên bản phát hành, mốc Lighthouse Performance, SEO và Best Practices đều 100.

### Nhảy đệm và lịch Hội

- **v2.04** · [Nhảy đệm](README.md#nhảy-đệm) dùng bé đang nuôi ở cả hai chế độ, chuỗi 2–5 bước, xem lại, ghi từng bước, điều khiển chạm hoặc bàn phím. Thêm cảnh thử trên điện thoại.
- **v2.05** · Hội có 21 cặp, giữ nguyên ý nghĩa hai mốc của ngày đang chơi từ bản cũ. Ghi chuyện chọn chỗ ngủ trưa khi lần đầu thi Nhảy đệm đạt từ ba điểm.
- **v2.06** · Tách phần tạo và kiểm tra lượt khỏi luật chơi. Chỉ dựng một dải hình cho ba chiếc đệm mỗi lần khởi tạo bảng. Dùng lại đối tượng tư thế khi nhảy, chỉ đổi lời nhắc lúc chuyển bước.

| Kiểm tra | So với v2.03 |
| --- | --- |
| Hiệu năng | Chưa có mốc Nhảy đệm trước đây. Node 26.15.1, 100.000 lần tính tư thế ở chuỗi năm bước, trung vị bảy lượt sau làm nóng là 1,72 ms, chưa gồm vẽ hình. Chưa đo P95 và khoảng trên 50 ms thực, mốc Chromium/WebKit v1.81 là 18/17 ms và 0/0. |
| Tốc độ tải | Vite JS gzip tải đầu 102,11 → 102,12 kB. Hai gói Home + play trước đây 46,24 kB, nay Home + match 43,07 kB. Gói PlayRoom khi mở trò tăng 12,92 → 17,94 kB, CSS 2,34 → 2,33 kB. Preview 35,18 → 35,19 kB, Three.js giữ 123,23 kB. Chưa đo FCP, LCP, TBT, CLS hay thời gian hiện canvas 3D (mốc 48/60 ms). |
| SEO | Kiểm tra tĩnh đạt như trước, gồm tiếng Việt, tiêu đề, mô tả, quyền lập chỉ mục ở trang chính, robots.txt và noindex của hai trang thử. HTML không nạp trước PlayRoom hay 3D. |
| Best Practices | Node 312/312 → 318/318, TypeScript và build đạt. Kiểm tra 80 hạt giống, 7 kích thước phòng, đổi ngày từ lịch cũ, lưu và mở lại. Playwright liệt kê 197 → 199 tình huống mỗi trình duyệt, gồm [hai tình huống Nhảy đệm](tests/e2e/steps.spec.ts). |

Theo yêu cầu không chạy localhost, chưa chạy E2E, đo Lighthouse (mốc Performance, SEO và Best Practices đều 100), xem console hay mạng. Trên Safari iOS và Chrome Android, bật loa, mưa và chuyển động, thử nhấn đúng, kéo hụt, hủy, xoay, tải lại, xem lại giữa chuỗi ở cả pixel và 3D. Lặp lại khi tắt loa và giảm chuyển động. Đo P95 và khoảng trên 50 ms riêng khi tập và thi, kiểm tra lại [bốn mục](#kiểm-tra-cho-mỗi-thay-đổi) trên tên miền phát hành.

### Tập thử và Hội chân mèo

- **v2.00** · Tập không tính giờ cả bảy trò. Giữ lượt trong ngày, tách điểm tập khỏi kỷ lục và quà. Từ bảng tạm dừng có thể chuyển sang lượt thi mới.
- **v2.01** · Mỗi ngày hai trò trong chu kỳ 15 cặp. Không lặp trò hai ngày liền. Ghi nhận từng mốc lúc hết giờ, cho phép đổi thứ tự và thi lại.
- **v2.02** · Cờ Nắng sớm, Diều giấy, Trăng non sau 1, 3, 5 ngày thắng cộng dồn. Nhật ký và Album giữ hình bé lúc nhận cờ. Hỗ trợ vuốt, chọn nút và bàn phím.
- **v2.03** · Đo P95 và khoảng trên 50 ms riêng mỗi trò, tách tập và thi khi đo ở phòng 3D. Bỏ khoảng tạm dừng và ngắt thu mẫu khi kết thúc đo.

| Kiểm tra | So với v1.99 |
| --- | --- |
| Hiệu năng | Trước đây chỉ có thi 20 giây, lưu theo giây. Mô phỏng 600 giây tập không thao tác cho 0 lần đổi mốc lưu. Mỗi cú vồ đúng hoặc hụt đổi mốc một lần. Chưa đo lại P95 thực và khoảng trên 50 ms, mốc Chromium/WebKit v1.81 là 18/17 ms và 0/0. |
| Tốc độ tải | Vite JS gzip tải đầu 101,97 → 102,11 kB, Home 38,58 → 38,63 kB. Preview 35,18 kB và Three.js 123,23 kB giữ nguyên. Theo gzipSync của Node, play 6.880 → 7.492 byte, PlayRoom 11.912 → 12.719 byte, CSS PlayRoom 2.162 → 2.328 byte. Tải sau có Pennant 641 byte, roundProbe 91 byte, RallyAlbum 1.020 byte JS và 530 byte CSS. Chưa đo lại FCP, LCP, TBT, CLS và thời gian hiện canvas 3D (mốc 48/60 ms). |
| SEO | Kiểm tra bản build như v1.99, đạt tiêu đề, mô tả, tiếng Việt, trang chính cho lập chỉ mục, robots.txt và noindex trong Preview, PhoneCheck. HTML không tải trước trò chơi, cờ hoặc 3D. |
| Best Practices | Node 306/306 → 312/312, TypeScript, build và kiểm tra khoảng trắng đạt. Playwright liệt kê 194 → 197 tình huống mỗi trình duyệt, gồm [ba tình huống mới](tests/e2e/rally.spec.ts). Không thêm thư viện. |

Theo yêu cầu không chạy localhost, chưa chạy E2E, kiểm tra console, mạng và Lighthouse (mốc Performance, SEO, Best Practices đều 100). Trên Safari iOS và Chrome Android thật, thử cả pixel và 3D với loa, mưa và chuyển động, rồi tắt loa và giảm chuyển động. Thử kéo đúng, hụt, hủy, xoay máy, tải lại, đổi từ tập sang thi, mở Album sau khi đổi ngày. Đo riêng từng trò theo [hướng dẫn](README.md#tập-thử-và-hội-chân-mèo) và đo lại [bốn mục](#kiểm-tra-cho-mỗi-thay-đổi) trên tên miền phát hành.

### Nối bong bóng và tối ưu sân chơi

- **v1.97** · [Nối bong bóng](README.md#nối-bong-bóng) trong phòng hiện tại với đúng bé đang nuôi. Ván 20 giây có chuỗi 2, 3 rồi 4 bóng. Chạm từng số, vuốt liền hoặc dùng bàn phím. Bé nhìn theo mục tiêu và vồ quả cuối.
- **v1.98** · Xét đoạn giữa hai mẫu khi vuốt nhanh. Chỉ ghi các số đã xác nhận khi nhấc tay đúng chỗ. Giữ tiến độ trước đường vuốt khi thả hụt, hủy, xoay máy hay tạm dừng. Nhớ kỷ lục riêng và thêm một kỷ niệm khi kết thúc ván đầu tiên đạt ít nhất 5 điểm.
- **v1.99** · Dùng chung ảnh bóng và hạt nối đã vẽ trong ván. Tránh ghi lại vị trí mèo và bóng đổ khi bé đứng yên. Khi giảm chuyển động, chỉ vẽ lại khi có thao tác hoặc thay đổi cảnh, vẫn tính giờ. Tách lời nhắc Đoán chiếc hộp khỏi phép tính đường đi.

| Kiểm tra | So với v1.96 |
| --- | --- |
| Hiệu năng | Đo riêng lời nhắc hộp bằng Node 26.15.1, trung vị 7 lượt sau làm nóng, 100.000 lần mỗi lượt, đổi giữa 3 mức trộn. Dùng vị trí đầy đủ rồi đọc trạng thái mất 26,18 ms, chỉ tính trạng thái mất 1,49 ms. Chưa đo lại P95 và số khoảng trên 50 ms, mốc Chromium/WebKit v1.81 là 18/17 ms và 0/0. |
| Tốc độ tải | Vite báo JS gzip tải đầu 101,97 kB, Home 38,58 kB, Preview 35,18 kB và Three.js 123,23 kB, đều giữ nguyên. So riêng các gói bằng gzipSync của Node trên hai bản build, play 6.155 → 6.880 byte, PlayRoom 10.003 → 11.912 byte, CSS PlayRoom 2.121 → 2.162 byte. Chưa đo FCP, LCP, TBT, CLS và thời gian hiện canvas 3D (mốc 48/60 ms). |
| SEO | Giữ lang vi, tiêu đề, mô tả, robots.txt, noindex riêng cho PhoneCheck và Preview. HTML chính không tải trước mã trò chơi hay 3D. |
| Best Practices | Node 301/301 → 306/306, TypeScript và build đạt. Kiểm tra 24 thứ tự ở 7 cỡ phòng, lưu từng số, vuốt nhanh, hủy và đổi ngày. Playwright liệt kê 194 tình huống mỗi trình duyệt, tăng 2. |

Theo yêu cầu không chạy localhost, chưa chạy [hai kịch bản trình duyệt mới](tests/e2e/bubbles.spec.ts), kiểm tra console, mạng hoặc đo lại Lighthouse (mốc Performance, SEO và Best Practices đều 100). Thử trên Safari iOS và Chrome Android thật với loa, mưa và chuyển động, sau đó tắt loa và giảm chuyển động. Thử vuốt đúng, hụt, hủy, xoay và tải lại ở cả hai chế độ. Đo riêng nhịp khung hình, tải đầu và tải 3D theo [quy trình chung](#kiểm-tra-cho-mỗi-thay-đổi).

### Bé đạp sữa

- **v1.94** · Vuốt tai, má và cằm trong Chơi ở cả hai chế độ. Phòng 3D còn nhận cử chỉ trực tiếp. Nút Vuốt lông chọn vùng còn thiếu. Mỗi lần chỉ ghi vùng thả cuối cùng, giữ cách dạy bé thích một bên má.
- **v1.95** · Bé nghiêng tai, dụi má, ngửa cằm và chuyển trọng tâm giữa hai chân trước khi đạp sữa. Tái sử dụng mẫu tiếng rừ rừ cùng tần số lấy mẫu, phát 0,78 giây khi vuốt và 2,34 giây khi đạp sữa.
- **v1.96** · Ghi một lần đạp sữa mỗi ngày khi đủ ba vùng. Giữ tiến độ khi tải lại, sang ngày chỉ làm mới ba vùng. Có lời kể riêng ở mốc 1, 3 và 7 ngày bất kỳ. Phòng 3D vẫn dùng bản lưu riêng trong thẻ.

| Kiểm tra | Kết quả so với v1.93 |
| --- | --- |
| Hiệu năng | Đọc kích thước một lần mỗi cử chỉ, đổi phản ứng theo vùng hoặc bên, dùng vòng vẽ có sẵn. Kiểm thử Web Audio giả lập xác nhận hai lần phát chỉ tạo một bộ đệm. Chưa đo lại P95 và khoảng trên 50 ms, mốc Chromium/WebKit v1.81 là 18/17 ms và 0/0. |
| Tốc độ tải | JavaScript gzip theo Vite, tải đầu 101,76 → 101,97 kB, Home 37,52 → 38,58 kB, Preview 34,80 → 35,18 kB. CSS Preview 4,86 kB và Three.js 123,23 kB giữ nguyên. Chưa đo thời gian hiện canvas 3D (mốc 48/60 ms), FCP, LCP, TBT và CLS. |
| SEO | Bản build giữ lang vi, tiêu đề, mô tả, robots.txt và noindex ở PhoneCheck, Preview. Trang chính cho thu thập và không tải trước Three.js hoặc Preview. |
| Best Practices | Node 294/294 → 301/301, TypeScript và build đạt. Playwright nhận diện 190 → 192 tình huống mỗi trình duyệt, chỉ liệt kê. Chưa kiểm tra console, mạng hay chấm lại Lighthouse. |

Theo yêu cầu không chạy localhost, phần trình duyệt và số đo thực tế để kiểm tra trên bản phát hành. Trên Safari iOS và Chrome Android, thử vuốt qua ba vùng, thả hụt, hủy, xoay máy, tải lại sau hai vùng và hoàn tất vùng cuối. Bật loa, mưa và chuyển động để đo khung hình, sau đó thử tắt loa và giảm chuyển động. Đo riêng tải đầu, tải 3D, SEO và Best Practices theo [quy trình chung](#kiểm-tra-cho-mỗi-thay-đổi).

### Mật hiệu cửa sổ và bộ ảnh Sỏi

- **v1.91** · Mở trò từ phần kết Chiếc chuông cuối hẻm hoặc chuông trên cửa sổ. Mật hiệu phụ thuộc vào lựa chọn của người chơi, ngày và vòng. Ghi tiến độ sau mỗi vòng đúng. Cho phép nhắc lại, kéo thả, chạm và dùng phím.
- **v1.92** · Ba ngày chiến thắng bất kỳ sẽ mở lần lượt Nắng trên mái ngói, Hai giọt mưa đua nhau và Đêm treo đèn. Chỉ giữ ngày, màu lông và phụ kiện để dựng lại từng ảnh, kể cả sau khi bé chuyển nhà.
- **v1.93** · Đo từ lúc bấm mở Mật hiệu tới khung hình phát hiện hộp thoại. Hiện riêng lần đầu và trung vị các lần mở lại. Chỉ đo khi bật trong Cài đặt 3D. Bố cục ngang tách vùng chơi và cụm điều khiển để tránh che cửa khi kéo.

| Kiểm tra | Kết quả cả đợt so với v1.90 |
| --- | --- |
| Hiệu năng | Kéo bằng transform, chỉ đọc kích thước sân lúc bắt đầu kéo. Dừng lượt gợi ý khi ẩn trang. Node kiểm tra 2.880 chuỗi của 8 nhánh, 120 ngày và 3 vòng. Chưa đo P95 và khoảng trên 50 ms, mốc Chromium/WebKit v1.81 là 18/17 ms và 0/0. |
| Tốc độ tải | JavaScript gzip theo Vite, tải đầu 101,60 → 101,76 kB, Home 37,34 → 37,52 kB. Preview 34,80 kB, CSS Preview 4,86 kB và Three.js 123,23 kB giữ nguyên. Mật hiệu 3,75 kB JS và 1,22 kB CSS, bộ ảnh 1,62 kB JS và 0,21 kB CSS, tải khi mở tính năng tương ứng. Chưa đo thời gian hiện canvas 3D (mốc 48/60 ms) và độ trễ mở trò. |
| SEO | Bản build giữ tiêu đề, mô tả, lang vi, robots.txt cho thu thập và noindex trong PhoneCheck, Preview. Trang chính không có noindex, không tải trước phòng 3D, trò mới hay bộ ảnh. |
| Best Practices | TypeScript và build đạt. Node 289/289 → 294/294. Kiểm tra tải lại, lưu trữ ảnh, trùng thưởng và dữ liệu lỗi. Playwright liệt kê 380 tình huống ở hai trình duyệt, gồm [hai kịch bản mới](tests/e2e/knocks.spec.ts) cho mỗi trình duyệt. Chưa chạy trình duyệt. |

Theo yêu cầu không chạy localhost, chưa đo lại Lighthouse, FCP, LCP, TBT, CLS, lỗi console và mạng. Mốc Performance, SEO, Best Practices trước đó là 100. Trên iOS và Android thật, làm theo [hướng dẫn thử Mật hiệu](README.md#phòng-3d), đo khi bật loa, mưa và chuyển động, thử kéo đúng, hụt, hủy, xoay máy, tải lại và đổi ứng dụng giữa lượt gõ. Lặp lại khi tắt tiếng và giảm chuyển động. Trước khi phát hành, làm lại [bốn mục kiểm tra](#kiểm-tra-cho-mỗi-thay-đổi).

### Nếp sinh hoạt và Chiếc chuông cuối hẻm

Các mốc v1.83–1.90 dùng chung luật chăm và định dạng lưu. Phòng 3D vẫn là tùy chọn. Các cột dưới là kB JavaScript gzip của từng bản build Vite, tải đầu gồm index, game, pixels và stallState. Home và Preview được ghi riêng. Mốc cuối gồm cả phần chỉnh sau khi ghép các thay đổi.

| Mốc | Thay đổi | Tải đầu | Home | Preview |
| --- | --- | ---: | ---: | ---: |
| 1.82 | Mốc trước | 101,26 | 36,95 | 33,15 |
| 1.83 | Trở mình, giật tai, liếm chân, vươn vai | 101,26 | 36,95 | 33,32 |
| 1.84 | Nhớ bên má được vuốt ít nhất 3 trong 5 lần gần nhất. Nhật ký tổng hợp sở thích | 101,39 | 37,02 | 33,43 |
| 1.85 | Tô 3D vơi theo bữa và bé liếm mép | 101,43 | 37,01 | 33,56 |
| 1.86 | Giọng và tư thế thay đổi theo tiến độ chăm sau khám, hướng dẫn dọn khay và nghỉ | 101,51 | 37,21 | 33,63 |
| 1.87 | Bé ghé rèm cửa, thùng, ghế và trụ cào trong phòng 3D | 101,52 | 37,24 | 34,27 |
| 1.88 | Đường bay đom đóm, nhịp chụp ảnh, giao hàng, chà bọt và đổi vị trí món theo điểm | 101,51 | 37,24 | 34,27 |
| 1.89 | Nhật ký có truyện Sỏi, 3 lựa chọn liên tiếp, 8 đường đi, 2 món quà, xem lại đúng nhánh đã lưu | 101,60 | 37,29 | 34,27 |
| 1.90 | Ánh sáng theo buổi và mưa, chuông cửa sổ, trụ cào vẽ sẵn, trả dụng cụ khi thả hụt | 101,60 | 37,34 | 34,80 |

| Kiểm tra | Kết quả so với v1.82 |
| --- | --- |
| Hiệu năng | Mô phỏng cử động ở 30, 60 và 120 Hz. Tái sử dụng đèn, để đế và vòng dây trụ cào ở phông tĩnh. Trong lúc kéo, cập nhật vị trí trực tiếp. Chưa đo lại P95 và số khoảng trên 50 ms. Mốc v1.81 trên Chromium và WebKit là 18/17 ms và 0/0. |
| Tốc độ tải | Tải đầu +0,34 kB, Home +0,39 kB, Preview +1,65 kB. CSS Preview 4,62 → 4,86 kB, JS Work 9,44 → 9,78 kB. Three.js giữ 123,23 kB. Mã truyện tải khi mở, khoảng 2,24 kB JS gzip. HTML khởi đầu không tải trước Three.js, Preview hoặc BellTrail. Chưa đo lại thời gian hiện canvas 3D, mốc v1.81 là 48/60 ms. |
| SEO | Kiểm tra tĩnh dist có tiếng Việt, tiêu đề, mô tả và robots.txt cho thu thập. HTML chính không có noindex. Các gói Preview và PhoneCheck vẫn có noindex. |
| Best Practices | TypeScript và build đạt. Node 280/280 → 289/289, gồm 8 đường đi của truyện, tải lại từng bước, lọc dữ liệu hỏng, chống ghi lặp, thả hụt và cử động. Playwright liệt kê 376 tình huống trên hai trình duyệt, gồm [kịch bản Sỏi](tests/e2e/journey.spec.ts). Chưa chạy giao diện. |

Theo yêu cầu không chạy localhost, chưa đo lại Lighthouse (điểm Performance, SEO và Best Practices trước đó đều 100), FCP, LCP, CLS, TBT, console, mạng hay GPU. Thử [một lượt trong game](README.md#phòng-3d), đo khi bật loa, mưa và chuyển động. Thử kéo đúng, kéo hụt, hủy, xoay máy, tải lại, chạm và dùng bàn phím. Lặp lại khi giảm chuyển động và tắt tiếng. Khi có bản phát hành, đo lại theo [bốn mục kiểm tra](#kiểm-tra-cho-mỗi-thay-đổi).

### Bé rình cuộn len · v1.82

Trong `/?3d=1`, bé xen kẽ đi dạo với rình len. Lúc xuất phát, bé chọn vị trí bóng đang nằm yên trong tầm với. Bé hạ người, ve đuôi và bước tới. Va chạm dùng vị trí bàn chân trên mô hình. Chạm bé khi dừng cạnh bóng để vào trò Bóng len. Không tự cộng lượt chơi. Khi ghé cửa sổ, bé giơ chân và dõi theo mưa. Bé cúi ngửi chậu cây và đồ vừa đặt.

| Kiểm tra | Kết quả so với v1.81 |
| --- | --- |
| Hiệu năng | Dùng vòng vẽ hiện có, không thêm bộ hẹn giờ hoặc cập nhật React từng khung. Mô phỏng khớp chân bằng Node ở bốn kích thước, hai hướng và bước thời gian 30/60/120 Hz, chạm bóng 24/24. Chưa đo lại P95 và khoảng trên 50 ms. Mốc phòng v1.81 là 18/17 ms và 0/0 trên Chromium/WebKit. |
| Tốc độ tải | JS gzip theo Vite, tải đầu 101,27 → 101,26 kB, Home 36,86 → 36,95 kB, Preview 32,56 → 33,15 kB, CSS Preview 4,57 → 4,62 kB. Three.js giữ 123,23 kB. HTML mở đầu không tải trước Preview hay Three.js. Mốc hiện canvas 3D v1.81 khi đo riêng là 48/60 ms. |
| SEO | Kiểm tra tĩnh bản build có tiêu đề, mô tả, ngôn ngữ vi, robots.txt cho phép thu thập. Hai gói PhoneCheck và Preview giữ noindex. |
| Best Practices | TypeScript và build đạt, Node 276/276 → 280/280. Bổ sung kiểm tra hành vi rình, lời mời và gọi về trong kịch bản Playwright có sẵn. Chưa chạy kịch bản trình duyệt. |

Theo yêu cầu không chạy localhost, chưa đo lại Lighthouse (Performance, SEO và Best Practices trước đó đều 100), FCP, LCP, CLS, TBT, thời gian hiện canvas, console và mạng. Khi thử trên máy thật, bật loa, mưa và chuyển động để đo lại. Kéo bóng sang hai bên, thả hụt, hủy, xoay máy, gọi bé, tải lại rồi lặp lại khi tắt tiếng và giảm chuyển động.

### Album và hai lượt chơi dài · v1.81

Bản build cục bộ, khung nhìn 390 × 844, bé ngày 3. Bật tiếng, chuyển động và mưa, game tạm ẩn mưa khi có bảng. Số liệu theo thứ tự Chromium/WebKit. So sánh độ trễ Album bằng cùng kịch bản trên cả hai bản.

| Kiểm tra | Kết quả so với v1.80 |
| --- | --- |
| Mở lần đầu trên mạng chậm | Thêm 100 ms cho từng tệp JS Album, FriendPhoto và TheatrePrint. Từ lúc nhấn trong Nhật ký đến khi cùng có hai canvas, lượt đầu 255/256 → 136/149 ms. Hai bộ ảnh đang có được tải song song với Album. Thử giữ yêu cầu Album để kiểm tra hai gói kia đã bắt đầu và không cần tải Three.js ở bản pixel. |
| Mở lại | Năm lượt mỗi trình duyệt, đổi 12 cặp ảnh sân khấu và ảnh bạn mỗi lượt, đóng 1,3 giây. Không thêm độ trễ mạng. Từ nhấn đến khung sau khi có ảnh bạn, lần đầu 50/66 → 43/66 ms. Trung vị bốn lần mở lại 29,5/26,5 → 29/29,5 ms. WebKit mở lại chậm hơn 3 ms trong mẫu này. |
| Đổi ảnh | P95 khi chuyển 17–18/17–20 → 17–18/19–20 ms. Không có khoảng trên 50 ms ở cả hai bản. Mở lần đầu có 348 bộ đệm WebGL, mở lại còn 88, sau mỗi lượt về 88. Không lưu thêm bản sao toàn ảnh cho hiệu ứng. |
| Cử chỉ | Vuốt để đổi bưu thiếp, ảnh đôi và ảnh ghé thăm. Chỉ cập nhật React khi thả đủ xa. Bắt sự kiện hủy và xoay máy trong lúc giữ ảnh. Kiểm tra bằng chuột, chạm, phím trái/phải, thả hụt, đổi hướng màn hình, giảm chuyển động và tải lại. Xem ảnh chụp khi giữ và sau khi thả trên WebKit ở 390 × 844 và 790 × 390. |
| WebKit chơi lâu | Hai lượt 10 phút đồng hồ thực trong cùng thẻ. Mỗi phút đi qua 6 phòng, đổi 3 cặp ảnh rồi vỗ tay. P95 18 → 18 ms. Khoảng trên 50 ms từ 0/36.245 đến 1/36.210. Bộ đo trong game ghi Vào nhà 37 → 25 ms, Đổi phòng 13 → 14 ms và Album 42 → 43,5 ms. Đo theo khung trình duyệt nhận diện bảng mới, khác phép đo chờ canvas bên trên. |
| Tài nguyên | Mỗi phút sau khi quay về, kiểm tra trạng thái loa, mưa, số phần tử DOM và hiệu giữa số lệnh tạo và xóa bộ đệm WebGL. Có 190 phần tử và 6 vệt mưa ở cả 20 lần lấy mẫu. Bộ đệm từ 88 ở phút đầu lên 96 ở phút thứ hai rồi giữ ở 96 đến hết. Chưa thể suy ra dung lượng GPU hay kết luận về rò rỉ bộ nhớ từ số đếm này. |
| Chromium | Hai lượt một phút bằng cấu hình đo riêng, xác nhận WebGL chạy qua Metal trên Apple M4. P95 16,8 → 16,8 ms. Khoảng trên 50 ms từ 1/3.594 đến 0/3.602. Khi thử bằng Chromium headless shell dùng SwiftShader trên cùng máy, P95 là 116,7 và 199,9 ms. Hai cách dựng hình có hiệu năng rất khác nhau. |
| Phạm vi | Một số bài kiểm thử khác chạy đồng thời trên máy, nên các lượt dài chỉ giúp theo dõi trải nghiệm qua nhiều vòng. Hai lượt WebKit dùng script cục bộ có đếm bộ đệm và đọc DOM. [Kịch bản chạy lại](tests/soak/album.spec.ts) dùng cùng nhịp thao tác và báo cáo từ game, không can thiệp vào WebGL. Chưa có điện thoại kết nối để đo cảm ứng, nhiệt và bộ nhớ GPU thực. |
| Tải 3D | Từ đầu tài liệu đến khi có canvas, trung vị 5 lượt v1.80 là 49/60 ms. v1.81 đạt 65/67 ms khi đang chạy bộ kiểm thử và 48/60 ms khi chạy riêng. Khi tải lại nhanh ở lượt đầu, WebKit hủy một yêu cầu meow.mp3. |
| Phòng chính | Vỗ tay gọi bé, loa và 6 vệt mưa. Trong 9,1 giây, P95 17/18 → 18/17 ms. Không có khoảng nào trên 50 ms trong 569 khoảng mỗi trình duyệt. |
| Kiểm thử | TypeScript, build, Node 276/276. Chạy toàn bộ bằng cấu hình preview, đạt ngay 372/374 lượt. WebKit báo lỗi nhập mô-đun khi hai bài nghe tim và thuyền giấy rời trang ngay sau khi nhấn Nhật ký. Thêm bước xác nhận Nhật ký đã mở trước khi rời trang, vẫn kiểm tra lỗi console và yêu cầu mạng. Chạy lại hai lần mỗi bài trên cả hai trình duyệt, đạt 8/8. Chạy lại từ bản build mới, gồm hai bài đã sửa và các bài tải song song, vuốt Album, đạt 10/10. |

### Lần đổi phòng đầu và hai lượt đo · v1.80

Đo cả v1.79 và v1.80 trên bản build cục bộ ở khung nhìn 390 × 844, bản lưu ngày 3, có loa, mưa và chuyển động. Mưa tự ẩn lúc mở bảng. Các cặp kết quả ghi theo thứ tự Chromium/WebKit.

| Kiểm tra | So với v1.79 |
| --- | --- |
| Lần chuyển phòng đầu | Giới hạn CPU Chromium còn 1/4 sau khi có canvas 3D, WebKit bình thường. Mỗi vòng chờ 1,38 giây ở phòng chính, mở Nhà rồi nhấn Phòng sau 12 lần cách nhau 150 ms. Trung vị 5 lần chuyển đầu tiên tính từ nút tới lúc vẽ phông giảm 20/4 → 4/1 ms. Lớn nhất 32/5 → 13/3 ms. Đây là số đo sau khi đã có thời gian chuẩn bị phông. |
| Nhịp chuyển phòng | Trung vị P95 của 5 vòng 26/19 → 21/20 ms. Khoảng dài nhất 52/33 → 29/35 ms. Số khoảng trên 50 ms ở Chromium 1/559 → 0/569, WebKit 0/564 → 0/563. |
| Lúc chờ | Tách hai lần chuẩn bị phông ở mốc 320 và 740 ms, bỏ qua khi đang kéo hoặc thẻ bị ẩn. Trung vị P95 lúc ở màn hình chính trong phép thử giới hạn CPU 17/17 → 17/19 ms. Không ghi nhận khoảng trên 50 ms lúc chờ. |
| Bộ nhớ | Giữ tối đa hai phông sau một giây ở phòng chính, tốn thêm tối đa 1,19 MiB dữ liệu ảnh RGBA thô so với một phông. Bật rồi tắt bảng, kiểm tra khi tắt loa và hiệu ứng trên cả hai trình duyệt. Có hai phông khi về phòng, còn một khi ẩn thẻ hoặc sau 31 giây giả lập. Giữ 88 bộ đệm WebGL khi ở phòng chính, 256 khi duyệt đủ sáu phòng, bằng bản trước. Đây là số bộ đệm, chưa đo dung lượng GPU. |
| Vào 3D | Thời gian đến khi có canvas trong DOM, lượt đầu 127/105 → 85/86 ms, trung vị 5 lượt 60/105 → 49/60 ms. Bản trước có dao động lớn giữa các chuỗi thử, chưa thể quy mức giảm cho riêng thay đổi này. |
| Phòng chính | Vỗ tay gọi bé với loa và 6 vệt mưa. Trong 9,1 giây, P95 giữ 17/18 ms, không có khoảng trên 50 ms trong 569/568 khoảng. |
| Album | 5 lần mở, mỗi lần đổi 12 cặp ảnh bạn và sân khấu. Lần đầu 54/83 → 38/62 ms, trung vị 4 lần mở lại sau khi đóng 1,3 giây 30,5/26,5 → 26/28,5 ms. P95 khi đổi ảnh 17/17–18 → 17–18/20 ms. Không có khoảng trên 50 ms. Sau mỗi vòng đều về 88 bộ đệm. |
| Kiểm thử | TypeScript, build, Node 276/276 và 80/80 lượt Playwright được chọn trên Chromium và WebKit đạt. Kiểm tra kéo nhanh xẻng, kéo hụt, hủy, tải lại, xoay máy, thiếu WebGL, ảnh album, âm thanh và mưa. Thêm kiểm tra hai phông ở màn hình chính rồi chạy lại 4/4 lượt liên quan. Kiểm tra thời hạn 10 phút bằng đồng hồ giả lập. |
| Bộ đo trong Cài đặt | Hai lượt ngắn mỗi trình duyệt, đi qua 6 phòng, mở Album, gọi bé, giả lập rời trang rồi quay lại. Chromium 19 → 18 ms, WebKit 18 → 18 ms P95. Không có khoảng trên 50 ms. Hai kết quả cùng hiện, không tràn ngang ở 320 × 568 và 844 × 390. Phép đo trong game tính tới khung trình duyệt nhận ra nội dung mới, khác phép đo riêng thời gian vẽ phông ở trên. |
| Thiết bị thật | Không có điện thoại kết nối. Các lượt ngắn và đồng hồ giả lập không thay thế được hai lượt 10 phút thực trên iOS và Android để đo nhiệt máy, độ trễ cảm ứng và bộ nhớ GPU. Cần đo trên máy thật trước khi bật 3D mặc định. |

### Đổi phòng và xem lại ảnh · v1.79

Đo lại cả v1.78 và v1.79 trên bản build cục bộ, cùng bản lưu ngày 3, khung nhìn 390 × 844. Bật loa, mưa và chuyển động. Game ẩn mưa khi đang mở bảng. Các số theo thứ tự Chromium/WebKit.

| Kiểm tra | Kết quả so với v1.78 |
| --- | --- |
| Chuyển phòng | Ba vòng, mỗi vòng chuyển 12 lần cách nhau 150 ms. Giới hạn CPU Chromium còn 1/4 sau khi mở phòng chính. WebKit chạy bình thường. Với 5 phòng mới mỗi vòng, trung vị từ nhấn nút tới khi vẽ xong phông giảm 20/5 → 5/1 ms, lớn nhất 38/10 → 25/5 ms. Đây là thời gian người chơi chờ vẽ phông sau khi nhấn. Game đã chuẩn bị một phần công việc trước khi nhấn. |
| Nhịp khung hình | P95 theo vòng trên Chromium 25, 26, 23 → 25, 26, 26 ms. Khoảng trên 50 ms từ 3/321 xuống 1/335, lớn nhất 60 → 52 ms. WebKit 19, 20, 20 → 19, 19, 19 ms, cả hai đều 0/339 trên 50 ms, lớn nhất 46 → 25 ms. Lần chuyển đầu ngay khi mở Nhà vẫn có thể khựng trên CPU chậm. |
| Tài nguyên | Cuộn len dùng chung một hình vòng cho 15 sợi. Các phòng dùng chung hình học khi dựng một lượt. Bộ đệm WebGL khi xem đủ sáu phòng 312 → 256. Sau khi đóng và chờ 1,38 giây còn 144 → 88, giữ 11 texture và 3 chương trình. Đếm lệnh tạo và xóa tài nguyên, không quy đổi thành dung lượng GPU. |
| Album | Năm vòng, mỗi vòng đổi ảnh bạn và ảnh sân khấu cùng lúc 12 lần rồi đóng 1,3 giây. Từ lúc nhấn Album đến khung kế tiếp khi đã có ảnh, lần đầu 60/80 → 54/83 ms. Trung vị bốn lần mở lại 30,5/41,5 → 30,5/26,5 ms. P95 khi đổi ảnh 17–18/18–19 → 17/17–18 ms. Không có khoảng trên 50 ms trong 342/356 khoảng ở bản mới. |
| Bộ nhớ ảnh | Lần đầu mở dùng 348 bộ đệm thay cho 404. Mở lại cùng ảnh chỉ dùng 88 vì giữ tối đa 12 ảnh mèo tĩnh, tối đa 3 MiB dữ liệu RGBA thô. Sau mỗi lượt đều về 88 bộ đệm. Heap JS Chromium sau thu gom từ vòng 1 đến vòng 5 tăng 7.610 → 8.210 KiB, bản trước 7.812 → 8.566 KiB. Năm vòng chưa đủ để kết luận bộ nhớ ổn định lâu dài. |
| Mở 3D | Từ đầu tài liệu tới khi có canvas trong DOM, lượt đầu 130/94 → 127/105 ms. Trung vị 5 lượt gồm 4 lượt mở lại 57/69 → 60/105 ms. WebKit dao động 69–162 ms. Đo thêm một chuỗi 11 lượt được trung vị 56/78 ms, chưa thấy cải thiện tốc độ vào 3D. Khi tải lại liên tục, WebKit hủy 3 yêu cầu tiếng mèo đang phát. |
| Phòng chính | Vỗ tay gọi bé, đo 9,1 giây với loa, chuyển động và 6 vệt mưa. P95 18/19 → 17/18 ms, không khoảng nào trên 50 ms trong 569 khoảng mỗi trình duyệt. |
| Kiểm thử | TypeScript, build và Node 276/276 đạt. Chọn 80/368 lượt Playwright trên Chromium và WebKit, gồm cả kéo nhanh xẻng, so điểm ảnh khi còn giữ, hủy và xúc lại. Lần đầu đạt 78/80. Bài mới đã bấm thừa khi bảng Cài đặt tự mở lại sau tải trang, còn bài đi hai vòng hết 30 giây. Sửa bước kiểm tra bảng và chạy riêng 8 lượt liên quan, đạt 8/8 với cùng giới hạn thời gian. Các lượt chơi kiểm tra cả lỗi console và yêu cầu mạng. |
| Kiểm tra bổ sung | Tắt loa và chuyển động trên cả hai trình duyệt. Cùng album dùng 256 → 88 bộ đệm khi mở lại, về 256 sau khi giả lập 31 giây ở phòng chính hoặc ẩn thẻ, xác nhận phải dựng lại ảnh. Dùng đồng hồ giả lập kiểm tra giới hạn 10 phút. Chủ động chặn gói đo, bảng báo chưa tải được và vẫn vào Chơi với bé. |
| Điện thoại | Thêm nút Đo độ mượt trong Cài đặt 3D. Đo theo nhịp trình duyệt, bỏ qua thời gian thẻ bị ẩn, không ghi bản lưu hay gửi dữ liệu. Không có điện thoại kết nối để đo nhiệt độ, bộ nhớ GPU thực hay phản hồi cảm ứng. Cần thử hai phiên liên tiếp trên Safari iOS và Chrome Android trước khi bật mặc định. |

### Mở phòng 3D, đổi cảnh và đóng album · v1.78

| Kiểm tra | Kết quả so với v1.77 |
| --- | --- |
| Mở phòng | Bản build cục bộ, 390 × 844, Chromium/WebKit. Đo lại cả hai bản bằng MutationObserver từ đầu tài liệu đến khi có canvas 3D đã dựng, không tính thời gian chờ Playwright nhận ra phần tử. Lượt đầu 527/579 → 130/94 ms. Trung vị 5 lượt gồm 4 lượt mở lại 373/512 → 57/69 ms. Đây là lúc có canvas trong DOM, chưa đo lúc màn hình vật lý hiển thị. |
| Sáu phòng | Đổi 12 lần cách nhau 150 ms, giới hạn tốc độ CPU Chromium ở 1/4, WebKit bình thường. P95 28/18 → 20/20 ms, lớn nhất 53/36 → 65/30 ms. Trên 50 ms từ 1/107 và 0/111 thành 1/105 và 0/112 khoảng. Vẫn có một lần khựng trên CPU chậm. |
| Phông cảnh | Khi đang xem, giữ tối đa 6 phông thay cho 3 và tái dùng canvas cũ nhất khi đầy. Dữ liệu RGBA thô tối đa khoảng 7,12 MiB thay cho 3,56 MiB. Về phòng chính một giây, chỉ giữ một phông khoảng 1,19 MiB. Mở lại ngay sẽ hủy hẹn thu hồi. |
| Mở album | Ba bạn, bốn cảnh rạp bóng. Đổi bạn và cảnh 12 lần sau một vòng làm nóng, P95 17/20 → 18/18 ms, 0/68 và 0/71 khoảng trên 50 ms. Không tạo thêm canvas ở cả hai bản. Heap JS Chromium sau thu gom rác khi đang xem 8.885 → 8.541 KiB, sau ba vòng mở rồi đóng 9.462 → 8.305 KiB. |
| WebGL | Đếm lệnh tạo và xóa trên cả hai trình duyệt. Sau khi đóng album, số buffer/texture/program còn giữ giảm từ 404/20/6 xuống 144/11/3. Sau khi đóng Nhà từ 312/17/6 xuống 144/11/3. Đây là số đối tượng, chưa đo được dung lượng GPU thật. Không có điện thoại kết nối để đo trên Safari iOS hoặc Chrome Android. |
| Mở lại | Đo riêng trên Chromium sau 3, 6 và 9 lần mở rồi đóng album. Mỗi lần đo đều còn 144 buffer, 11 texture, 3 program và 291 nút DOM. Heap JS sau thu gom lần lượt 8.687, 9.316, 9.537 KiB rồi về 9.091 KiB sau khi chờ thêm. Chưa đủ để kết luận về tổng bộ nhớ khi chơi lâu. |
| Chạm và kéo | WebKit nhận đủ 8/8 lần vuốt ngay khi có mèo. Bật loa, chuyển động và mưa trong phòng ngày 3, vỗ tay gọi bé rồi đo 9 giây. P95 18/19 ms, 0/562 khoảng trên 50 ms mỗi trình duyệt. Game ẩn mưa khi mở bảng. Kéo xẻng 16 lượt rồi hủy và kéo lại, P95 giữ 17/17 ms, 0/353 và 0/9 khoảng trên 50 ms. Mẫu kéo WebKit quá ngắn để suy rộng. |
| MVP Orbit | Thử bản lưu riêng ngày 3. Kéo qua khay, thả hụt rồi xúc tiếp, giữ tiến độ và trừ đúng 10 xu khi xong. Không thấy vệt xanh sau khi thả. Kiểm tra lúc còn giữ xẻng bằng so sánh điểm ảnh trong Playwright. |
| Kiểm thử | Build và Node 276/276 đạt. Chọn 78/366 bài Playwright. Lượt đầu 77/78, WebKit hụt lần vuốt lông đầu tiên khi phòng đã hiện nhưng mã thao tác còn tải. Sau khi tải đồng thời cả vuốt và kéo len với phòng, đạt 78/78 trên Chromium và WebKit, không đổi thời gian chờ. Bổ sung hai tình huống kiểm tra số lần dựng phông và thu hồi bộ đệm khi đổi phòng, cùng đường về bản chính khi mất gói 3D. |
| Tải và tìm kiếm | Xem [mốc tải đầu](#mốc-đo-màn-hình-mở-đầu). Trang chính giữ tiêu đề, mô tả, ngôn ngữ vi và robots.txt, bản 3D vẫn noindex. WebKit hủy một lượt tải tiếng mèo khi chuyển trang liên tiếp. Không gặp lỗi mạng khác hay lỗi console trong phép đo. |

### Dụng cụ chăm bé, cuộn len và album · v1.77

| Kiểm tra | Kết quả so với v1.76 |
| --- | --- |
| Dọn khay | Giữ SVG đứng yên trong một lớp HTML di chuyển, bỏ bộ lọc đổ bóng khi kéo, dùng chung cho xẻng, lược, đồ ăn, nước và ống nghe. Khôi phục bề mặt cát trong phòng 3D. [Ảnh WebKit khi đang kéo](artwork/khay-cat-v177.png). Chưa tái hiện được vệt xanh ban đầu trên WebKit độc lập. Bài kiểm thử so vùng giữa khay trước và sau 7 lượt kéo khi chưa buông, không thấy thay đổi điểm ảnh trên Chromium và WebKit. |
| Đo trong game | Bản build cục bộ, 390 × 844, theo thứ tự Chromium/WebKit, một lượt mỗi trình duyệt. Bật loa và chuyển động, ngày 3 có 6 vệt mưa trong phòng. Game ẩn mưa khi mở bảng. Các khoảng đo là giữa hai lần requestAnimationFrame. So trực tiếp cùng thao tác trước và sau khi sửa. |
| Kéo xẻng | Kéo nhanh 16 lượt, hủy rồi thả. P95 giữ 17/17 ms, lớn nhất 28/20 → 21/18 ms. Trên 50 ms có 0/177 và 0/24 khoảng. Mẫu WebKit ngắn hơn Chromium. |
| Xem ảnh | Mở album có 3 bạn và 4 cảnh rạp bóng, xem một vòng trước khi đo. Đổi đồng thời bạn và cảnh 12 lượt, số canvas tạo mới từ 36 xuống 0 mỗi trình duyệt. P95 17/20 → 17/19 ms, trên 50 ms có 0/69 và 0/72 khoảng. Dùng lại lớp vẽ tạm theo canvas đích, giữ nguyên kích thước ảnh lưu. |
| Bộ nhớ | Chromium, thu gom rác trước khi đọc. Heap JS khi mở album 8.844 → 8.845 KiB. Sau ba vòng xem rồi đóng, heap JS 9.733 → 9.702 KiB, giữ 306 nút DOM và 242 bộ lắng nghe. Chưa đủ để kết luận giảm tổng bộ nhớ hay bộ nhớ GPU, chỉ xác nhận giảm số lần tạo canvas. |
| Len | Lấy vận tốc theo thời gian giữa các điểm chạm và vị trí lúc buông. Thử 30, 60, 120 và 240 mẫu/giây. Kéo 8 lượt rồi thả lăn, P95 18/19 → 17/17 ms, lớn nhất 21/20 → 26/18 ms. Trên 50 ms có 0/215 và 0/103 khoảng. |
| Gọi dậy và đi dạo | P95 18/18 → 17/19 ms, lớn nhất 20/26 → 26/25 ms. Trên 50 ms có 0/573 và 0/572 khoảng. Mở phòng tới canvas 868/908 → 861/904 ms. Xem [tải đầu và gói 3D](#mốc-đo-màn-hình-mở-đầu). |
| Quay lại | Mô phỏng pagehide/pageshow, xoay máy khi kéo bóng và vuốt ảnh. Lượt hủy không ghi điểm, nhấc lại ghi đúng một lượt. Album giữ tuần 8, đổi sang tuần 7 rồi tải lại đúng tuần 7. Chơi len rồi ngủ, ba lần rời 350 ms đều có 0 lượt vẽ khi ẩn. Khung đầu sau khi trở lại mất 3–13/7–21 ms so với 12–19/9–26 ms. Lần gọi đầu đánh thức được bé. Chưa có điện thoại kết nối để thử trực tiếp Safari iOS và Chrome Android. |
| Kiểm thử | Build đạt, Node 275 → 276 bài đạt. Playwright chọn 126 trong 362 bài. Lượt song song đạt 120/126, 6 bài Chromium bị quá thời gian hoặc hụt mốc chuyển động khi mở album, phòng 3D, đá len và vồ lông vũ. Chạy lại riêng với một worker, đạt 6/6 sau 28,2 giây, giữ nguyên các ngưỡng. Chưa xác định nguyên nhân lần hụt. Đã thử kéo đúng, hụt, hủy, xoay, tải lại, giảm chuyển động và tắt loa. |
| SEO và Best Practices | Kiểm tra tiêu đề, mô tả, ngôn ngữ vi, robots.txt và khả năng lập chỉ mục tại trang chính. Bản 3D vẫn noindex. Không ghi nhận lỗi console hay yêu cầu mạng thất bại trong các lượt đo. Đo lại trên tên miền khi phát hành. |

### Vuốt ảnh tuần, nghỉ và trở lại phòng 3D · v1.76

| Kiểm tra | Kết quả so với v1.75 |
| --- | --- |
| Ảnh từ nhà mới | Vuốt ngang hoặc dùng phím mũi tên để đổi tuần, chạm để lật. Hủy, vuốt hụt và kéo quá tuần đầu hoặc cuối đều giữ trang. Tái sử dụng tối đa ba canvas trong album của một bé. Đóng bảng hoặc đổi bé sẽ bỏ bộ nhớ đệm. Bản lưu vẫn chỉ giữ lựa chọn trang. |
| Phương pháp | Bản build cục bộ, 390 × 844, Chromium/WebKit theo thứ tự. Bật loa, chuyển động và mưa ngày thứ 3, 6 vệt trong phòng. Game ẩn mưa khi mở nhật ký. Một lượt mỗi trình duyệt trừ khi ghi khác. Đo so với v1.75 cùng kịch bản, chưa đủ mẫu để kết luận tốc độ trên điện thoại thật. |
| Lật ảnh | Mở ảnh mới nhất từ Nhật ký, đổi tuần 16 lần giữa ba ảnh và lật hai mặt mỗi lần. Lượt vẽ WebGL ngoài màn hình từ 17 xuống 3 trên cả hai trình duyệt. P95 giữa các khung trình duyệt 17/20 → 18/20 ms, trên 50 ms có 0/310 và 0/309 khoảng. Từ chạm mở tới thấy ảnh 109/101 → 125/102 ms. |
| Chơi rồi nghỉ | Dùng chung cách giữ đà cho vai, hướng quay và tư thế nằm. Sau khi kéo thả len, tắt đèn rồi gọi dậy, P95 trình duyệt và WebGL đều 18/19 ms. Trên 50 ms có 0/175 và 0/173 khoảng trình duyệt, 0/159 và 0/158 khoảng vẽ. Đây là mốc đầu cho chuỗi này. |
| Trở lại | Mô phỏng ba cặp pagehide/pageshow liên tiếp, mỗi lần rời 350 ms. Lượt vẽ WebGL khi rời trang 21–22 → 0 mỗi lần. Từ pageshow tới lần vẽ đầu 12–19/9–26 ms. Lần cuối gọi bé ngay khi trở lại, cả hai trình duyệt đều nhận thao tác. Chưa thử chuyển ứng dụng thật trên iOS và Android vì phiên chỉ có trình duyệt máy tính. |
| Đi dạo | Ngủ, gọi dậy rồi đi dạo. P95 18/20 → 18/18 ms, lớn nhất 24/29 → 20/26 ms. Trên 50 ms có 0/572 và 0/573 khoảng. Thời gian mở phòng tới canvas 868/911 → 868/908 ms. Xem [tốc độ tải](#mốc-đo-màn-hình-mở-đầu). |
| Kiểm thử | Build đạt, Node 274 → 275 bài đạt. Playwright đạt 76/76 bài đã chọn trong 358 bài, gồm memories, model, dream, rest, toys, browser. Có kiểm tra giảm chuyển động, tắt loa, kéo thả, xoay, tải lại, lỗi console và yêu cầu mạng. Trang chính có tiêu đề, mô tả, ngôn ngữ vi và robots.txt cho phép lập chỉ mục. Phòng thử vẫn noindex. Đo lại SEO và Best Practices trên tên miền khi phát hành. |

### Dáng đi và cổ mèo 3D · v1.75

| Kiểm tra | Kết quả so với v1.74 |
| --- | --- |
| Chuyển động | Hạ đầu khi bước, nối gáy với vai, giảm độ nảy của cằm và để chuông rủ xuống khi cổ nghiêng. Giữ đà khi đứng lên, đổi hướng hoặc dừng. Bước ngắn khi đi chậm và tăng sải chân theo tốc độ. [Clip minh họa](artwork/dang-di-v175.mp4) dùng mô hình trong game với đường đi đặt sẵn, 396 khung hình ở 60 hình/giây. Đo hiệu năng riêng trong game. |
| Kiểm thử | Node 272 → 274 bài đạt. Thêm thử đổi hướng ở 30, 60, 90, 120 Hz và giới hạn nhịp chạy. Build đạt. Playwright đạt 56/56 trường hợp đã chọn trên Chromium và WebKit trong các nhóm model, dream, browser, toys, skills, rest, guide. Kiểm tra thả đúng, thả hụt và hủy, va chạm với len, vỗ tay, ngủ và gọi dậy, xoay máy, tải lại, giảm chuyển động và tắt tiếng. |
| Hiệu năng | Một lượt mỗi trình duyệt theo thứ tự Chromium/WebKit, bản build cục bộ 390 × 844, ngày 3, loa và chuyển động bật, 6 vệt mưa. Gọi dậy rồi đi dạo, P95 giữa các khung trình duyệt 17/19 → 18/20 ms, lớn nhất 28/30 → 24/29 ms. Trên 50 ms có 0/574 và 0/571 khoảng. |
| Cần câu | Kéo bốn đường, P95 trình duyệt 18/17 → 17/18 ms, P95 vẽ canvas 17/17 → 17/18 ms. Trên 50 ms có 0/257 và 0/226 khoảng trình duyệt, 0/256 và 0/226 khoảng vẽ. |
| Tốc độ tải | Từ điều hướng đến canvas phòng khi ngủ 853/907 → 868/911 ms, mở lại bảng Cần câu 862/885 → 865/910 ms. Xem [tải đầu và gói 3D](#mốc-đo-màn-hình-mở-đầu). Một lượt chưa đủ để kết luận về tốc độ trên máy thật. |
| SEO và Best Practices | Trang chính có tiêu đề, mô tả, ngôn ngữ vi và robots.txt cho phép lập chỉ mục. Bản thử vẫn noindex. Không ghi nhận lỗi console hoặc yêu cầu thất bại khi thử tắt tiếng và chuyển động rồi gọi dậy, xoay ngang và tải lại. Ưu tiên sửa dáng đi trong lượt này. Chuyển phép đo lật ảnh và thử chuyển ứng dụng sang v1.76. Chưa có iOS và Android thật, cần thử lại trên thiết bị và tên miền trước phát hành. |

### Dáng ngủ, sân khấu và ảnh lưu · v1.74

| Kiểm tra | Kết quả so với v1.73 |
| --- | --- |
| Dáng ngủ | [Ảnh từ Chromium](artwork/ngu-v174.png). Hạ vai, kéo hai chân trước về phía cằm, thu chân sau và đặt đuôi dọc theo hông. Nhịp thở tập trung ở lưng. Không thêm lưới hay vòng lặp hoạt ảnh. Kiểm tra bố cục dọc và ngang. |
| Cảnh và ảnh | Dùng chung phông cho rạp bóng và ảnh sân khấu, ngày hội và ảnh sinh nhật. Giữ hình rối dạng bóng cắt để khớp đích. Cải thiện ảnh ngoài hiên, ảnh tuần, bạn bè, Vá, vườn và hoa đăng. Giữ kích thước tệp PNG khi xuất và bản lưu riêng của 3D. Phông dựng sẵn, một số chi tiết và giao diện vẫn giữ nét pixel. |
| Kiểm thử | Node giữ 272/272. Playwright có 146 trường hợp khác nhau đã đạt trong 354 trường hợp trên Chromium và WebKit. Đợt đầu đạt 105/106. Bài xoay vòng chỉ thấy 3 lần vẽ trong 12 khung trên Chromium khi chạy song song. Chạy lại từng trình duyệt với cùng ngưỡng, đạt 2/2. Đợt tiếp đạt 58/58, có 18 trường hợp lặp. Chưa xác định nguyên nhân lần hụt. Đã thử kéo đúng, hụt và hủy, bàn phím, xoay màn hình, tải lại, giảm chuyển động, tắt tiếng và lưu ảnh. |
| Hiệu năng | Một lượt mỗi trình duyệt, bản build cục bộ 390 × 844, ngày 3, loa và chuyển động bật, 6 vệt mưa. Các cặp số theo thứ tự Chromium/WebKit. Từ ngủ đến khi gọi dậy và đi dạo, P95 trình duyệt 18/17 → 17/19 ms, lớn nhất 33/26 → 28/30 ms. Số khoảng trên 50 ms là 0/574 và 0/571. |
| Cần câu | Kéo bốn đường. P95 trình duyệt 18/19 → 18/17 ms. P95 vẽ lại canvas 17–18/19–20 → 17/17 ms. Cả hai phép đo có 0/251 và 0/224 khoảng trên 50 ms. |
| Tốc độ tải | Từ điều hướng đến khi thấy canvas phòng bé ngủ 896/927 → 853/907 ms. Mở lại bảng Cần câu 850–861/901–907 → 862/885 ms. [Tải đầu và gói 3D](#mốc-đo-màn-hình-mở-đầu) đo riêng. Chưa đủ mẫu để kết luận tốc độ thay đổi trên máy thật. |
| SEO và Best Practices | Kiểm tra tiêu đề, ngôn ngữ, mô tả, robots.txt, noindex bản thử, lỗi console và yêu cầu mạng. Xem kết quả Lighthouse bên dưới. Chưa có thiết bị iOS và Android thật trong phiên này. Kiểm tra lại trên máy thật và tên miền khi phát hành. |

### Gọi bé dậy, dáng đi và cảnh 3D · v1.73

| Kiểm tra | Kết quả so với v1.72 |
| --- | --- |
| Phạm vi | Node 269 → 272, đạt 272/272. Playwright có 162 trường hợp khác nhau đã đạt trên Chromium và WebKit trong tổng số 350. Đợt đầu đạt 121/122. Lần đo động tác giả vờ ngủ trên Chromium không ổn định khi so hai ảnh. Sau khi điều khiển đồng hồ và đo vị trí tai, cả hai trình duyệt đều qua. Hai đợt sau đạt 34/34 và 14/14, có lặp lại một số bài. Build và kiểm tra khoảng trắng đạt. |
| Thao tác | Gọi dậy bằng nút, chạm bé hoặc dùng bàn phím. Giữ ngày và số sao khi ngủ lại. Phân biệt ngủ thật với bài tập. Kiểm tra kéo đúng, hụt, hủy, xoay ngang, tải lại, giảm chuyển động, tắt tiếng và tải ảnh nhóm. Kiểm tra thêm vườn, thuyền, dọn sàn, quà, sáu ca làm và quầy bánh. |
| Cách đo | Build cục bộ 390 × 844, ngày 3, bật chuyển động, loa và 6 vệt mưa. Các cặp số theo thứ tự Chromium/WebKit. P95 là khoảng cách giữa hai khung hình, càng nhỏ càng tốt. |
| Gọi bé dậy | Khi khởi tạo âm thanh lần đầu, Chromium có 1/572 khoảng trên 50 ms, dài nhất 123 ms. Chuyển tiếng chào sang lúc bấm gọi. Lần đo cuối từ trước khi gọi đến khi bé đi dạo, hai trình duyệt đều yêu cầu meow.mp3, P95 18/17 ms, dài nhất 33/26 ms, mỗi bên 0/572 khoảng trên 50 ms. Đây là nhịp trình duyệt, chưa đo thời gian tới lúc nghe được tiếng trên máy thật. |
| Cần câu | Khôi phục trò chơi và kéo 4 đường trong mỗi lượt. V1.72 có P95 trình duyệt 18/17 ms và canvas 17/17 ms. Hai lượt mới có P95 trình duyệt 18/19 ms và canvas 18/20 rồi 17/19 ms. Tổng số khoảng trên 50 ms ở trình duyệt là 0/506 và 0/446, trên canvas là 0/505 và 0/446. Theo dõi mức tăng 2–3 ms trên WebKit bằng máy thật. |
| Tốc độ tải | Từ điều hướng đến khi thấy bảng Cần câu 862/909 ms → 861/907 và 850/901 ms. Canvas phòng 3D khi ngủ xuất hiện sau 896/927 ms. [Tải đầu, tải 3D và Lighthouse](#mốc-đo-màn-hình-mở-đầu) đo riêng. |
| SEO và Best Practices | Lighthouse trang chính giữ 100 ở cả hai mục trên điện thoại mô phỏng và máy tính. Kiểm tra tiêu đề, mô tả, ngôn ngữ, robots.txt và noindex của bản 3D. Các bài trình duyệt kiểm tra lỗi console, lỗi trang, HTTP và yêu cầu mạng thất bại trong lúc chơi. Sau khi đo chuyển động, chỉnh riêng hình ca bột cho quầy bánh và xem lại ảnh chụp trên Chromium. |
| Phạm vi 3D | Cảnh tĩnh dựng trước, ghép mèo và đạo cụ từ bộ dựng 3D. Trang chính vẫn là pixel. Giao diện, tranh truyện, hình rối bóng và một số ảnh lưu vẫn dùng nét pixel. Chưa thử trên iOS, Android thật hoặc tên miền phát hành. |

### Sáu trò chơi · v1.72

| Kiểm tra | Kết quả so với v1.71 |
| --- | --- |
| Phạm vi | Node từ 266 lên 269 bài, đều đạt. Playwright đạt 58/58 lượt liên quan trên Chromium và WebKit, chưa chạy đủ 336 lượt. Thử chơi hai hướng, kéo và thả, hụt, hủy kéo len, xoay máy, tải lại, giảm chuyển động, tắt loa và dự phòng pixel. Kiểm tra thêm trên cả hai trình duyệt, hủy kéo trả bóng về và giữ 0 điểm. |
| Cách đo | Một lượt trước và một lượt sau trên mỗi trình duyệt, bản build cục bộ 390 × 844, ngày 3, bật loa, chuyển động và 6 vệt mưa. Khôi phục Cần câu mèo 3D, kéo 4 đường qua lại, đo cả nhịp trình duyệt và thời điểm canvas đồ chơi thực sự được vẽ lại. Số mẫu giữa hai trình duyệt khác nhau do tốc độ gửi sự kiện chuột. |
| Hiệu năng | P95 khoảng khung trình duyệt Chromium/WebKit 18/19 → 18/17 ms, số khoảng trên 50 ms 0/297 → 0/296. P95 giữa các lần vẽ đồ chơi 17/29 → 17/17 ms, số khoảng trên 50 ms 0/271 → 0/294. Thời gian vẽ lại dài nhất WebKit 30 → 18 ms. |
| Tốc độ tải | Từ điều hướng đến lúc Playwright thấy bảng trò chơi 3D 894/892 → 862/909 ms. Mốc này khác phép đo mở phòng chính. [Trang chính](#mốc-đo-màn-hình-mở-đầu) tăng 2 byte. Cần đo lặp trên thiết bị thật để xác nhận. |
| SEO và Best Practices | Giữ 100/100 cả hai nhóm trên trang chính, không có cảnh báo Lighthouse. Kiểm tra lại tiêu đề, mô tả, ngôn ngữ, robots.txt và noindex hai trang thử. Chưa đo tên miền phát hành. |

### Bảng khám phá và Khoảnh khắc · v1.71

| Kiểm tra | Kết quả |
| --- | --- |
| Phạm vi | Node 266/266 như v1.70. Playwright đạt 56/56 lượt trong các nhóm moments, model, yarn, memories và skills trên Chromium và WebKit. Chưa chạy toàn bộ 334 lượt. Đã thử kéo, hủy, xoay máy, tải lại, phím Enter, treo ảnh, thiếu WebGL, giảm chuyển động và tắt loa. Kiểm tra riêng cây cào, kéo 11 px thì dấu chân đi 11 px, kéo hết mở được ảnh trên cả hai trình duyệt. |
| Độ mượt | Một lượt mỗi trình duyệt trên bản build cục bộ 390 × 844, ngày 3, bật loa, chuyển động và sáu vệt mưa. Trong ba lần lăn bóng sau khi mở, P95 khung hình Chromium/WebKit là 18/18 ms, 0/350 khoảng trên 50 ms. P95 giữa hai lần vẽ bé là 17/18 ms, 0/358 khoảng trên 50 ms. v1.70 đo bài Xoay ở 18/18 ms, chưa đo riêng bóng len. |
| Mở bảng | Đo từ click đến khung trình duyệt tiếp theo sau khung đầu thấy canvas bé. Trong v1.71, trước và sau khi chuyển bảng bằng React transition, Chromium từ 362 xuống 67 ms, WebKit từ 376 xuống 68 ms. Không gộp thời gian mở vào số đo lăn bóng. |
| Tải 3D | Thời điểm Playwright nhận thấy canvas phòng chính từ 835/838 lên 873/923 ms so với v1.70. Mã cảnh mới tải cùng bản thử. Cần đo lặp trên điện thoại thật để tách chi phí khởi tạo WebGL và thời gian chờ của công cụ. |
| Trang chính | Xem [mốc đo màn hình mở đầu](#mốc-đo-màn-hình-mở-đầu). Dung lượng +69 byte, điểm hiệu năng, khả năng tiếp cận, SEO và Best Practices giữ 100. Không thấy lỗi ứng dụng trong các bài đã chạy. |

### Chuyển phòng và bài Xoay vòng · v1.70

| Kiểm tra | So với v1.69 |
| --- | --- |
| Kiểm thử | Node 265 → 266 bài, đều đạt. Playwright chạy lại ba nhóm model, skills và house, đạt 42/42 lượt trên Chromium và WebKit. Có thử kéo đúng, hụt, hủy, xoay màn hình, tải lại, dự phòng pixel, tắt âm thanh và giảm chuyển động. Chưa chạy trọn bộ 330 lượt. |
| Cách đo | Bản build cục bộ, Chromium và WebKit mô phỏng 390 × 844, DPR 1, ngày 3, loa và chuyển động bật, 6 vệt mưa. Mỗi lượt mở Nhà sau khi thấy canvas phòng chính 1,2 giây, đi qua sáu phòng rồi quay về, cách nhau 660 ms. Đo một lượt trước sửa và ba lượt sau sửa. Không tính thời gian ghi clip. |
| Mở Nhà | Từ sự kiện click tới hai khung hình trình duyệt sau khi vẽ nền đầu tiên, mốc cũ 58/75 ms, trung vị mới 42/55 ms. Riêng thời gian tới khi vẽ nền từ 26/29 xuống 15/15 ms. Phông các phòng kế tiếp vẽ sau 1–5 ms khi đã chuẩn bị. Đây là thời gian cục bộ, chưa tính mạng di động. |
| Độ mượt | P95 khoảng khung hình khi mở và đổi phòng, Chromium 17 → 18–19 ms, WebKit 18 → 18–20 ms. Số khoảng trên 50 ms lần lượt 0/384 → 0/1.141 và 1/374 → 1/1.125. WebKit có một lần 85 ms khi mở Nhà, lúc đó mốc hai khung hình lên 116 ms. P95 giữa hai lần vẽ mèo từ 17/18 lên 18/18–20 ms, 0/1.814 khoảng trên 50 ms. |
| Xoay | Trước đây bài tập đổi tư thế mỗi 90 ms. Nay khi diễn lại, P95 khung hình 18/18 ms, 0/231 khoảng trên 50 ms. P95 giữa hai lần vẽ mô hình cũng 18/18 ms, 0/189 khoảng trên 50 ms. |
| Tốc độ tải | Từ điều hướng đến phát hiện canvas 3D, mốc v1.69 ghi 827/844 ms, đo lại trước sửa 875/872 ms, trung vị mới 835/838 ms. [Trang mở đầu](#mốc-đo-màn-hình-mở-đầu) tăng 41 byte, không tải Three.js. Mã DayHouse tải khi vào Nhà, 6,00 kB gzip. |
| SEO và Best Practices | Lighthouse giữ 100 cả bốn nhóm trên trang chính, không có cảnh báo. HTML có tiêu đề, mô tả và ngôn ngữ vi. Trang chính cho lập chỉ mục, hai trang thử noindex. robots.txt trả 200 text/plain. Không thấy lỗi console hoặc yêu cầu mạng thất bại trong các lượt đo. |
| Phạm vi | Bản cục bộ, chưa đo trên điện thoại thật hay tên miền phát hành vì chưa có thiết bị và chưa triển khai. Kiểm tra lại lúc chạm mở ngay khi vừa vào game, máy nóng và khi đổi ứng dụng. |

### Sáu phòng và chuyển động trong bảng · v1.69

| Kiểm tra | Kết quả so với v1.68 |
| --- | --- |
| Tương tác | Node giữ 265/265. Hai nhóm Playwright đạt 42/42 và 42/42, có 8 lượt trùng. Bao gồm vuốt, kéo trúng, kéo hụt, hủy, xoay, tải lại, đóng bảng, giảm chuyển động và WebGL dự phòng. Chưa chạy lại tất cả bài kiểm thử trình duyệt. |
| Hình mèo trong bảng | Trước đây, P95 giữa hai lần vẽ mèo trong Phòng khách khoảng 300/296 ms trên Chromium/WebKit. Nay 18/18 ms, 0/568 khoảng trên 50 ms. Bảng ăn đạt 18/19 ms, 0/320. Đếm các lần vẽ thật trên canvas, tách khỏi nhịp trình duyệt. Chromium đo lại bằng bản đầy đủ, lần đầu dùng headless shell nên tốc độ máy không hoàn toàn tương đương. |
| Độ mượt | 390 × 844 mô phỏng, DPR 1, ngày 3, bật loa và chuyển động. Sáu vệt mưa ngoài phòng chính. Khi vuốt, đi dạo và gọi về, P95 18/18 ms, 0/845 khoảng trên 50 ms. Lần trước 17,5/18 ms, 0/1.121, có thêm thao tác thả len. Khi mở và xem Phòng khách 18/18 ms, 0/576, bảng ăn 18/19 ms, 0/326. Mưa tạm dừng sau khi mở bảng. |
| Tải 3D | Một lượt cục bộ từ điều hướng đến lúc phát hiện canvas ở Chromium/WebKit từ 817/825 lên 827/844 ms. Không tải Three.js trên trang chính. [Mốc đo trang chính](#mốc-đo-màn-hình-mở-đầu). |
| Chuyển phòng | Sau khi cố định bảng, thử lại trên Chromium và WebKit đều đạt. Chromium 1110 × 705, DPR 1,5, vị trí nút Phòng sau giữ y = 97,69 px ở cả sáu phòng. P95 khung hình 18 ms, 1/225 khoảng trên 50 ms (54 ms), P95 vẽ mèo 17 ms. Một lượt riêng vừa chơi vừa chụp màn hình trước khi cố định bảng có khoảng 189 ms. |
| SEO và Best Practices | Lighthouse trang chính giữ 100 cả bốn mục, sáu lượt không có cảnh báo. Trang chính có ngôn ngữ vi, tiêu đề và mô tả. Phòng thử noindex. robots.txt trả text/plain 200. Không có lỗi console hoặc yêu cầu thất bại trong lượt đo. Khi tắt loa và chuyển động, ảnh mèo đứng yên và không tải MP3. |
| Phạm vi | Bản build cục bộ. Đã thử hai mèo tam thể trong bữa trưa. Còn kiểm tra trên iOS và Android thật, đo nhiệt máy khi chơi lâu và kiểm tra lại trên tên miền phát hành. |

### Cuộn len và trò chơi 3D · v1.68

| Kiểm tra | Kết quả so với v1.67.2 |
| --- | --- |
| Tương tác | Node 262 → 265/265, kiểm tra bước vật lý ở 30, 60 và 120 Hz, bật biên, cú đá và các thước sau khi tải lại. Playwright 322/322 trên Chromium và WebKit. Sau khi thêm bài Chuyền bóng và cập nhật đạo cụ, chạy lại nhóm 3D, đồ chơi, bóng len và bữa ăn đạt 28/28. TypeScript, Prettier và build đạt. |
| Hiệu năng | Màn hình 390 × 844 mô phỏng, loa, sáu vệt mưa, chuyển động và sóng bật. Thả bóng, bé đi dạo đá bóng, gọi về và vuốt. P95 khoảng giữa các lần gọi requestAnimationFrame ở DPR 1 giữ 17,5/18 ms trên Chromium/WebKit. Không có khoảng trên 50 ms trong 1.121 mẫu, lần trước 0/1.016 khi chưa đá bóng. |
| Kéo ba lần | P95 ở DPR 3 từ 18,8/18 xuống 17,5/18 ms, 0/642 khoảng trên 50 ms so với 0/616. Bản pixel DPR 1 giữ 17,6/18 ms, 0/583 so với 0/582. |
| Tải | Một lượt từ điều hướng đến canvas 3D, có bản lưu. Chromium/WebKit DPR 1 từ 815/823 thành 817/825 ms. DPR 3 từ 842/821 thành 828/828 ms. Trang chính không tải Three.js. Khi chạm trong phép đo phòng, chỉ ghi nhận thêm meow.mp3. Tắt tiếng và chuyển động thì không tải tiếng mèo. [Mốc tải đầu](#mốc-đo-màn-hình-mở-đầu). |
| SEO và Best Practices | Lighthouse 100 → 100 cho cả hai, Accessibility 100. Không có cảnh báo trong sáu lượt. HTML tiếng Việt đủ tiêu đề và mô tả, /robots.txt trả text/plain 200, phòng thử noindex. Không có lỗi console hoặc yêu cầu thất bại trong lúc đo. |
| Phạm vi | Trình duyệt mô phỏng trên bản build cục bộ. Chưa đo trên máy thật hoặc tên miền phát hành. Cần thử iOS và Android, nhiệt máy khi chơi lâu, kiểm tra lại bốn mục khi phát hành. |

### Đi dạo, vuốt lông và vỗ tay · v1.67.2

| Kiểm tra | Kết quả so với v1.67.1 |
| --- | --- |
| Luật và tương tác | Node.js 261 → 262/262. Playwright 315/318 khi chạy bốn tiến trình cùng lúc quay hình. Hai bài 3D trên Chromium và một bài thuyền giấy trên WebKit quá hạn. Chạy lại cả hai nhóm với hai tiến trình đạt 18/18. Kiểm tra 30, 60 và 120 Hz, rê chuột, chạm, vuốt, hủy, phím, thả bóng, xoay, tải lại, mất WebGL và giảm chuyển động. TypeScript, Prettier và build đạt. |
| Hiệu năng | 390 × 844 mô phỏng, bật loa, sáu vệt mưa và chuyển động. Khoảng cách giữa các lần gọi requestAnimationFrame ở DPR 1 khi bé tự đi dạo, được gọi rồi vuốt có P95 Chromium/WebKit 17,5/18 ms, 0/1.016 khoảng trên 50 ms, dài nhất 20 ms. Lượt trước đi đến giỏ và về là 17,3/18 ms, 1/1.252 khoảng trên 50 ms. Hai tình huống khác nhau, lần này không đếm lệnh WebGL. |
| Kéo bóng ba lần | P95 3D DPR 3 từ 21,9/18 xuống 18,8/18 ms, 0/616 khoảng trên 50 ms so với 0/681. Lần trước khi bỏ bộ đếm WebGL, Chromium đạt 18,7 ms. Bản pixel DPR 1 hiện đạt 17,6/18 ms, 0/582 khoảng trên 50 ms. |
| Tốc độ tải | Đo từ lúc điều hướng đến khi thấy canvas, một lần mỗi cấu hình có bản lưu. Chromium/WebKit DPR 1 từ 849/875 về 815/823 ms, DPR 3 từ 841/830 thành 842/821 ms. Bản pixel không yêu cầu Three.js. Sau chạm chỉ ghi nhận yêu cầu meow.mp3, tắt âm và chuyển động thì không tải tiếng mèo. Xem [mốc tải đầu](#mốc-đo-màn-hình-mở-đầu). |
| SEO và Best Practices | Lighthouse trang chính giữ 100 cả bốn mục trong sáu lượt. Tiêu đề và mô tả tiếng Việt, lang=vi, robots.txt trả 200 text/plain, noindex riêng cho phòng thử. Không có cảnh báo Lighthouse, lỗi console, yêu cầu hỏng hay HTTP lỗi trong lượt đo. |
| Phạm vi | Bản build cục bộ, chưa đo trên điện thoại thật hay tên miền phát hành. Đã kiểm tra hủy vuốt khi đang ở ngoài thảm bằng cảm ứng mô phỏng 360 × 760. Cần thử nhiệt máy, thời gian đáp tiếng gọi và độ mượt trên iOS và Android. |

### Dáng đi và ánh sáng phòng 3D · v1.67.1

| Kiểm tra | Kết quả so với v1.67 |
| --- | --- |
| Luật và tương tác | Node.js 257 → 261/261. Playwright 312/312 trên Chromium và WebKit, sau đó chạy lại nhóm phòng 3D đạt 8/8 gồm hai lượt mới kiểm tra bật giảm chuyển động giữa bước đi và mở khung ảnh trên máy tính bảng. TypeScript, Prettier cho các tệp mã đã sửa và build đạt. Kiểm tra nhịp bước ở 30, 60, 120 Hz, đổi hướng, nắm, thả, hủy, xoay và tải lại. |
| Bố cục | 16 kích thước × 2 trình duyệt như đợt trước. Đã sửa vùng chạm khung ảnh ở 768 × 1.024. Đã mở đủ chín bộ lông trên cả hai trình duyệt. |
| Hiệu năng | Đo khoảng giữa các lần gọi requestAnimationFrame ở 390 × 844, sáu vệt mưa, thước nước, loa và chuyển động bật. Ba lần kéo thả bóng, P95 Chromium/WebKit ở DPR 1 từ 17,4/18 lên 17,7/18 ms. Có 3/584 khoảng trên 50 ms, trước là 0/587. DPR 3 từ 17,6/18 lên 21,9/18 ms, 0/681 so với 0/610. Khi bé tới giỏ và quay lại, P95 17,3/18 ms, 1/1.252 khoảng trên 50 ms. Cả bốn lần khựng đều trên Chromium, dài nhất 83,2 ms. Lượt này có đếm lệnh vẽ WebGL. |
| Đo lại Chromium | Không đếm lệnh WebGL, cùng cách đo như v1.67. P95 khi kéo bóng ở DPR 1 là 17,5 ms và ở DPR 3 là 18,7 ms. Đi tới giỏ rồi quay lại đạt 17,4 ms. Không có khoảng trên 50 ms trong 1.287 mẫu. Tải nền trên máy thay đổi giữa các lượt. |
| Tải máy | Trước khi bổ sung giảm độ phân giải, một lượt Chromium DPR 3 khi máy chạy nhiều tiến trình khác có P95 117,9 ms và 193/210 khoảng trên 50 ms. Bản mới hạ độ phân giải phần chuyển động nếu hơn 1/4 số khung vượt 20 ms trong cửa sổ tối thiểu 900 ms và 12 khung. Khi cố ý làm trễ vòng vẽ, chiều ngang bộ đệm giảm từ 683 xuống 390 điểm ảnh trong khi chiều rộng hiển thị giữ nguyên 390 px. Không tái tạo được đúng tải CPU trên để so sánh trực tiếp. |
| Tốc độ tải | [Trang chính](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, TBT 0 ms. Three.js chỉ được tải trong bản thử. Từ khi điều hướng tới khi thấy canvas 3D, mỗi trường hợp một lượt có bản lưu, Chromium/WebKit ở DPR 1 từ 825/837 thành 849/875 ms, DPR 3 từ 832/842 thành 841/830 ms. |
| SEO và Best Practices | Trang chính 100 → 100 cho cả hai, Accessibility 100, sáu lượt không có cảnh báo Lighthouse. Giữ tiêu đề, mô tả tiếng Việt, robots.txt và noindex riêng cho bản thử. Không có lỗi console hoặc phản hồi HTTP lỗi khi đo. Tắt tiếng và chuyển động thì không tải tiếng mèo, không có lệnh vẽ WebGL trong khoảng quan sát sau khi phòng ổn định. |
| Phạm vi | Bản build cục bộ trên trình duyệt mô phỏng. Chưa thử điện thoại thật. Cần đo trên iOS, Android, kiểm tra nhiệt máy và đo bốn mục trên tên miền khi phát hành. |

### Bé tìm chỗ nghỉ và phòng 3D · v1.67

| Kiểm tra | Kết quả so với v1.66 |
| --- | --- |
| Luật chơi và thao tác | Node.js 256 → 257/257, Playwright 306 → 312/312. TypeScript, Prettier cho tệp mã đã sửa và build đạt. Chạy lại 6/6 bài liên quan sau khi chỉnh tư thế và thêm kiểm tra mất WebGL. Đã thử thao tác chạm, phím, kéo, thả hụt, hủy, xoay, tải lại, giữ lịch khám và tách tiến độ 3D. |
| Bố cục | 16 kích thước × Chromium và WebKit. Tâm các nút kiểm tra đều nhận đúng thao tác sau khi xử lý vùng chạm của giỏ ở chiều rộng 360 và 390 px. Đợt trước đo 128 tổ hợp trong các cảnh khác. |
| Hiệu năng | 390 × 844 mô phỏng, bật loa, sáu vệt mưa, thước nước và chuyển động. Kéo thả bóng ba lần mỗi lượt. P95 Chromium/WebKit bản pixel 17,6/18 → 17,5/18 ms, 0/585 khoảng trên 50 ms. Phòng 3D ở DPR 1 đạt 17,4/18 ms, 0/587. DPR 3 với canvas giới hạn 683 × 1.477 đạt 17,6/18 ms, 0/610. Đây là khoảng cách giữa các lần gọi requestAnimationFrame. Một lượt thăm dò trên Chromium khi chạy đồng thời bộ kiểm thử có 1/84 khoảng trên 50 ms (79,6 ms). Các số đo chính chạy riêng. |
| Tốc độ tải | [Trang chính](#mốc-đo-màn-hình-mở-đầu) Performance 100 → 100, tải đầu +1,93%. Đã xác nhận không yêu cầu Three.js khi vào phòng pixel. Từ lúc điều hướng đến khi thấy canvas 3D trên máy cục bộ mất 825/837 ms ở DPR 1 và 832/842 ms ở DPR 3, mỗi trường hợp một lượt có sẵn bản lưu. Đây là lần đo 3D đầu tiên. |
| SEO | Trang chính 100 → 100, tiêu đề và mô tả tiếng Việt giữ nguyên. Đã xác nhận trang thử 3D dùng `noindex`, robots.txt trả 200. |
| Best Practices | Trang chính 100 → 100, Accessibility 100. Khi có bảng che hoặc giảm chuyển động, số lệnh WebGL drawElements đo trong 450 ms giảm từ 1.647 xuống 0, trở về 1.647 khi bật lại trên cả hai trình duyệt. Không gặp lỗi JavaScript hay phản hồi HTTP lỗi trong phép đo này. |
| Phạm vi | Các điểm Lighthouse chỉ dành cho trang chính. Chưa có thiết bị thật hoặc bản triển khai cho lần đo này. Cần đo lại trên iOS, Android và tên miền phát hành. |

### Bé dẫn đường · v1.66

| Kiểm tra | Kết quả so với v1.65 |
| --- | --- |
| Luật chơi và thao tác | Node.js 254 → 256/256, Playwright 296 → 306/306 trên Chromium và WebKit. TypeScript, định dạng và build đạt. Bé tìm tô khi đến bữa phụ, chờ thay nước, rồi rủ chơi nếu còn muốn. Đã thử chạm, bàn phím, nắm khi bóng lăn, thả hụt, Escape, xoay, tải lại, đẩy lá, kéo tay áo, bật giảm chuyển động giữa lượt và ẩn trang giữa bước đi. Lượt tự động không thêm vào lịch sử. |
| Bố cục | Bản trước thử 448 tổ hợp với các cảnh chăm và rạp. Lần này thử riêng 4 trạng thái (tô đỏ, tô xanh, bóng lăn tới bạn, tắt chuyển động) × 16 kích thước × 2 trình duyệt. Sau khi tách thảm khỏi vùng chạm của tô và tính chiều cao tối thiểu của nút làm thêm, cả 128 tổ hợp đều đạt. Kiểm tra khoảng cách của tô, bóng và chân bảng cùng tâm vùng chạm của mèo, tô, đồ chơi, cửa sổ, Nhà, Cho ăn và Làm thêm. |
| Hiệu năng khi chơi | 390 × 844 mô phỏng, loa bật, sáu vệt mưa ở cửa sổ, thước nước và chuyển động. P95 Chromium/WebKit lúc hất bóng từ 18,3/19 xuống 17,6/18 ms. Bé tới tô 17,5/18 ms, chuyền bóng và bắt lại 17,6/18 ms. Số khoảng trên 50 ms từ 0/1.852 sang 0/1.965 với nhóm thao tác mới. Khoảng dài nhất 27,6 ms. |
| Tốc độ tải | [Mốc đo mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, TBT 0 ms. FCP và LCP điện thoại 751,4 → 751,8 ms, máy tính 201,5 → 202,4 ms. Tải đầu 135.121 → 135.244 byte (+123 byte). JS gzip phòng chính từ 37,64 lên 38,36 kB. Lần chạm đầu trên màn mở đầu tải tiếng mèo và mưa. Không thêm tệp ảnh hay thư viện khi chơi. |
| SEO | 100 → 100. Trang chính có tiêu đề, mô tả tiếng Việt và ngôn ngữ vi, cho phép lập chỉ mục. `/robots.txt` trả 200 text/plain, không chặn. `/?kiemtra=1` có 70 → 72 cảnh và vẫn giữ noindex. |
| Best Practices | 100 → 100. Accessibility 100, sáu lượt Lighthouse không cảnh báo. Không ghi nhận lỗi console, HTTP hoặc mạng khi thử. Khi tắt tiếng và chuyển động, cả hai trình duyệt không tải MP3 và không chạy hoạt ảnh trong phòng. |
| Phạm vi | Bản build cục bộ. Cần thử nắm bóng đang lăn và quay lại giữa bữa trên Safari iOS và Chrome Android thật. Đo lại bốn mục trên tên miền khi phát hành. |

### Nhìn bé, đoán ý và Bưu thiếp sau buổi diễn · v1.64.1–v1.65

| Kiểm tra | Kết quả so với v1.64 |
| --- | --- |
| Luật chơi và thao tác | Node.js 249 → 254/254, Playwright 288 → 296/296 trên Chromium và WebKit sau khi sửa vùng chạm cửa sổ và phép so ảnh canvas trong bài thử. TypeScript, định dạng và build đạt. Kiểm tra mức Bụng giữa hai bữa, khi vận động và sau bữa ba. Điểm chăm và quà vẫn giữ nguyên. Ảnh theo từng bé, giữ màu lông, phụ kiện, đèn và Vá, tải PNG 1440 × 1056. Đã thử phím, chạm, kéo, thả hụt, hủy, xoay, tắt hiệu ứng và tải lại. |
| Bố cục | Mốc trước thử 288 tổ hợp ở rạp. Bản cuối thử 14 trạng thái phòng chính, rạp và bưu thiếp × 16 kích thước × 2 trình duyệt = 448 tổ hợp. Không tràn ngang, không chồng nhãn và số, các tâm vùng chạm được kiểm tra đều bấm được. Đã thu gọn phần đầu ở 320 × 568, dịch lời nhắn tránh cửa sổ và phong bì trên màn ngang thấp, kể cả 740 × 360. |
| Hiệu năng khi chơi | 390 × 844 mô phỏng, loa và chuyển động bật, ngày mưa. P95 Chromium/WebKit khi hất bóng 17,4/18 → 18,3/19 ms, khi bé đang đói và dính bụi 18,5/19 ms. Phòng có sáu vệt mưa và sóng nước, cả hai dừng khi mở bảng. Căn bóng thỏ 17,5/18 → 18,6/18 ms, diễn cùng Vá 18,6/18 → 18,3/19 ms. Chọn cảnh, lưu và tải ảnh 18,1/19 ms. Khoảng trên 50 ms từ 1/1.105 sang 0/1.852, lần này có thêm cảnh chăm bé và bưu thiếp. Khoảng dài nhất 49 ms lúc thử in trên WebKit. |
| Tải sau lần chạm | JS gzip của phòng chính 36,89 → 37,64 kB. Tệp riêng của màn in bưu thiếp gồm 1,93 kB JS và 0,38 kB CSS. Tranh rối dùng chung với sân khấu. Khi tắt tiếng và chuyển động, phòng chính trên cả hai trình duyệt không tải MP3 hoặc mã rạp, đèn và bưu thiếp, không có hoạt ảnh đang chạy. |
| Tốc độ tải | [Mốc đo màn hình mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, TBT 0 ms, CLS 0,001. FCP và LCP điện thoại 757,7 → 751,4 ms, máy tính 207,2 → 201,5 ms. Tải đầu 133.827 → 135.121 byte (+1.294 byte, 0,97%). |
| SEO | 100 → 100. Trang chính có tiêu đề, mô tả tiếng Việt, ngôn ngữ vi, cho phép lập chỉ mục. `/robots.txt` trả về 200 text/plain và không chặn. Trang `/?kiemtra=1` tăng từ 67 lên 70 cảnh, giữ noindex. |
| Best Practices | 100 → 100. Accessibility 100 ở cả sáu lượt Lighthouse, không có cảnh báo. Bộ thử theo dõi lỗi console, HTTP và yêu cầu mạng thất bại khi chơi. Ba cảnh kiểm tra mới dùng dữ liệu riêng và giữ nguyên bản lưu chính. |
| Phạm vi | Mô phỏng trên bản build cục bộ. Cần thử trên Safari iOS và Chrome Android thật, nhất là khi đổi ứng dụng lúc đến bữa, quay lại và tải ảnh. Đo lại trên tên miền công khai khi phát hành. |

### Rạp bóng tí hon · v1.61–v1.64

| Kiểm tra | Kết quả so với v1.60 |
| --- | --- |
| Luật chơi và giao diện | Node.js 245 → 249/249. Playwright 280 → 288/288 trên Chromium và WebKit. Sau khi thêm đường tắt từ lều và xử lý nắm lại que đang trở về, chạy lại 32/32 ca Rạp bóng, Nhà và Chìa khóa thứ ba đều đạt. TypeScript và build đạt. Hai kết thúc, hai vị trí thảm của Vá, hai đèn kết hợp với cả hai quà của Mực ở 320 × 568 trên cả hai trình duyệt. Đã thử đổi bé, sang ngày, tải lại và diễn lại, không nhận lặp dấu chân. |
| Bố cục và điều khiển | 9 trạng thái × 16 kích thước × 2 trình duyệt = 288 tổ hợp ở rạp, từ 320 × 568 đến 1440 × 900, gồm cả 568 × 320. Không tràn ngang, tâm các nút bấm không bị che. Đã bỏ chuyển cảnh trượt làm que lệch tay. Thử kéo, thả hụt, hủy bằng Escape và pointercancel, ngón thứ hai, xoay máy, phím, chạm và giảm chuyển động. Chromium cảm ứng 320 × 568 giữ nguyên cảnh khi hủy và thả hụt, chỉ sang bước mới khi khớp. |
| Hiệu năng khi chơi | Điện thoại mô phỏng 390 × 844, loa và chuyển động bật, ngày mưa. Đo khoảng cách giữa các lần vẽ bằng requestAnimationFrame. P95 Chromium/WebKit khi hất bóng giữ 17,4/18 ms với sáu vệt mưa. Khi mở bảng, game tạm ngừng mưa phía sau. Kéo thỏ 17,5/18 ms, kéo bóng Vá 18,6/18 ms. Số khoảng trên 50 ms từ 0/1.340 ở v1.60 sang 1/1.105 ở lượt này với các thao tác khác nhau. WebKit có một khoảng 246 ms ở cảnh Vá. Đo lại đúng cảnh ấy ba lần mỗi trình duyệt, có 0/901 khoảng trên 50 ms, dài nhất 21,9 ms. Chưa xác định nguyên nhân lần khựng, cần thử lại trên iPhone. |
| Tải khi chơi | JS gzip phòng chính 36,74 → 36,89 kB, Nhà 5,83 → 5,86 kB. Trước khi mở rạp chưa tải ShadowStage. Vào rạp tải thêm 6,32 kB JS và 0,84 kB CSS, đến khi chọn đèn mới cần thêm 0,64 kB JS. Khi tắt âm thanh và chuyển động, mở rạp không tải MP3, không có hoạt ảnh đang chạy trên cả hai trình duyệt. |
| Tốc độ tải | Lighthouse 13.9.1, ba lượt mỗi cấu hình. [Mốc đo mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, trung vị TBT 0 ms và CLS 0,001. FCP và LCP điện thoại 752,8 → 757,7 ms, máy tính 203,7 → 207,2 ms. Tải đầu 133.701 → 133.827 byte (+126 byte). |
| SEO | 100 → 100. Đã sửa mô tả tiếng Việt để giới thiệu vở diễn cùng bé. Trang chính có tiêu đề và ngôn ngữ vi, cho phép lập chỉ mục. `/robots.txt` trả 200 text/plain, không chặn. Trang `/?kiemtra=1` giữ noindex. |
| Best Practices | 100 → 100. Accessibility 100. Sáu lượt Lighthouse không có cảnh báo. Trên mỗi trình duyệt, số cảnh thử đã mở tăng từ 65 lên 67/67 ở 360 × 640. Đối chiếu sau từng cảnh, bản lưu chính giữ nguyên. Không ghi nhận lỗi console hay yêu cầu mạng lỗi trong các luồng này. |
| Phạm vi | Bản build cục bộ với dữ liệu mô phỏng. Cần [đo trên thiết bị và tên miền phát hành](#khi-có-thiết-bị-và-tên-miền-phát-hành) để kiểm tra cảm ứng, âm thanh khi quay lại từ ứng dụng khác và tốc độ mạng thực. |

### Một chỗ trên thảm · v1.53–v1.60

| Kiểm tra | Kết quả so với v1.52 |
| --- | --- |
| Luật chơi và giao diện | Node.js 241 → 245/245. Playwright 268 → 280 tình huống. Lượt toàn bộ qua 277/280. Hai ca kéo vải phát hiện lệch hình do canvas 36 px trong nút 50 px, một ca chờ mở thư thuyền giấy ở WebKit quá hạn. Sau khi cho hình phủ đúng vùng chạm, chạy lại 32/32 ca của Vá, làm thêm và thuyền giấy đều đạt, gồm cả ba ca trên. TypeScript và build đạt. Ba nhánh gặp Vá × hai chỗ đặt thảm, nhà đủ hai bạn, hết ca, tạm nghỉ, đổi phụ kiện, chuyển nhà, mở lại Album và tải PNG 1440 × 1032. |
| Bố cục và điều khiển | So với 320 tổ hợp trước, lần này thử 12 trạng thái × 16 kích thước × 2 trình duyệt = 384. Không tràn ngang, không có nút bị che ở tâm. Bản chơi thử qua ngày 29 → 30 và 119 → 120 rồi tải lại đúng bước đặt bát. Bản chính giữ nguyên. Sửa trùng tên lớp phòng chính, góc xoay chiếc bát và hàng nút ca làm ở 320 × 568. Thử kéo đúng, hụt, hủy, nắm lại giữa đường, xoay máy, phím, giảm chuyển động và tải lại. |
| Hiệu năng khi chơi | Điện thoại mô phỏng 390 × 844, loa và chuyển động bật, ngày mưa. P95 Chromium/WebKit khi kéo giấy 17,6/18 → 17,4/18 ms, hất bóng 17,5/18 → 17,4/18 ms. Sau khi chỉnh hình bám theo tay, nới len 17,5/18 và ghép vải 17,4/18 ms. Trên 50 ms có 0/608 → 0/1.340 khoảng. Ngoài phòng có 6 vệt mưa. Game tạm dừng mưa phía sau khi bảng mở. |
| Tải khi chơi | JS gzip từ Vite của phòng chính 36,10 → 36,74 kB, Nhà 5,61 → 5,83 kB. WeaveRoom 4,83 kB JS và 1,15 kB CSS, RugArt 2,64 kB JS. Mở cuộn giấy với loa và chuyển động tắt không tải hai mô-đun này, không tải MP3 và không có hoạt ảnh đang chạy trên cả hai trình duyệt. |
| Tốc độ tải | Lighthouse 13.9.1, 3 lượt mỗi cấu hình, [mốc đo mở đầu](#mốc-đo-màn-hình-mở-đầu). So với lần đo lại v1.52, FCP và LCP điện thoại 751,5 → 752,8 ms, máy tính 201,7 → 203,7 ms. Tải đầu 133.308 → 133.701 byte. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | 100 → 100, tiêu đề và mô tả tiếng Việt, ngôn ngữ vi, trang chính cho phép lập chỉ mục. Trang đo có 65 cảnh, noindex. `/robots.txt` trả 200 text/plain và không chặn. |
| Best Practices | 100 → 100, Accessibility 100, sáu lượt Lighthouse không cảnh báo. Không ghi nhận lỗi console hay mạng trong các luồng thử. Đã mở 65/65 cảnh thử ở 360 × 640 trên mỗi trình duyệt và đối chiếu bản lưu chính sau từng lần mở. Bản chính giữ nguyên. |
| Phạm vi | Đo trên bản build ở máy cục bộ. Chưa có thiết bị thật hay phép đo tên miền phát hành. Tiếp tục theo [danh sách thiết bị](#khi-có-thiết-bị-và-tên-miền-phát-hành). |

**Mở Nhà** · Dựng lại v1.52 từ `0445ed0` và so xen kẽ với bản mới. Cùng [phương pháp trước](#đo-trước-v153), 9 phiên mới cho mỗi tổ hợp bản × trình duyệt × loa, tổng 144 lần mở. Đo từ click đến khung có cuộn giấy, trung vị tính bằng ms. WebKit chạy lại theo từng nhóm bốn phiên sau khi Playwright ngắt lần đo đầu.

| Trình duyệt | Lần đầu bật loa | Lần đầu tắt loa | Mở lại bật loa | Mở lại tắt loa |
| --- | ---: | ---: | ---: | ---: |
| Chromium | 50,6 → 29,9 | 30,6 → 30,2 | 31,5 → 31,8 | 31,9 → 31,7 |
| WebKit | 28 → 28 | 15 → 17 | 14 → 14 | 15 → 14 |

Trong giây đầu sau click khi bật loa, P95 Chromium 17,3 → 17,3 ms, WebKit 18 → 18 ms. Chromium vẫn có một khoảng trên 50 ms ở mỗi bản, dài nhất 83 → 50,1 ms. WebKit không có khoảng trên 50 ms. Lợi ích đo được tập trung ở lần mở đầu trên Chromium khi có tiếng. Giữ đường phát âm thanh từ thao tác người dùng trên WebKit và Chrome iOS.

### Lần trước · Chơi trên thảm và Tiếng chuông ngoài hiên

| Kiểm tra | Kết quả v1.45–v1.52 so với v1.44 |
| --- | --- |
| Luật chơi và giao diện | Node.js 233 → 241/241. Playwright 250 → 268/268, mỗi trình duyệt 134 lượt. Sau khi tối ưu mở Nhà, kiểm tra lại 54/54 lượt trên hai trình duyệt, gồm nhấn rồi trượt ra ngoài và kiểm tra gói JS chỉ tải khi cần. Thử cả hai kết thúc truyện chìa khóa với 32 chuỗi lựa chọn mỗi nhánh, kiểm tra đủ ba kết thúc mới. Tải lại khi chăm bé, đi giao thư, gói quà và nối dây. Kiểm tra quà không nhận trùng, tải ảnh PNG 1440 × 1032 và xem lại trong Album. TypeScript, build, Prettier và `git diff --check` đều đạt. |
| Thao tác | 224 → 320 tổ hợp, lần này 10 cảnh × 16 kích thước × 2 trình duyệt. Không tràn ngang, giữa các nút bấm được. Đưa bóng lên trên vùng trong suốt của mèo lúc chạy ra đón. Thử với chuột, chạm mô phỏng, phím mũi tên, kéo đúng, thả hụt, hủy, bắt lại khi lăn, nắm món bé tha tới, xoay ngang và tải lại. |
| Tải khi chơi | JS gzip từ Vite cho phòng chính 32,96 → 36,10 kB và DayHouse 5,32 → 5,61 kB. HouseStage tách phần vẽ, tổng HouseStage và houseArt là 12,82 kB so với HouseStage 12,11 kB trước đó. PorchHub 3,54 kB JS + 0,48 kB CSS, StreetArt 5,86 kB JS. Hai phần này dùng chung mã sinh hoạt với các màn khác. Mở cuộn giấy không tải PorchHub, StreetArt hoặc Everyday. |
| Hiệu năng | Mèo tam thể ngày 10, 390 × 844, loa, chuyển động và 6 vệt mưa ở cửa sổ. Cảnh nền tạm dừng khi mở bảng. Hai lượt mỗi trình duyệt. P95 cao nhất Chromium/WebKit khi hất bóng và hủy 17,0/18 ms, nhặt và giao thư 17,4/18 ms, gỡ và thả diều 17,4/18 ms. Có 0/1.765 khoảng trên 50 ms, lớn nhất 33 ms. Bản trước đo thao tác khác, P95 tối đa 17,6/18 ms, 0/1.927 khoảng trên 50 ms. |
| Mở Nhà | Đo từ click đến khung có bảng trên Chromium/WebKit. Tải song song phòng và hoạt động đã lưu ngay khi nhấn. Mở hiên trước và sau tối ưu, trung vị ba lần 63,6/43 → 30,1/43 ms. Cuộn giấy v1.44 → v1.52, trung vị ba lần 31,6/28 → 48,5/28 ms. Đo thêm sáu lần, trung vị cả chín lần 48,5/25 ms, dao động 22,1–67,8/18–56 ms. Cảnh này trên Chromium vẫn chậm hơn mốc trước, cần đo lại trên điện thoại với lần chạm đầu bật âm thanh. |
| Tốc độ tải | JS gzip màn mở đầu 96,42 → 97,18 kB. Tổng tải 132.481 → 133.308 byte (+827 byte, khoảng 0,62%). Trung vị FCP và LCP điện thoại mô phỏng 751,8 → 754,4 ms, máy tính 203,1 → 203,8 ms. Performance 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Tiêu đề Mèo Ơi! • Game nuôi mèo, mô tả 146 ký tự, ngôn ngữ vi, trang chính cho phép lập chỉ mục. Trang đo noindex, 55 → 61 cảnh. Cả hai trình duyệt nhận /robots.txt trả 200 text/plain, không chặn đường dẫn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không có cảnh báo. Mở 61/61 cảnh ở 360 × 640 trên từng trình duyệt, bản lưu chính giữ nguyên. Không có lỗi trang, lỗi console hay yêu cầu mạng thất bại trong các luồng kiểm thử đạt. Khi tắt loa không tải MP3 lúc mở phòng. Khi tắt chuyển động trong game hoặc giảm chuyển động của hệ thống, không có hoạt ảnh đang chạy sau khi gom thư. |

### Lần trước · Bé hôm nay và Chiếc chìa khóa thứ ba

| Kiểm tra | Kết quả v1.37–v1.44 so với v1.36 |
| --- | --- |
| Luật chơi và giao diện | Node.js 224 → 233/233. Playwright 238 → 250 lượt khác nhau trên Chromium và WebKit. Hai lần chạy trọn bộ 248 lượt đều đạt. Sau khi thêm bài kiểm tra ngửi đồ và ăn ké, chạy lại 34/34 lượt của Nhà, hàng xóm và sinh hoạt, gồm hai lượt mới. Sau khi chỉnh vị trí Mây, kiểm tra lại 12/12 lượt sinh hoạt. TypeScript, build, Prettier và `git diff --check` đều đạt. Kiểm tra ba lối vào truyện, mỗi lối 16 cách chọn. Thử tải lại khi đang gói quà, làm hòa và tra chìa. Kiểm tra nâng cấp sổ ca, chống nhận lương trùng và không cộng điểm lần hai khi chơi lại. |
| Thao tác | 224/224 tổ hợp, 7 trạng thái × 16 kích thước × 2 trình duyệt. Không tràn ngang hoặc mất điểm chạm giữa nút. Bản trước đo 288 tổ hợp khác. Thử kéo đúng, hụt, hủy bằng Escape, điều chỉnh bằng phím mũi tên, xoay sang 568 × 320 rồi tải lại. Sửa nền vuông của đích thả chìa khóa, dáng gối chung và vị trí của Mây trên thảm. |
| Tải khi chơi | JS gzip phòng chính 32,16 → 32,96 kB. DayHouse 4,74 → 5,32 kB, HouseStage 11,72 → 12,11 kB. Phần sinh hoạt mới tải khi cần, thêm 8,64 kB JS và 1,27 kB CSS gzip. Khi đã đặt đồ, phòng tải HouseGuests và HouseStage để vẽ chúng. |
| Hiệu năng | Mèo tam thể ngày 10, 390 × 844, loa, chuyển động và 6 vệt mưa ở cửa sổ. Cảnh sau bảng tạm dừng như trước. Hai lượt mỗi trình duyệt. P95 cao nhất Chromium/WebKit khi lăn len trên sàn và thả hụt 17,5/18 ms, dỗ bé 17,4/18 ms, chơi đôi 17,6/18 ms. Có 0/1.927 khoảng trên 50 ms, lớn nhất 31,1 ms. Bản trước đo các thao tác khác, P95 tối đa 17,8/18 ms, 0/1.678 khoảng trên 50 ms. |
| Mở Nhà | Trung vị ba lần từ lúc bấm tới khung có bảng Nhà, Chromium/WebKit. Cảnh cuộn giấy 30,1/30 → 31,6/28 ms, không tải Everyday. Sắp xếp với hai món đã đặt 28,2/44 ms, bản trước chưa có cảnh này. |
| Tốc độ tải | JS gzip màn đầu 95,02 → 96,42 kB. Dung lượng tải đầu 131.069 → 132.481 byte (+1.412 byte, khoảng 1,08%). Trung vị FCP và LCP điện thoại mô phỏng 752,4 → 751,8 ms, máy tính 204,6 → 203,1 ms. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Trang chính có tiêu đề, mô tả, ngôn ngữ vi và cho phép lập chỉ mục. Trang thử noindex, 49 → 55 cảnh. Trên cả hai trình duyệt, /robots.txt trả 200, text/plain và không chặn đường dẫn. |
| Best Practices | Giữ 100, sáu lượt Lighthouse không có cảnh báo. Mở 55/55 cảnh thử trên từng trình duyệt ở 360 × 640, bản lưu chính giữ nguyên. Thử sáu cảnh mới và bấm Kết quả bằng cảm ứng mô phỏng. Không thấy lỗi trang, console hay yêu cầu mạng thất bại trong bộ kiểm thử đạt. Khi tắt loa không tải MP3, tắt chuyển động trong game hoặc bật giảm chuyển động của hệ thống đều không có hoạt ảnh đang chạy khi thử Chơi đôi. |

### Lần trước · Nhà của bé và Căn cứ bí mật

| Kiểm tra | Kết quả v1.29–v1.36 so với v1.28 |
| --- | --- |
| Luật chơi và giao diện | Node.js 215 → 224/224. Playwright 226 → 238/238, 119 tình huống trên mỗi trình duyệt Chromium và WebKit. TypeScript, build, Prettier trên mã đã sửa và `git diff --check` đều đạt. Thử bản lưu cũ, phần nhà có dữ liệu lỗi, chơi muộn, tám nhánh lựa chọn cuối, ba kết thúc, chuyển ngày và đón bé khác. Giải mã ảnh tải xuống ở cả hai trình duyệt, đủ 1440 × 1008 và không có lỗ trong nền sau khi vẽ mèo. |
| Thao tác | Lần trước 192 tổ hợp. Lần này 288/288 tổ hợp trong Nhà không tràn ngang hoặc mất điểm chạm giữa nút, 9 trạng thái × 16 kích thước × 2 trình duyệt. Thả hụt rồi kéo lại khi giấy còn đang quay về, hủy bằng Escape, xoay 320 × 568 sang 568 × 320, thả đúng và tải lại. Đã sửa vùng chạm của lều và bạn cùng nhà bị tủ và mèo chính che. Kiểm tra lại cả ba điểm trên Chromium ở 360 × 640, 390 × 844, 568 × 320 và 1280 × 720. |
| Hiệu năng | Mèo tam thể ngày 10, 390 × 844, bật loa và chuyển động, 6 vệt mưa ở cửa sổ, cảnh sau bảng tạm dừng như trước. Hai lượt mỗi trình duyệt. P95 cao nhất Chromium/WebKit khi lăn và kéo ngược cuộn giấy 17,6/18 ms, vuốt đổi phòng 17,8/18 ms, mang khăn 17,5/18 ms, dựng mái và kê gối 17,6/18 ms. Không có khoảng trên 50 ms trong 1.678 khoảng, lớn nhất 28,6 ms. V1.28 kéo dụng cụ 17,4/18 ms, vồ cá 20,2/18 ms, 0/2.332 khoảng trên 50 ms. Các thao tác khác nhau. |
| Phòng chính | Khi đã dựng lều và đón hai bạn, bật loa, mưa và chuyển động. Sau lúc bé ra chào, P95 Chromium/WebKit 17,5/18 ms trên 371 khoảng, lớn nhất 19 ms. Không có khoảng trên 50 ms. Bản trước chưa có cảnh ba bé. |
| Tải khi chơi | Đo từ sự kiện bấm đầu tiên tới khung có bảng Nhà ở cảnh cuộn giấy, trung vị ba lần mở mới là 30,1 ms trên Chromium và 30 ms trên WebKit. Bản trước chưa có Nhà, mở Nhật ký là 26,9/31 ms. Phòng chính tăng từ 31,63 lên 32,16 kB JS gzip. Khi chưa đón bạn, dựng lều hay gặp trò nghịch, phòng không tải gói Nhà. Khi mở Nhà tải thêm DayHouse 4,74 kB và HouseStage 11,72 kB JS gzip cùng 2,42 kB CSS gzip. |
| Tốc độ tải | JS gzip màn đầu 93,90 → 95,02 kB. Dung lượng tải đầu 129.877 → 131.069 byte (+1.192 byte, khoảng 0,92%). Trung vị FCP và LCP điện thoại mô phỏng 753,4 → 752,4 ms, máy tính 201,6 → 204,6 ms. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Trang chính có tiêu đề, mô tả, ngôn ngữ vi và cho phép lập chỉ mục. Trang thử noindex, 44 → 49 cảnh. Chromium và WebKit nhận /robots.txt mã 200, text/plain, không chặn đường dẫn. |
| Best Practices | Giữ 100, sáu lượt Lighthouse không có cảnh báo. Mở 49/49 cảnh thử trên từng trình duyệt ở 360 × 640, bản lưu chính giữ nguyên. Với các bảng cũ có nút Kết quả ở bên ngoài, đóng bảng trước khi chạm. Cả năm cảnh Nhà dùng nút trong bảng. Không thấy lỗi trang, console hay yêu cầu mạng thất bại trong bộ kiểm thử đạt. Tắt loa không tải MP3. Tắt chuyển động trong game hoặc trên thiết bị đều dừng hoạt ảnh. Đã thử lăn giấy, chuyển phòng và tắm khi thiết bị yêu cầu giảm chuyển động. |

### Lần trước · Nghe tim, chăm sau khám và cá giấy

| Kiểm tra | Kết quả v1.28 |
| --- | --- |
| Luật chơi và giao diện | Node.js 209 → 215/215, Playwright 216 → 226/226, 113 tình huống mỗi trình duyệt. TypeScript, build, Prettier trên mã đã sửa và `git diff --check` đều đạt. Thử hai tên cá, cả hai kết thư, thư đến muộn, lượt chơi dở và ngày mới sau khám. Mở 44/44 cảnh thử trên từng trình duyệt ở 360 × 640, bản lưu chính không thay đổi. Đã sửa đồng hồ 15 giây vẫn chạy khi chờ tải phòng khám và việc lưu chậm khi mở Nhật ký rồi rời trang ngay. |
| Thao tác | 160 → 192/192 lượt kiểm tra tràn ngang và vùng chạm ở 16 kích thước, 6 trạng thái, 2 trình duyệt. Chromium mô phỏng cảm ứng 320 × 568, kéo ngược, hủy và xoay ngang 568 × 320 đều trả ống nghe về chỗ cũ. Thả đúng mới nghe tim, viện phí không đổi. Khi kéo túi hạt quay lại chỗ cũ không mất xu. Chạm cá khi xoay ngang, tạm dừng rồi tải lại giữ điểm. Cả hai trình duyệt đều chơi hết lượt 20 giây, giữ kỷ lục 3 điểm, mở bữa thứ hai và nhận thư ở ngày mẫu 12, 15, 17. |
| Hiệu năng | Mèo tam thể ngày mưa thứ 10, 390 × 844, bật loa và chuyển động. Mưa ở cửa sổ tạm dừng khi mở bảng chăm sóc, 6 vệt mưa khi vồ cá. Hai lượt cho mỗi trình duyệt. P95 cao nhất Chromium/WebKit khi kéo ống nghe 17,4/18 ms, rót nước và đổ hạt 17,4/18 ms, vồ cá 20,2/18 ms. Không có khoảng trên 50 ms trong 2.332 khoảng, lớn nhất 28,9 ms. Ở v1.27, đua thuyền là 17,5/18 ms. Hai trò có khối lượng vẽ khác nhau. |
| Chuyển động | Bỏ qua khung mèo giống nhau. Mô phỏng 60 giây không chạm, không tiếng kêu, 600 nhịp cập nhật. Bé bình thường cần vẽ 494 lần thay vì 600, bé đang ốm cần 327 lần. Khi kéo, vị trí đích được đo lúc nhấc dụng cụ. |
| Tải khi chơi | Cùng cách đo 3 lần mở mới từ sự kiện bấm đến khung đầu, trung vị Chromium/WebKit. Trước và sau khi sửa cách mở danh sách trò chơi trong v1.28 là 315,6/314 → 32,6/17 ms, khi chạy cùng bộ kiểm thử. Nhật ký khi loa đã khởi động, đo riêng trước và sau khi tách thao tác ghi bản lưu khỏi bước hiển thị, 315,3/314 → 30,4/28 ms. Đo riêng trên bản cuối, nếu lần chạm đầu tiên mở Nhật ký thì mất 26,9/31 ms. Mở Sức khỏe 31,7/14 ms, Mang bữa tới 31/14 ms, danh sách trò chơi 31,3/16 ms. V1.27 đo mở thuyền từ Nhật ký 31,6/29 ms, chưa đo mở Nhật ký từ phòng. |
| Tốc độ tải | Gói JS gzip phòng 41,75 → 31,63 kB (giảm 24,2%). Nhật ký 12,43 kB tải riêng. Phòng khám tải JS 1,61 kB và dùng chung gói dụng cụ 4,26 kB. JS màn đầu 93,43 → 93,90 kB. Lần tải đầu tăng 471 byte. Trung vị FCP và LCP điện thoại mô phỏng 753,3 → 753,4 ms, máy tính 202,6 → 201,6 ms. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Trang chính có tiêu đề, mô tả, ngôn ngữ vi và cho phép lập chỉ mục. Trang thử noindex, 41 → 44 cảnh. Chromium và WebKit nhận /robots.txt mã 200, text/plain, không chặn đường dẫn. |
| Best Practices | Giữ 100, sáu lượt Lighthouse không có cảnh báo. Không thấy lỗi trang, console hoặc yêu cầu mạng thất bại trong lượt kiểm thử đạt. Trên hai trình duyệt, mỗi lần nghe tim phát ba nhịp đôi khi Web Audio đang chạy. Chạm lần nữa hoặc đóng bảng ngắt âm cũ. Tắt loa không tạo nhịp hoặc tải MP3. Giảm chuyển động trong game hoặc thiết bị dừng hoạt ảnh ống nghe và trái tim. |

### Lần trước · Thuyền giấy, đua thuyền và hoa đăng

| Kiểm tra | Kết quả chung v1.25–v1.27 |
| --- | --- |
| Luật chơi và giao diện | Node.js 204 → 209/209. Playwright 210 → 216/216, 108 tình huống mỗi trình duyệt, 4 tiến trình. Sau khi chỉnh kích thước chậu và nhận biết vuốt ngược, chạy lại 6/6 lượt của ba cảnh. TypeScript, build, Prettier trên mã đã sửa và `git diff --check` đều đạt. Thử hai nội dung thư, giữ tiến độ qua ngày, đua lại, đổi mèo, mở thư trong Album và giải mã tệp PNG 1536 × 1152. |
| Thao tác | 160/160 lượt kiểm tra vùng chạm và tràn khung, 16 kích thước × 5 trạng thái × 2 trình duyệt. Trên Chromium mô phỏng cảm ứng 320 × 568, thả hụt, hủy và xoay sang 568 × 320 đều giữ thuyền trên ghế. Sau khi thả đúng, vuốt ngược giữ mốc 1, vuốt đúng đến 24, hủy và tải lại vẫn ở 24. Escape hủy kéo ngay cả khi WebKit giữ tiêu điểm ở tiêu đề. |
| Hiệu năng | Tam thể ngày mưa thứ 10, 390 × 844, bật loa và chuyển động, 6 vệt mưa khi thả và đua thuyền. Đo hai lượt trên mỗi trình duyệt. P95 lớn nhất Chromium/WebKit khi thả thuyền và vuốt nước 17,4/18 ms, đua 17,5/18 ms, thả đèn đến khi hiện ảnh 17,5/18 ms. Không có khoảng nào trên 50 ms trong 2.376 khoảng đo. Ở v1.24, trượt tô là 17,9/18 ms. |
| Tải khi chơi | Trung vị 3 lượt từ chạm đến khung đầu trên Chromium/WebKit. Từ Nhật ký sang thả thuyền 31,6/29 ms, mở thư 15/14 ms, mở cuộc đua 32,8/14 ms, mở đêm hoa đăng 32,4/14 ms. V1.24 mở bữa trưa mất 32,1/27 ms. Không tải các gói thuyền khi chỉ mở Nhật ký. Mở thuyền lần đầu tải thêm 8,50 kB JS và 2,09 kB CSS gzip cho cả hành trình. |
| Tốc độ tải màn đầu | JS gzip màn đầu 92,98 → 93,43 kB, phòng 41,31 → 41,75 kB. [Tải đầu](#mốc-đo-màn-hình-mở-đầu) tăng 442 byte. FCP và LCP điện thoại mô phỏng 753,1 → 753,3 ms, máy tính giữ 202,6 ms. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Trang chính có tiêu đề, mô tả, ngôn ngữ vi và cho phép lập chỉ mục. Trang thử có noindex, từ 38 lên 41 cảnh. Chromium và WebKit nhận /robots.txt mã 200, text/plain, không chặn đường dẫn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không cảnh báo. Không thấy lỗi trang, console hay yêu cầu mạng thất bại khi chơi. Khi tắt loa, hai trình duyệt không tải MP3. Tắt chuyển động trong game hoặc chọn giảm chuyển động trên thiết bị đều dừng hoạt ảnh phao và thuyền. |

### Lần trước · Bữa trưa bên cửa sổ

| Kiểm tra | Kết quả v1.24 |
| --- | --- |
| Luật chơi và giao diện | Node.js 200 → 204/204. Playwright 204 → 210/210, 105 tình huống mỗi trình duyệt, 4 tiến trình. TypeScript, build, Prettier trên mã đã sửa và `git diff --check` đều đạt. Mời Mực từ ngày 7 sau khi biết món tủ và ăn uống đủ ở bữa phụ. Kiểm tra cả hai kết thúc, qua ngày, bé ngủ hoặc ốm, bản cũ, dữ liệu lỗi, bản thử và đổi mèo. Không cộng lặp kỷ niệm, không thay đổi xu, bữa, dấu chân hay giờ ăn kế tiếp. |
| Thao tác | 160/160 lượt kiểm tra vùng chạm và tràn khung, 16 kích thước × 5 trạng thái × 2 trình duyệt. Chromium mô phỏng chạm ở 320 × 568. Tô đang ở 50% vẫn giữ nguyên vị và vị trí khi thả hụt, hủy, xoay ngang 568 × 320 và tải lại. Trượt tiếp tới 100% ghi đúng kết thúc. Thử đổi hướng, bàn phím, nút Đẩy tô, Trở lại, xem từ Nhật ký và Kết quả trong cảnh mẫu. |
| Hiệu năng | Ngày mưa thứ 10, Tam thể, 390 × 844, bật loa, chuyển động và 6 vệt mưa trong cảnh. P95 Chromium/WebKit khi trượt tô và đổi hướng tối đa 17,9/18 ms qua hai lượt. Cụng trán 19,4/18 ms, đổi tô 17,4/18 ms. Không có khoảng trên 50 ms trong 538/423 mẫu, dài nhất 26,5/37 ms. v1.23 kéo muỗng ở bữa phụ đạt 17,2/19 ms. |
| Tải khi chơi | Trung vị 3 lần mở mới từ chạm đến khung đầu Chromium/WebKit. Mở bữa phụ 31/25 ms, v1.23 là 60,7/27 ms. Chạm Mời Mực mất 32,1/27 ms. Chỉ lúc đó mới tải thêm Lunch 3,92 kB JS và 1,94 kB CSS gzip. Dùng lại mèo, tô, túi hạt và tiếng sột soạt, không thêm tệp âm thanh. |
| Tốc độ tải màn đầu | JS gzip màn đầu 92,87 → 92,98 kB, phòng 40,99 → 41,31 kB. [Tải đầu](#mốc-đo-màn-hình-mở-đầu) tăng 120 byte. FCP và LCP trên điện thoại mô phỏng 752,1 → 753,1 ms, máy tính 202,2 → 202,6 ms. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Trang chính có tiêu đề, mô tả, ngôn ngữ vi và cho phép lập chỉ mục. Trang thử có noindex, từ 37 lên 38 cảnh. Chromium và WebKit nhận /robots.txt mã 200, text/plain, không chặn đường dẫn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không cảnh báo. Không thấy lỗi console, trang hay mạng lúc chơi. Tắt loa không tải MP3. Khi tắt chuyển động trong game hoặc giảm chuyển động trên thiết bị, cả hai trình duyệt không chạy hoạt ảnh trong cảnh. Cần đo lại trên máy thật và tên miền phát hành. |

### Lần trước · Món tủ của bé

| Kiểm tra | Kết quả v1.23 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 196 lên 200/200. Playwright từ 198 lên 204/204, 102 tình huống trên mỗi trình duyệt Chromium và WebKit. Tương thích với bữa cũ chưa có vị. Bản thử, mèo mới và mèo trong Album giữ sở thích riêng. Không tính thêm xu, dấu chân hoặc bữa cho thao tác đổi ý và chạm lặp. |
| Món tủ của bé | Chọn vị, tải lại, ăn nhanh, lặp một vị qua ngày, thử vị thứ hai, chọn lại vị mặc định, đi từ Nhật ký sang bữa phụ và ngược lại. Thử cả 9 màu lông và hai kiểu tô trên hai trình duyệt. Kiểm tra 16 kích thước × 5 trạng thái × 2 trình duyệt đạt 160/160 về vùng chạm và tràn khung. Mô phỏng chạm trên Chromium 320 × 568, hủy kéo, thả vào tô nước rồi xoay sang 568 × 320 vẫn giữ vị đã chọn. Chỉ thả đúng tô đỏ mới ghi nhận lần nếm. |
| Hiệu năng | Ngày mưa thứ 3, Tam thể, 390 × 844, bật loa và chuyển động. Trong bản chơi, mưa ở cửa sổ tạm dừng khi mở bảng. P95 Chromium/WebKit khi chọn vị 17,7/19 ms, kéo muỗng 17,2/19 ms, kéo bình 17,9/19 ms, khi về phòng nhìn mưa 16,9/19 ms. Không có khoảng trên 50 ms trong 581/480 mẫu, lớn nhất 27,1/21 ms. v1.22 kéo túi hạt 17,5/17 ms, bình 17,3/18 ms. |
| Thử thêm khi có tải | Trong một lượt mô phỏng riêng, giữ cả 6 vệt mưa gốc chạy khi mở bữa phụ. P95 chọn vị 17,2/19 ms, kéo muỗng 17,1/18 ms và bình 17/18 ms. Không có khoảng trên 50 ms trong 467/385 mẫu. Khi đo thử song song với cả bộ Playwright trước đó, Chromium có một khoảng 57,1 ms lúc chọn túi. Các số đo chính ở trên chạy riêng. |
| Tốc độ mở bữa ăn | Từ sự kiện chạm đến khung hình có dụng cụ, trung vị 3 lần mở mới cho mỗi bữa trên Chromium/WebKit. Bữa đầu 34,1/24 ms, bữa phụ 60,7/27 ms. Lần mở bữa phụ khi đo độ mượt ở trên là 23,2/27 ms. v1.22 ghi một lần mở Giờ ăn 27,6/13 ms. Cần đo thêm lần chạm đầu trên thiết bị thật. CareTools JS/CSS gzip từ 3,59/2,23 lên 3,83/2,25 kB. Chỉ mở bữa phụ mới tải thêm Snack 2,75/1,67 kB. Tiếng túi hạt tạo bằng Web Audio. |
| Tốc độ tải màn đầu | JS gzip màn đầu 92,77 → 92,87 kB, phòng 40,71 → 40,99 kB. [Tải đầu](#mốc-đo-màn-hình-mở-đầu) tăng 97 byte. FCP và LCP trên điện thoại mô phỏng 753,0 → 752,1 ms, máy tính 204,5 → 202,2 ms. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Trang chính có tiêu đề, mô tả, ngôn ngữ vi và cho phép lập chỉ mục. Trang thử có noindex, từ 36 lên 37 cảnh. Cả hai trình duyệt nhận /robots.txt mã 200, text/plain, không chặn đường dẫn. |
| Best Practices | Giữ 100. Không có cảnh báo Lighthouse, lỗi console, trang hoặc mạng khi đo. Tắt loa không tải MP3 hoặc phát tiếng mở túi. Đã sửa hiệu ứng hạt và nước còn rơi khi giảm chuyển động. Xác nhận không còn hoạt ảnh ở cả hai chế độ giảm chuyển động trên Chromium và WebKit. Sau khi sửa, chạy lại 28/28 lượt chơi liên quan, kiểm tra TypeScript, build, Prettier và Git. Chưa thử trên máy thật hay Vercel. |

### Lần trước · Ba bữa cùng bé và Vệt nắng trên thảm

| Kiểm tra | Kết quả v1.22 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 190 lên 196/196. Playwright từ 190 lên 198/198, 99 tình huống mỗi trình duyệt, 4 tiến trình. TypeScript, build, Prettier trên mã vừa sửa và `git diff --check` đều đạt. |
| Ba bữa cùng bé | Thử ba bữa liên tiếp sau hai lượt lăn bóng, uống trước, tải lại khi đang ăn, trở về đúng lúc đến bữa, chưa đủ xu, nhờ trông và ngủ khi còn thiếu nước ở bữa phụ. Chỉ tính chi phí, dấu chân và ngày chăm một lần. Bản cũ giữ trạng thái hai tô. |
| Vệt nắng trên thảm | Thử đổi hướng, thả hụt, hủy, tải lại, đổi trời, đóng mở, giảm chuyển động và bàn phím. Chromium mô phỏng cảm ứng ở 320 × 568, hủy kéo trở về 0%, xoay ngang 568 × 320 rồi mở tới 100%. Kiểm tra 16 kích thước × 5 trạng thái hai cảnh × 2 trình duyệt, đạt 160/160 về vùng chạm và tràn khung. |
| Hiệu năng | Ngày mưa thứ 3, Tam thể, 390 × 844, loa và chuyển động bật. Đo lại khi di chuyển từng bước cách nhau ít nhất 16 ms vì kéo nhanh liên tiếp trên WebKit chỉ lấy được 5 khoảng cho rèm. P95 Chromium/WebKit khi kéo nước 17,3/18 ms, hạt 17,5/17 ms, rèm 17,3/18 ms. Bé đón mưa 17,3/18 ms, nằm sưởi 17,6/18 ms. Không có khoảng trên 50 ms trong 849/666 mẫu, dài nhất 19 ms. v1.21 kéo khăn và gối đạt tối đa 19 ms ở cảnh khác. |
| Tải khi chơi | Lần mở đầu ở lượt đo trên, từ chạm đến khung đầu của Giờ ăn là 27,6/13 ms, Kéo rèm 32,7/16 ms. So với 32,4/15 ms của Góc nghỉ ở bản trước. Tải riêng CareTools 3,59 kB JS và 2,23 kB CSS gzip, Curtain 3,29 kB JS và 1,41 kB CSS gzip. Cảnh rèm dùng chung BeddingArt 0,81 kB và DecorArt 2,00 kB. |
| Tốc độ tải màn đầu | JS gzip màn đầu 92,07 → 92,77 kB, phòng 40,30 → 40,71 kB. Tổng tải [màn mở đầu](#mốc-đo-màn-hình-mở-đầu) tăng 683 byte. FCP và LCP trên điện thoại mô phỏng 752,6 → 753,0 ms, máy tính 202,7 → 204,5 ms. Performance giữ 100, TBT 0 ms, CLS 0,001. |
| SEO | Giữ 100. Xác nhận trang chính có tiêu đề, mô tả, ngôn ngữ vi và cho phép lập chỉ mục. Trang thử có noindex, từ 34 lên 36 cảnh. Cả hai trình duyệt nhận /robots.txt mã 200, text/plain, không chặn đường dẫn. |
| Best Practices | Giữ 100. Cả sáu lượt Lighthouse không có cảnh báo. Không thấy lỗi console, trang hoặc mạng khi đo. Thử tắt loa và giảm chuyển động hệ thống trên Chromium và WebKit, không tải MP3 hay chạy hoạt ảnh. Tắt chuyển động trong game cũng dừng hiệu ứng. Chưa đo trên điện thoại thật hoặc Vercel, cần thử lại khi có thiết bị và bản phát hành. |

### Lần trước · Góc nghỉ của bé

| Kiểm tra | Kết quả v1.21 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 185/185 lên 190/190. Playwright từ 182/182 lên 190/190, 95 tình huống trên mỗi trình duyệt với 4 tiến trình. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đạt. |
| Góc nghỉ | Khám bệnh khi hết xu hoặc dỗ bé thành công mở lựa chọn trong ngày. Khám định kỳ, thưởng pate bình thường, dỗ hụt và bỏ qua không tạo kỷ niệm. Thử đặt khăn, gối, đổi bé, bản cũ, bản chơi thử, tải lại lúc bé đang đi và sáng hôm sau. Giữ bước dọn sàn, giấc mơ và chỉ ghi một lần trong Nhật ký. |
| Kéo thả và bố cục | Ban đầu kéo lại ngay khi xẻng hoặc ca bột trượt về có thể bị hụt. Đã cố định vùng bấm trong lúc hình trở về. Kiểm thử lại trên Chromium và WebKit đều đạt. Góc nghỉ qua 128/128 lượt kiểm tra vùng chạm, cuộn và nút cuối bảng trên 16 kích thước × 4 trạng thái × 2 trình duyệt. Thử cảm ứng Chromium ở 320 × 568, hủy kéo, thả khăn nhầm lên thảm rồi xoay sang 568 × 320 để kéo vào giỏ. |
| Hiệu năng | Ngày mưa thứ 3, loa và chuyển động bật, 390 × 844. P95 Chromium/WebKit khi kéo khăn 17,6/19 ms, kéo gối 18,9/18 ms. Bé bước tới giỏ 17,4/18 ms, tới thảm 17,3/18 ms. Nằm nghỉ trong giỏ 17,2/18 ms, trên gối 17,7/18 ms. Khoảng dài nhất 40 ms khi kéo khăn trên WebKit. Không có khoảng trên 50 ms trong 499/459 mẫu, gồm cả lúc đặt đồ và bé làm quen. Ở v1.20 kéo khăn dọn sàn đạt 17,2/18 ms trong cảnh khác. |
| Tốc độ tải | Chưa mở Góc nghỉ thì chưa tải cảnh. Lần đầu bấm đến khung hình đầu trên Chromium/WebKit mất 32,4/15 ms. RestCorner thêm 2,61 kB JS và 1,60 kB CSS gzip, hình khăn và gối 0,81 kB, dùng chung DecorArt 2,01 kB và useCarry 0,86 kB. JS gzip màn đầu 91,80 → 92,07 kB, phòng 39,98 → 40,30 kB. [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) tăng 323 byte. FCP/LCP điện thoại 751,6 → 752,6 ms, máy tính 201,5 → 202,7 ms. Performance giữ 100, TBT 0 ms và CLS 0,001. |
| SEO | Giữ 100. Kiểm tra tiêu đề, mô tả, ngôn ngữ `vi` và khả năng lập chỉ mục của trang chính. Trang đo `/?kiemtra=1` có `noindex`, từ 32 lên 34 cảnh. Cả hai trình duyệt nhận `/robots.txt` mã 200, `text/plain`, không chặn đường dẫn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không có cảnh báo. Không ghi nhận lỗi trang, cảnh báo console hoặc yêu cầu thất bại khi chơi. Tắt loa không tải MP3. Tắt chuyển động trong game hoặc bật giảm chuyển động của thiết bị đều không chạy hoạt ảnh khi thả hụt và lúc nằm nghỉ. Đã thử trên trình duyệt mô phỏng. Chưa có máy thật kết nối và chưa phát hành trong phiên này, cần đo lại trên thiết bị và tên miền công khai. |

### Lần trước · Bé không khỏe và những sự cố ngoài khay

| Kiểm tra | Kết quả v1.20 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 178/178 lên 185/185. Playwright từ 174/174 lên 182/182, 91 tình huống trên mỗi trình duyệt với 4 tiến trình. Sau khi sửa mũi tên ở chế độ giảm chuyển động, chạy lại 8/8 lượt dọn sàn trên Chromium và WebKit. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đạt. |
| Trong phòng | Khi bé ốm hoặc dỗi, cứ ba ngày có một ngày có thể xuất hiện cảnh báo nếu khay chưa dọn. Chỉ tính 15 giây liên tục khi nhìn thấy phòng. Thử sự kiện ẩn trang trong 3 phút rồi hiện lại, sau 14 giây vẫn còn khay, sau 16 giây xuất hiện vết. Khám, thay cát hoặc dỗ kịp thời ngăn được sự cố tùy trạng thái. Tối đa một lần mỗi ngày, không tạo vết khi ngủ, nằm viện, có người trông hoặc đã chuyển nhà. |
| Dọn sàn | Thử hai loại vết ở chân tủ và cạnh thảm, hủy kéo, thả hụt, bàn phím, mở lại và đổi ngày khi dọn dở, nhập viện rồi đón về, đổi bé, bản cũ, bản thử, bước sai và Nhật ký lần đầu. Dọn không thay đổi phí, lượt chăm, gắn bó, mạng hay bệnh. Khám được khi còn 0 xu và đang lau dở. Hai cảnh đo dùng dữ liệu riêng. |
| Bố cục | 288/288 lượt đạt trên 16 kích thước × 9 trạng thái × 2 trình duyệt. Đã sửa tràn 5–38 px ở màn ngang và đưa nút khám xuống chân bảng. Thử cảm ứng mô phỏng trên Chromium, hủy kéo rồi hốt lúc 320 × 568, xoay sang 568 × 320 để bỏ túi và lau. |
| Hiệu năng | Ngày mưa thứ 3, bật loa và chuyển động, 390 × 844. P95 Chromium/WebKit khi thấm 17,2/18 ms, lau khô 17,3/18 ms, hốt 17,7/18 ms, bỏ túi 17,5/18 ms, lau sàn 17,6/17 ms. Không có khoảng trên 50 ms trong 285/170 mẫu. Ở v1.19 kéo khuôn 17,7/18 ms và trang trí 17,4/18 ms trong cảnh khác. |
| Tốc độ tải | Chưa tải đồ dọn khi mở game. Khi có dấu hiệu, FloorSpot và FloorMark tổng cộng 1,89 kB gzip kể cả CSS. Chạm vết mới tải FloorCleanup 2,61 kB JS, 0,93 kB CSS và useCarry dùng chung 0,55 kB nếu chưa tải. Từ bấm đến khung đầu Chromium/WebKit 29,9/25 ms với khăn, 30,5/26 ms với xẻng. JS gzip màn đầu 91,48 → 91,80 kB, phòng 39,27 → 39,98 kB. [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) tăng 287 byte. FCP/LCP điện thoại 756,0 → 751,6 ms, máy tính 204,1 → 201,5 ms. Performance giữ 100, TBT 0 ms và CLS 0,001. |
| SEO | Giữ 100. Có tiêu đề, mô tả, ngôn ngữ `vi`, trang chính cho phép lập chỉ mục, `/?kiemtra=1` có `noindex` và từ 30 lên 32 cảnh. Cả hai trình duyệt nhận mã 200, `text/plain` tại `/robots.txt`, không chặn đường dẫn. |
| Best Practices | Giữ 100, sáu lượt Lighthouse không có cảnh báo. Không có lỗi trang, console hoặc yêu cầu thất bại khi chơi. Lúc thử tải lại ngay trong bước chuẩn bị, WebKit hủy một yêu cầu phông chữ. Đợi trang sẵn sàng rồi tải lại thì không còn lỗi. Tắt loa không tải MP3. Đã kiểm tra tắt chuyển động trong game và giảm chuyển động hệ thống, kể cả mũi tên. Chưa thử trên điện thoại thật hoặc tên miền công khai. Đo lại khi có thiết bị và bản phát hành. |

### Lần trước · Sổ bánh của bé

| Kiểm tra | Kết quả v1.19 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 175/175 lên 178/178. Playwright từ 168/168 lên 174/174, 87 tình huống trên mỗi trình duyệt với 4 tiến trình. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đạt. |
| Sổ bánh | Thử đủ sáu công thức. Đổi ảnh hội khi chọn ca, lưu cặp đang phục vụ, mở thẻ lúc nhận lương, giữ bước khi nhận lại cùng khách. Khôi phục biên nhận v1.18 khi xác định được đúng cặp. Thẻ lỗi, ngày tương lai và cặp không rõ đều không mở thêm thẻ. Làm bánh trên bản thử rồi trở về bản chính vẫn còn khuôn đã chọn. Thử sai, kéo hụt, bàn phím, đổi ngày, bé dỗi, xem lại sau khi tải lại và hết ca. |
| Bố cục | 192/192 trường hợp của cảnh đo đạt trên 16 kích thước × 6 trạng thái × 2 trình duyệt. Thêm 192/192 ở game chính với 6 thẻ × 4 bước × 4 kích thước × 2 trình duyệt. Kiểm tra cuộn, tiêu đề, vùng chạm và gợi ý trên footer. Trong thử nghiệm cảm ứng Chromium, hủy kéo không chọn khuôn, kéo từ màn hình dọc 320 × 568 rồi xoay ngang 568 × 320 để trang trí, tải lại vẫn giữ bánh. |
| Hiệu năng | Ngày mưa thứ 3, bật loa và chuyển động, 390 × 844. P95 khoảng cách khung hình Chromium/WebKit khi kéo khuôn 17,7/18 ms (59/28 mẫu), thêm trang trí 17,4/18 ms (56/27), lật thẻ 17,4/18 ms (125/123), đổi bạn 17,4/18 ms (113/113). Không có khoảng trên 50 ms. Để so sánh, v1.18 kéo rót đạt 17/19 ms và lật bánh 19/19 ms trong cảnh khác. |
| Tốc độ tải | Mở Nhật ký chưa tải Sổ bánh. Lần đầu bấm Sổ bánh đến khung đầu mất 33,8/17 ms ở bản cục bộ. RecipeBook thêm JS 4,86 kB và CSS 1,74 kB gzip cùng các phần dùng chung với sổ khách và quầy bánh. JS gzip màn đầu 91,23 → 91,48 kB, phòng 39,03 → 39,27 kB. [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) tăng 243 byte. FCP/LCP điện thoại 751,4 → 756,0 ms, máy tính 201,5 → 204,1 ms. Performance 100, TBT 0 ms và CLS 0,001. |
| SEO | Giữ 100. Tiêu đề, mô tả và ngôn ngữ `vi` đầy đủ. Trang chính cho phép lập chỉ mục. Trang đo có `noindex`, từ 29 lên 30 cảnh. Cả hai trình duyệt trả mã 200 và `text/plain` cho `/robots.txt`, không chặn đường dẫn. |
| Best Practices | Giữ 100, sáu lượt Lighthouse không có cảnh báo. Không thấy lỗi trang, console hoặc yêu cầu mạng thất bại trong các lượt chơi. Tắt loa và chuyển động rồi làm đủ sáu bánh, không tải MP3 và không chạy hoạt ảnh trong sổ. Chưa có máy thật kết nối, chưa phát hành trong phiên này. Cần đo lại trên thiết bị và tên miền công khai. |

### Lần trước · Quầy bánh chợ đêm

| Kiểm tra | Kết quả v1.18 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 171/171 lên 175/175. Playwright từ 162/162 lên 168/168, 84 tình huống trên mỗi trình duyệt với 4 tiến trình. Chạy lại toàn bộ sau khi đổi cách tải quầy. TypeScript, Vite, Prettier trên mã vừa sửa, 313 liên kết nội bộ trong README và PROGRESS cùng `git diff --check` đều đạt. |
| Đoán chiếc hộp | So sánh điểm ảnh ở phần nắp và mặt cả ba hộp. Cùng màu, cùng một dấu chân. Ở 0, 2 và 4 điểm, trộn 3, 4 và 5 lần với nhịp 500, 380 và 310 ms. Thử 120 hạt giống mỗi mức. Mọi vị trí ban đầu đều có thể kết thúc ở cả ba ô. Chỉ chấm một lần sau khi dừng. Kiểm tra phím mũi tên và Enter ở mức nhanh nhất. Giảm chuyển động vẫn giữ bài nhớ vị trí. |
| Quầy bánh | Ảnh hội đã lưu mở được ca mới. Thử cả sáu thứ tự bánh, lật sớm, cháy, làm lại, giao nhầm, nhận lương hai lần, hết ca và qua ngày. Đổi sang bản chơi thử rồi quay lại giữ đúng đơn và thời gian của bản gốc. Hai cảnh thử riêng không sửa bản chính. |
| Bố cục | 128/128 lượt ở 16 kích thước × 4 bước × 2 trình duyệt. Kiểm tra cuộn, tiêu đề và tâm nút lúc chọn khuôn, rót, nghỉ và giao. Đã sửa cuộn dư 4 px khi nằm ngang. Trên Chromium giả lập cảm ứng, hủy kéo không rót, đóng rồi mở lại giữ đúng 845 ms đã nướng, xoay ngang 568 × 320 vẫn giao đúng khách. |
| Hiệu năng | Bản cục bộ, ngày mưa thứ 3, bật loa và chuyển động ở 390 × 844. P95 khoảng cách khung hình Chromium/WebKit khi kéo rót 17/19 ms (71/51 mẫu), lật 19/19 ms (30/31), giao bánh 17/19 ms (83/63), trộn nhanh 17/19 ms (137/137). Không có khoảng trên 50 ms. Để tham khảo, v1.17 đổi bên ở hội đạt 17,9/19 ms. |
| Tốc độ tải | Bỏ lần chờ khi chuyển màn, tải riêng giao diện quầy. Từ bấm tới khung đầu trên Chromium giảm từ 310,9 xuống 34 ms trong hai lần đo cục bộ, WebKit bản cuối 26 ms. Mở bảng việc chưa tải NightStall. Khi vào quầy tải thêm JS 5,09 kB và CSS 1,66 kB gzip. JS gzip màn đầu từ 90,98 lên 91,23 kB, phòng từ 38,90 lên 39,03 kB. [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) tăng 248 byte, Performance 100, TBT 0 ms, CLS 0,001. FCP/LCP điện thoại từ 751,6 xuống 751,4 ms, máy tính giữ 201,5 ms. |
| SEO | Giữ 100. Có tiêu đề, mô tả, ngôn ngữ `vi`, trang chính cho phép lập chỉ mục. Trang đo có `noindex`, từ 27 lên 29 cảnh. Hai trình duyệt trả về mã 200 cho `/robots.txt`, nội dung `text/plain` không chặn đường dẫn. |
| Best Practices | Giữ 100, sáu lượt Lighthouse không có cảnh báo. Trong hai trò không ghi nhận lỗi trang, console hay yêu cầu mạng thất bại. Tắt loa và chuyển động không tải MP3, không chạy hoạt ảnh quầy và hộp đứng yên. Chưa có thiết bị thật kết nối hoặc đợt phát hành trong phiên này. Cần xác nhận lại trên máy thật và tên miền công khai. |

### Lần trước · Ngày hội khu phố

| Kiểm tra | Kết quả v1.17 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 168/168 lên 171/171. Playwright từ 156/156 lên 162/162 với 4 tiến trình, 81 tình huống trên mỗi trình duyệt. TypeScript, Vite, Prettier trên mã vừa sửa, liên kết tệp và `git diff --check` đạt. |
| Ngày hội | Mở sau hai chuyến đã hoàn thành, kể cả trên bản lưu v1.16. Thử 18 lời kể và đủ 15 cặp với từng loại quà. Kéo cờ hụt, hủy kéo, thả vào móc đã có quà, đổi bên, gọi bé vẫy chân và tải ảnh PNG 1216 × 896. Lưu cách bày qua ngày, giữ ảnh sau khi bé về nhà mới. Mỗi cặp chỉ ghi một dòng Nhật ký, không trừ xu hay ca. |
| Bố cục | 480/480 lượt kiểm tra vùng chạm và phần hướng dẫn, gồm 3 bản lưu mẫu × 5 bước × 16 cỡ màn hình × 2 trình duyệt. Thử riêng thao tác cảm ứng giả lập, xoay ngang 568 × 320, bàn phím, giảm chuyển động và tách bản đo. Kiểm tra cả hai bé cùng chuyển sang dáng đi rồi dừng đúng vị trí khi đổi bên. |
| Hiệu năng | Tam thể ngày 24 ở 390 × 844, trời mưa, bật loa và chuyển động. Theo thứ tự Chromium/WebKit, từ nhấn tới khung đầu mở sổ mất 38,9/21 ms so với 36/28 ms lần trước. Mở hội lần đầu 33,4/15 ms. Trong 3 lượt, trung vị từ thả dây đến lúc cờ được giăng là 14,7/10 ms, thả quà lên móc 13,9/13 ms và chụp ảnh 13,8/10 ms. Đo trong trình duyệt, chưa tính thời gian xuất hình trên màn hình vật lý. |
| Độ mượt | P95 giữa các khung hình lúc kéo cờ 18,1/19 ms (177/87 mẫu), treo quà 18/18 ms (234/114 mẫu), hai bé đổi chỗ 17,9/19 ms (263/254 mẫu). v1.16 kéo quà 18,4/19 ms và hai bé di chuyển 18,5/19 ms ở cảnh khác. Không ghi nhận khoảng trên 50 ms. Mô phỏng CPU chậm 4 lần trên Chromium, P95 cả ba thao tác đều dưới 18 ms, cao nhất 18 ms trong 227 khoảng. |
| Tốc độ tải | [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, TBT 0 ms và CLS 0,001. FCP và LCP điện thoại mô phỏng từ 752,7 xuống 751,6 ms, máy tính từ 203,8 xuống 201,5 ms. Tải đầu tăng 353 byte. Vite báo JS gzip màn đầu từ 90,60 lên 90,98 kB, phòng từ 38,55 lên 38,90 kB. Mở Nhật ký và sổ chưa tải hội. Bấm Vào hội mới tải Fair (JS 2,78 kB, CSS 1,77 kB), FairPhoto (JS 4,03 kB, CSS 0,15 kB) và tài nguyên dùng chung với quà, ảnh đôi. |
| SEO | Giữ 100, tiêu đề, mô tả và ngôn ngữ `vi` có sẵn. Trang chính cho phép lập chỉ mục. Trang đo có `noindex`, từ 26 lên 27 cảnh. Cả hai trình duyệt nhận `/robots.txt` mã 200, `text/plain`, không chặn đường dẫn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không có cảnh báo. Khi chơi không thấy lỗi trang, console hay yêu cầu mạng thất bại. Tắt loa và chuyển động thì không tải MP3 và không chạy hoạt ảnh trong hội. Chưa có điện thoại thật kết nối, cần đo lại trên thiết bị và tên miền sau khi phát hành. |

### Lần trước · Sang nhà bạn chơi

| Kiểm tra | Kết quả v1.16 |
| --- | --- |
| Luật chơi và giao diện | Node.js từ 165/165 lên 168/168. Playwright chạy với 4 tiến trình, từ 148/148 lên 156/156, 78 tình huống trên mỗi trình duyệt. TypeScript, Vite, Prettier trên mã vừa sửa, liên kết tệp và `git diff --check` đạt. |
| Chuyến đi | Thử 6 bạn × 3 món. Có ảnh đôi từ v1.15 là mở được thư. Thử sai, gợi ý, đổi bạn, tải lại qua từng bước, chơi lại và xem Album khi bé về nhà mới. Giữ ảnh đầu, xu và số ca, ghi Nhật ký một lần. Giải mã ảnh PNG chuyến đi 1024 × 784 trên cả hai trình duyệt. |
| Qua ngày | Một lần thử tải lại kỷ niệm đúng nửa đêm đã hiện lời chào ngày 11 thay cho cảnh ngày 10. Dùng đồng hồ cố định riêng trong bài thử tải lại cùng ngày. Bài thử mới chuyển qua nửa đêm khi tìm chăn cho Đậu. Sau lời chào ngày 4, mở lại thư và chọn Tìm tiếp vẫn còn Sao gỗ, manh mối đầu và ảnh ngày 3. |
| Giao diện | 768/768 lượt kiểm tra vùng chạm trên bản build, gồm 6 bạn × 4 màn (quà, tìm đồ, kết thúc, ảnh) × 16 kích thước × 2 trình duyệt. Thử kéo rèm, Enter, phím cách, xoay máy và giảm chuyển động. Thử riêng cảm ứng giả lập trên Chromium, hủy kéo quà hoặc rèm giữa chừng giữ nguyên bước. Hai cảnh đo mới dùng bộ nhớ phiên riêng. |
| Hiệu năng | Tam thể ngày 24, trời mưa, 390 × 844, bật loa và chuyển động. Số liệu theo thứ tự Chromium/WebKit. Từ nhấn đến khung đầu khi mở sổ 36/28 ms so với 33/18 ms lần trước, mở lời mời ghé nhà Đậu 31,5/30 ms, thả quà đến khi hiện phòng 13,3/10 ms. Trong ba lượt, trung vị của 9 lần tìm đúng là 15,9/14 ms. Xem ảnh lần đầu 15,5/14 ms. Các số đo trong trình duyệt chưa bao gồm thời gian xuất hình trên màn hình vật lý. |
| Độ mượt | P95 giữa các khung hình khi kéo quà là 18,4/19 ms (119/59 mẫu), khi hai bé di chuyển là 18,5/19 ms (275/273 mẫu). v1.15 khi kéo đồ chơi là 17,1/19 ms, khi hai bé chơi là 18,6/19 ms. Không ghi nhận khoảng trên 50 ms. Mô phỏng CPU chậm 4 lần trên Chromium, P95 khi kéo là 19 ms, khi hai bé di chuyển là 19,2 ms. Cao nhất 21,8 ms trong 217 khoảng. |
| Tốc độ tải | [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, TBT 0 ms, CLS 0,001. FCP và LCP điện thoại mô phỏng từ 753,3 xuống 752,7 ms, máy tính từ 210,5 xuống 203,8 ms. Tải đầu tăng 133 byte. Vite báo JS gzip màn đầu từ 90,46 lên 90,60 kB, phòng từ 38,43 lên 38,55 kB. Khi bấm Ghé nhà mới tải Outing (JS 3,32 kB, CSS 2,07 kB), VisitPrint (JS 6,16 kB, CSS 0,42 kB) và FriendPhoto nếu chưa có (JS 2,41 kB, CSS 0,43 kB). |
| SEO | Giữ 100. Trang chính có tiêu đề, mô tả, ngôn ngữ `vi` và cho phép lập chỉ mục. Trang đo có `noindex`, tăng từ 24 lên 26 cảnh. Cả hai trình duyệt nhận `/robots.txt` với mã 200, `text/plain`, không chặn đường dẫn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không cảnh báo. Khi chơi không có lỗi trang, console hay yêu cầu mạng thất bại. Tắt loa và chuyển động thì không tải MP3, không chạy hoạt ảnh tìm đồ. Thử đặt đồng hồ giả cho cả bộ kiểm thử từng làm mất dấu đo tiếng mưa và có lượt quay về game quá hạn. Đã giới hạn ở các bài cần kiểm soát ngày, chạy lại đạt cả hai trình duyệt. Chưa có điện thoại thật kết nối, cần thử trên thiết bị và trên tên miền sau khi phát hành. |

### Lần trước · Bóng len và mời bạn đến nhà

| Kiểm tra | Kết quả v1.15 |
| --- | --- |
| `npm run check` | Node.js từ 163/163 lên 165/165. Playwright từ 140/140 lên 148/148, 74 tình huống trên mỗi trình duyệt. TypeScript, Vite, Prettier trên mã vừa sửa và `git diff --check` đạt. |
| Bóng len trong phòng | v1.14 chỉ đổi giữa các tranh tĩnh. Bản này giữ nền, vẽ lại bé khi đổi tư thế và dùng biến đổi vị trí, góc quay theo quãng đường. Đo vị trí và góc xoay ở giữa cả ba lượt, chiều lăn ngược và lần bật trở lại cuối cùng. Chạm dồn chỉ tính một lần. Xoay máy khi bóng lăn, đóng và mở lại, tải lại giữa lượt, tắt chuyển động, bật giảm chuyển động và thử cả Enter lẫn phím cách. |
| Lời mời và Album | Đủ sáu khách, ba món, không mời trước khi gặp lại và đọc thư. Thử chọn sai, hủy kéo, thả đúng, tải lại trước và sau khi nhận ảnh, chơi lại, chuyển nhà và xem Album. Giữ ngày chụp, màu lông, số xu, số ca và Nhật ký. Giải mã PNG tải về 1024 × 608 trên cả hai trình duyệt. |
| Giao diện | 576/576 lượt kiểm tra nút trên bản build, gồm 6 bạn × 3 màn (thư, chơi, ảnh) × 16 kích thước × 2 trình duyệt. Hai cảnh thử dùng bộ nhớ phiên riêng. Đưa nút Kết quả vào tiêu đề hộp thoại để chạm được trong lúc chơi. |
| Hiệu năng | Tam thể ngày 24 ở 390 × 844, trời mưa, loa và chuyển động bật. Số liệu theo thứ tự Chromium/WebKit. Từ lần nhấn đến khung đầu mở sổ 33/18 ms so với 32/18 ms, mở lời mời 33/27 ms, thả bóng vào chỗ Đậu 12/12 ms, mở Album đã có tranh trong bộ nhớ đệm 33/13 ms. Trung vị từ nhấn đến khung đầu ghi nhận lượt lăn là 14,6/15 ms trong 9 lần, khác với thời gian hiển thị vật lý. |
| Độ mượt | P95 giữa các khung hình trong ba ván Bóng len là 18,1/19 ms (455/448 mẫu), khi kéo đồ chơi 17,1/19 ms (120/63 mẫu), khi hai bé chơi 18,6/19 ms (336/336 mẫu). Không có khoảng nào trên 50 ms. v1.14 đo tại quán 17,8/19 ms, chưa đo riêng Bóng len. Thử thêm một ván khi mô phỏng CPU chậm 4 lần trên Chromium, P95 17,3 ms, cao nhất 17,9 ms trong 96 khoảng. |
| Tốc độ tải | [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, TBT 0 ms, CLS 0,001. FCP và LCP điện thoại giữ 0,75 s, máy tính từ 0,20 lên 0,21 s. Tải đầu tăng 213 byte. Vite báo JS gzip màn đầu từ 90,26 lên 90,46 kB, phòng từ 37,41 lên 38,43 kB. Mở sổ mới tải lời hẹn (1,03 kB). Lúc bấm mời mới tải giao diện chơi (JS 2,07 kB, CSS 1,66 kB) và tranh chung với Album (JS 1,97 kB, CSS 0,43 kB). Không tải PNG trước. |
| SEO | Giữ 100. Có tiêu đề, mô tả, `lang="vi"`, cho phép lập chỉ mục ở trang chính. Trang thử riêng có `noindex` và tăng từ 22 lên 24 cảnh. Cả hai trình duyệt đều nhận `/robots.txt` với mã 200, `text/plain` và không có đường dẫn bị chặn. |
| Best Practices | Giữ 100. Sáu lượt Lighthouse không có cảnh báo. Không thấy lỗi trang, console hay yêu cầu mạng thất bại khi chơi. Tắt loa và chuyển động thì không tải MP3 và không có hoạt ảnh bóng. Chưa có điện thoại thật kết nối và chưa phát hành v1.15. Cần kiểm tra trên Safari và Chrome di động, sau đó đo lại trên tên miền phát hành. |

### Lần trước · Khách quen của bé

| Kiểm tra | Kết quả v1.14 |
| --- | --- |
| `npm run check` | Node.js đạt 163/163 so với 157/157. Playwright đạt 70/70 trên mỗi trình duyệt, tổng 140/140 so với 134/134. TypeScript, Vite, Prettier trên mã đã sửa, liên kết tệp và `git diff --check` đều đạt. |
| Nội dung | Hoàn thành ca ở trạm, nhận lương và bóng len, mở thư của Tép, trưng kỷ vật, tải lại, vào quán, đưa sai món rồi tạm nghỉ. Sau khi tải lại, Tép vẫn đợi bánh kem. Hoàn thành ca thì có thêm dấu của Sữa và lời nhắn trong thư Tép. Chỉ cập nhật kỷ niệm khi nhận lương. |
| Lưu tiến độ | Dùng biên nhận cũ sớm nhất còn trong Nhật ký của từng bé để khôi phục dấu. Bỏ qua bản ghi không hợp lệ. Kiểm tra trưng, đổi và cất quà, tách bản chính khỏi bản thử và hai cảnh mẫu khỏi dữ liệu thật. Lương, thưởng và giới hạn ca giữ nguyên. |
| Mô phỏng luật chơi | Thử đủ 720 hoán vị của sáu công việc, sau đó làm thêm sáu ca cà phê mỗi lượt. Tổng cộng nhận lương 8.640 lần, thử nhận lại sau mỗi ca và khôi phục bản lưu sau 43.200 lần ghi điểm. Cả 720 lượt đều có đủ sáu lần gặp lại đầu tiên, không trùng lương hay quà. |
| Giao diện | Sổ tem có đủ lời nhắn gặp lại đạt 432/432 lượt trên bản phát triển (6 thư × 36 kích thước × 2 trình duyệt). Kỷ vật vừa chồng sách ở 32/32 lượt, cả sáu có nền trong suốt. Bảng việc, quán và phiếu lương trên bản build đạt 192/192 lượt (6 trạng thái × 16 kích thước × 2 trình duyệt). |
| Hiệu năng | Tam thể ngày 24, 390 × 844, có mưa, loa và chuyển động. Từ `click` đến khung đầu có bảng việc trên Chromium/WebKit từ 25/33 thành 31/31 ms. Trung vị năm lần phục vụ món từ 15/13 còn 13/11 ms. Lần đầu mở sổ khách quen 32/18 ms, mở thư 13/7 ms, xác nhận trưng quà 11/5 ms. Từ thả bánh đến khung hình ghi điểm 14/16 ms. |
| Độ mượt | P95 giữa các khung hình ở quán từ 17,5/18 lên 17,8/19 ms. Không có khoảng trên 50 ms trong 272/267 mẫu, so với một khoảng 133 ms trên Chromium ở v1.13. Khi kéo bánh, P95 là 16,7/18 ms trong 72/32 mẫu. Đo riêng từ lúc chạm, gồm cả trước `click`, đến khi bảng việc hiện mất 35/30 ms khi bật tiếng và 36/32 ms khi tắt. Khởi tạo `AudioContext` trên Chromium từ 62 ms xuống 1 ms, WebKit dưới 1 ms. Thời gian khởi tạo không cho biết lúc có tiếng phát ra từ loa. |
| Tốc độ tải | [Màn mở đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100. FCP/LCP trên điện thoại mô phỏng giữ 0,75 s, máy tính từ 0,21 xuống 0,20 s. TBT 0 ms, CLS 0,001. Tải đầu tăng 606 byte. Vite báo JS gzip màn đầu từ 89,66 lên 90,26 kB, phòng từ 36,97 lên 37,41 kB. Giao diện sổ (1,63 kB), tranh kỷ vật (1,13 kB) và nội dung khách (1,52 kB) tải riêng khi cần. |
| SEO | Giữ 100. Tiêu đề, mô tả và ngôn ngữ tiếng Việt có trong HTML. Game cho phép lập chỉ mục. Trang thử 22 cảnh có `noindex`. Trên cả hai trình duyệt, `/robots.txt` trả 200 và `text/plain`, không chặn đường dẫn nào. |
| Best Practices | Giữ 100. Cả sáu lượt Lighthouse không có cảnh báo. Không thấy lỗi console, trang hay mạng trong các lượt đo. Chưa có điện thoại kết nối và chưa phát hành v1.14. Đối chiếu khởi động loa, kéo thả, cuộc gọi đến và quay lại ứng dụng trên máy thật rồi đo lại bốn mục sau khi phát hành. |

### Lần trước · Ca làm thêm và thư mời từ khu vườn

| Kiểm tra | Kết quả v1.13 |
| --- | --- |
| `npm run check` | Node.js đạt 157/157 so với 149/149. Playwright đạt 67/67 mỗi trình duyệt, tổng 134/134 so với 108/108. TypeScript, Vite, Prettier trên mã thay đổi, liên kết tệp và `git diff --check` đều đạt. |
| Chơi và lưu | Chơi đủ sáu ca, thử thả hụt, giữ điểm và chuỗi khi tạm nghỉ rồi tải lại, nhận lương một lần và bóng len của trạm. Kéo nhầm tô không mất xu. Dọn từng cục cát, chải lông bằng lược hoặc vuốt trực tiếp. Kiểm tra vị trí bóng trên lớp pixel khi đang giữ, thả để ghi điểm, tạm dừng và mở lại. |
| Khu vườn | Kiểm tra thư theo ảnh đầu, gợi ý vị khách còn lại, đổi vật treo, xoay máy và tải lại. Bản cũ có đủ hai ảnh mở ngay ảnh chung và tải được PNG. Các cảnh thử dùng bộ nhớ riêng. |
| Giao diện | Bảng việc và sáu ca × 16 kích thước × hai trình duyệt đạt 224/224. Ba cảnh chăm sóc đạt 96/96. Kiểm tra tràn, vùng chạm và vật che tâm nút khi tắt chuyển động, tắt loa. WebKit từng cắt dưới 1% mép vùng chạm của xẻng và lược ở 320 × 568. Sau khi chừa khoảng hở, kiểm tra toàn bộ vùng chạm đã đạt. |
| Hiệu năng trong phòng | Tam thể ngày 24, 390 × 844, có mưa, loa và chuyển động. Đo từ `click` đến khung hình đầu có nội dung trên Chromium/WebKit. Mở bảng việc lần đầu từ 6/9 lên 25/33 ms do tải cảnh riêng. Chọn quán từ 16/14 thành 16/13 ms, bắt đầu ca từ 16/14 thành 16/13 ms, trung vị phục vụ năm món từ 16/14 còn 15/13 ms. Mở Giờ ăn mất 30/14 ms. Mở thư mẫu mất 32/12 ms, xác nhận đã treo quà mất 16/13 ms. |
| Độ mượt | P95 giữa các khung hình khi làm ở quán từ 17,4/17 lên 17,5/18 ms. Với loa bật, Chromium có một khoảng chờ ở lần chạm đầu (133 ms trong 268 mẫu, bản trước 70 ms trong 265 mẫu). WebKit không có khoảng trên 50 ms trong 260 mẫu. Trong hai lần kéo và thả bóng sau khi bắt đầu, P95 là 16,8/18 ms và không có khoảng trên 50 ms trong 175/135 mẫu. | Đo riêng lúc chạm lần đầu, khởi tạo `AudioContext` mất 62 ms trên Chromium và dưới 1 ms trên WebKit. Khi tắt loa, cả hai đều không có khoảng trên 50 ms.
| Tốc độ tải | [Màn đầu](#mốc-đo-màn-hình-mở-đầu) giữ Performance 100, FCP/LCP điện thoại giữ 0,75 s, máy tính từ 0,20 lên 0,21 s, TBT 0 ms, CLS 0,001. Tải đầu giảm 451 byte. Theo Vite, JS gzip màn đầu từ 89,89 còn 89,66 kB, phòng từ 39,83 còn 36,97 kB, trò chơi từ 6,75 lên 7,86 kB. Bảng việc, dụng cụ chăm bé và thư chỉ tải khi mở, lần lượt 8,56, 3,15 và 1,91 kB JS gzip. |
| SEO | Giữ 100. Tiêu đề, mô tả và ngôn ngữ tiếng Việt có sẵn trong HTML. Trang game cho phép lập chỉ mục, trang thử 20 cảnh có `noindex`. Cả hai trình duyệt nhận `/robots.txt` với mã 200, `text/plain` và không chặn đường dẫn nào. |
| Best Practices | Giữ 100. Đã bỏ yêu cầu tải dư tệp chính khi mở cảnh trên WebKit, kiểm tra lại từ hai yêu cầu còn một. Không gặp lỗi mạng hoặc console trong lượt đo cuối. Chỉ đo bản build cục bộ, chưa có điện thoại thật kết nối và chưa phát hành bản này. Cần đối chiếu nhịp khựng đầu khi bật tiếng trên Safari iPhone và Chrome Android, đo lại bốn mục trên Vercel sau phát hành. |

### Lần trước · Hành trình của bé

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

Lighthouse 13.9.1 trên bản build cục bộ v1.81 tại `/`, chưa có bản lưu. Trung vị ba lượt mỗi cấu hình. So với v1.80, FCP và LCP điện thoại mô phỏng từ 752,8 lên 754,4 ms, máy tính từ 202,8 lên 204,3 ms. CLS và TBT giữ nguyên khi làm tròn. Accessibility đạt 100 ở cả hai cấu hình, không có cảnh báo Lighthouse.

| Cấu hình | Performance | FCP | LCP | TBT | CLS | SEO | Best Practices |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Điện thoại mô phỏng | 100 | 754,4 ms | 754,4 ms | 0 ms | 0,0009 | 100 | 100 |
| Máy tính | 100 | 204,3 ms | 204,3 ms | 0 ms | 0,0007 | 100 | 100 |

Dung lượng tải đầu theo Lighthouse từ 139.110 lên 139.114 byte. JS gzip ban đầu theo Vite từ 101,26 lên 101,27 kB, Home từ 36,80 lên 36,86 kB. Three.js và Preview giữ 123,23 và 32,56 kB gzip, chỉ tải khi chọn 3D. CSS bản thử giữ 4,57 kB. Album và phần nhận thao tác vuốt tách riêng từ 9,70 lên 9,95 kB JS gzip, CSS giữ 1,70 kB. Khi có bộ ảnh bạn hoặc rạp bóng, phần chuyển ảnh dùng chung thêm 0,42 kB JS và 0,30 kB CSS gzip. Hai gói đo độ mượt giữ 2,37 kB gzip.

Trước khi tối ưu âm thanh, bản có năm cảnh gắn bó đạt 97 điểm Performance trên mobile với TBT 202,5 ms. Hai lượt mở Chromium mới mất 76 và 86 ms chỉ để tạo `AudioContext`, ngay cả khi trình duyệt chặn tự phát. Nay game thử phát tiếng chào với `preload="none"` và mở Web Audio khi phát được hoặc khi người chơi chạm. Ở v1.6, năm lượt Lighthouse có TBT 0 ms và một lượt mô phỏng điện thoại có TBT 5 ms. Chỉ số này đo lúc tải trang. Trong lần đo trước, một lần chạm đầu trên Chromium mất 87 ms để khởi tạo âm thanh, trên WebKit dưới 1 ms. Khi có thiết bị thật, đo lại từ lúc chạm đến khi nghe tiếng và nhìn thấy phản hồi.

Tiêu đề, mô tả và ngôn ngữ `vi` có sẵn trong HTML. Trang game cho phép lập chỉ mục. Hai trang thử `/?kiemtra=1` và `/?3d=1` có thẻ `noindex` sau khi tải. Đường dẫn `/robots.txt` trả `text/plain` và không chặn đường dẫn nào. Cần thử v1.81 trên máy thật và đo đủ bốn mục trên tên miền khi phát hành.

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
| 30/12/2026 | v1.13 · Sáu ca làm thêm, kéo dụng cụ, chuyển động bóng len và cần câu, thư từ khu vườn, đồ treo cửa và ảnh chung | 157/157 bài Node.js, 134/134 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu giảm 451 byte. FCP/LCP điện thoại 0,75 s, máy tính 0,20 → 0,21 s. TBT 0 ms. Mở bảng việc lần đầu 25/33 ms, phục vụ món 15/13 ms trên Chromium/WebKit | Đo lần chạm đầu bật loa và thao tác kéo trên máy thật, đo lại bốn mục khi phát hành. Đề xuất v1.14 Khách quen của bé |
| 30/12/2026 | v1.14 · Sổ khách quen, sáu thư và kỷ vật, gặp lại bạn ở quán, tối ưu lần chạm đầu bật tiếng | 163/163 bài Node.js, 140/140 lượt Playwright. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu tăng 606 byte. FCP/LCP điện thoại 0,75 s, máy tính 0,21 → 0,20 s. TBT 0 ms. Đo riêng khởi tạo Web Audio lần đầu trên Chromium từ 62 còn 1 ms | Thử tiếng chào, kéo bánh, đọc thư và trưng quà trên máy thật. Đo lại cả bốn mục khi phát hành. Đề xuất v1.15 Bàn hẹn bên cửa sổ |
| 30/12/2026 | v1.15 · Bóng len lăn mượt trên thảm, mời sáu bạn về nhà, Album tình bạn và hai cảnh thử | 165/165 bài Node.js, 148/148 lượt Playwright. P95 Bóng len 18,1/19 ms trên Chromium/WebKit. Không thấy khoảng trên 50 ms. Lighthouse giữ 100 cả bốn hạng mục. Tải đầu tăng 213 byte. FCP/LCP điện thoại 0,75 s, máy tính 0,20 → 0,21 s. TBT 0 ms | Thử trên máy thật và đo lại bốn mục khi phát hành. Đề xuất v1.16 Đến lượt bé sang chơi |
| 31/12/2026 | v1.16 · Sang nhà sáu bạn, kéo quà và rèm, tìm đồ, lưu ảnh chuyến đi | Từ 165 lên 168 bài Node.js, 148 lên 156 lượt Playwright, đều đạt. P95 hai bé di chuyển 18,5/19 ms trên Chromium/WebKit so với 18,6/19 ms khi chơi ở nhà. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices. Tải đầu tăng 133 byte. FCP/LCP điện thoại 0,75 s, máy tính 0,21 → 0,20 s. TBT 0 ms | Thử trên máy thật, đo lại bốn mục khi phát hành. Đề xuất v1.17 Ngày hội khu phố |
| 31/12/2026 | v1.17 · Ngày hội khu phố, kéo cờ, treo quà, đổi chỗ và sưu tầm ảnh nhóm | Node.js từ 168 lên 171 bài, Playwright từ 156 lên 162 lượt, đều đạt. P95 lúc đổi bên 17,9/19 ms trên Chromium/WebKit. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices. Tải đầu tăng 353 byte, FCP/LCP điện thoại 0,75 s, máy tính 0,20 s, TBT 0 ms | Thử hội trên điện thoại thật và kiểm tra bốn mục trên tên miền phát hành. Đề xuất v1.18 Quầy bánh chợ đêm |
| 31/12/2026 | v1.18 · Đoán hộp không lộ đáp án và ca quầy bánh sau ảnh hội | Node.js 171 → 175, Playwright 162 → 168, đều đạt. P95 trộn hộp 17/19 ms trên Chromium/WebKit, lật bánh 19/19 ms. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices. Tải đầu tăng 248 byte. FCP/LCP điện thoại 0,75 s, máy tính 0,20 s, TBT 0 ms | Thử cảm ứng thật, kiểm tra bốn mục trên tên miền khi phát hành. Đề xuất v1.19 Sổ bánh của bé |
| 31/12/2026 | v1.19 · Sổ bánh của bé, chọn cặp khách và sưu tầm sáu thẻ | Node.js 175 → 178, Playwright 168 → 174, đều đạt. P95 lật thẻ 17,4/18 ms trên Chromium/WebKit. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices. Tải đầu tăng 243 byte, FCP/LCP điện thoại 0,75 → 0,76 s, máy tính 0,20 s, TBT 0 ms | Thử trên thiết bị và đo lại bốn mục khi phát hành. Đề xuất v1.20 bé ốm, dỗi và dọn sự cố ngoài khay |
| 31/12/2026 | v1.20 · Dấu hiệu bên khay, dọn sàn, lưu qua ngày và khám giữa chừng | Node.js 178 → 185, Playwright 174 → 182, đều đạt. P95 kéo khăn và xẻng tối đa 18 ms. Tải đầu tăng 287 byte, FCP/LCP điện thoại 0,76 → 0,75 s, máy tính 0,20 s. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices | Thử trên thiết bị và đo lại bốn mục khi phát hành. Đề xuất v1.21 Góc nghỉ của bé |
| 31/12/2026 | v1.21 · Góc nghỉ, kéo khăn và gối, kỷ niệm buổi sáng | Node.js 185 → 190, Playwright 182 → 190, đều đạt. P95 lúc kéo tối đa 19 ms. Tải đầu tăng 323 byte, FCP/LCP điện thoại 0,75 s, máy tính 0,20 s. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices | Thử trên máy thật và đo lại bốn mục khi phát hành. Đề xuất v1.22 Vệt nắng trên thảm |
| 31/12/2026 | v1.22 · Ba bữa cùng bé, kéo rèm đón nắng và mưa | Node.js 190 → 196, Playwright 190 → 198, đều đạt. P95 khi kéo tối đa 18 ms. Tải đầu tăng 683 byte, FCP/LCP điện thoại 0,75 s, máy tính 0,20 s. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices | Thử trên máy thật và đo lại khi phát hành. Đề xuất v1.23 Món tủ của bé |
| 31/12/2026 | v1.23 · Món tủ của bé, xúc hạt, ghi nhớ vị yêu thích và mở Nhật ký sau bữa phụ | Node.js 196 → 200, Playwright 198 → 204, đều đạt. P95 khi kéo tối đa 19 ms. Tải đầu tăng 97 byte, FCP/LCP điện thoại 0,75 s, máy tính 0,20 s. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices | Đo lần chạm đầu trên máy thật, kiểm tra lại bốn mục khi phát hành. Đề xuất v1.24 Bữa trưa bên cửa sổ |
| 31/12/2026 | v1.24 · Bữa trưa bên cửa sổ, trượt tô cho Mực và lưu một trong hai kết thúc | Node.js 200 → 204, Playwright 204 → 210, đều đạt. P95 trượt tô tối đa 18 ms. Tải đầu tăng 120 byte, FCP/LCP điện thoại 0,75 s, máy tính 0,20 s. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices | Thử trên máy thật và đo lại bốn mục khi phát hành. Đề xuất v1.25 Chiếc thuyền giấy của Mực |
| 31/12/2026 | v1.25–v1.27 · Chiếc thuyền giấy của Mực, đua thuyền và đêm hoa đăng | Node.js 204 → 209, Playwright 210 → 216, đều đạt. P95 tối đa 18 ms. Tải đầu tăng 442 byte, FCP/LCP điện thoại 0,75 s, máy tính 0,20 s. Lighthouse giữ 100 cho hiệu năng, khả năng tiếp cận, SEO và Best Practices | Thử cảm ứng và tiếng trên máy thật, đo lại bốn mục trên tên miền khi phát hành |
| 31/12/2026 | v1.28 · Nghe tim, chăm sau khám, thư cá giấy và Vồ cá giấy | Node.js 209 → 215, Playwright 216 → 226, đều đạt. P95 nghe tim và bữa ăn 17,4/18 ms, vồ cá 20,2/18 ms trên Chromium/WebKit, 0/2.332 khoảng trên 50 ms. JS gzip phòng 41,75 → 31,63 kB, tải đầu +471 byte. Trung vị FCP và LCP điện thoại 753,3 → 753,4 ms, máy tính 202,6 → 201,6 ms. Performance, SEO, Best Practices và Accessibility giữ 100. Cần thử điện thoại thật và tên miền khi phát hành. |
| 31/12/2026 | v1.29–v1.36 · Nhà, thói quen, trò nghịch, dã ngoại, tủ đồ, bạn cùng nhà, bốn mùa và Căn cứ bí mật | Node.js 215 → 224, Playwright 226 → 238, đều đạt. P95 khi lăn, vuốt, dựng lều tối đa 18 ms, 0/1.678 khoảng trên 50 ms. Tải đầu +1.192 byte. Trung vị FCP và LCP điện thoại 753,4 → 752,4 ms, máy tính 201,6 → 204,6 ms. Performance, SEO, Best Practices và Accessibility giữ 100. | Thử cảm ứng, âm thanh và lưu ảnh trên điện thoại thật. Đo lại bốn mục trên tên miền khi phát hành. |
| 31/12/2026 | v1.37–v1.44 · Sinh hoạt, chơi đôi, tính nết, bữa ăn, an ủi, sắp xếp, Tiệm nhỏ và Chiếc chìa khóa thứ ba | Node.js 224 → 233, Playwright 238 → 250 lượt khác nhau, đều đạt. P95 cao nhất 17,6/18 ms, 0/1.927 khoảng trên 50 ms. Tải đầu +1.412 byte. FCP và LCP điện thoại 752,4 → 751,8 ms, máy tính 204,6 → 203,1 ms. Performance, SEO, Best Practices và Accessibility giữ 100. | Thử tiếng và cảm ứng trên máy thật, đo lại bốn mục trên tên miền khi phát hành. |
| 31/12/2026 | v1.45–v1.52 · Chơi trên thảm, thay đổi theo tuổi, chăm chút, khu phố, nâng cấp tiệm, ngày kỷ niệm và Tiếng chuông ngoài hiên | Node.js 233 → 241, Playwright 250 → 268, đều đạt. P95 cao nhất 17,4/18 ms, 0/1.765 khoảng trên 50 ms. Tải đầu +827 byte. FCP và LCP điện thoại 751,8 → 754,4 ms, máy tính 203,1 → 203,8 ms. Performance, SEO, Best Practices và Accessibility giữ 100. | Nghe ba giọng mèo, thử kéo đồ, xoay máy và lưu ảnh trên thiết bị thật. Đo lại bốn mục trên tên miền khi phát hành. |
| 31/12/2026 | Lập kế hoạch v1.53–v1.60, [đo lại v1.52](#đo-trước-v153) | 72 lượt mở Nhà. Lần đầu bật loa Chromium/WebKit 48,5/25 → 48,1/28 ms. P95 tối đa 17,6/18 ms, 0/608 khoảng trên 50 ms. Tải đầu giữ 133.308 byte. Performance, SEO, Best Practices và Accessibility giữ 100. | Kiểm tra thời điểm tạo AudioContext và thử cách bé chặn bóng. Đối chiếu trên thiết bị thật. |
| 31/12/2026 | v1.53–v1.60 · [Một chỗ trên thảm](README.md#một-chỗ-trên-thảm), bóng len, Vá và xưởng | Node 245/245. Playwright 277/280, chạy lại 32/32 đạt sau sửa. Mở Nhà bật loa Chromium 50,6 → 29,9 ms, WebKit 28 → 28 ms. P95 khi chơi cao nhất 17,5/18 ms, 0/1.340 khoảng trên 50 ms. Lần đầu tải 133.701 byte, FCP và LCP 752,8/203,7 ms. Performance, SEO, Best Practices và Accessibility đều 100. Chờ kiểm tra thiết bị thật và tên miền. |
| 31/12/2026 | v1.61–v1.64 · [Rạp bóng tí hon](README.md#rạp-bóng-tí-hon), ba cảnh, hai đèn và một màn diễn cùng Vá | Node 249/249, Playwright 288/288 và chạy lại 32/32 ca liên quan sau chỉnh sửa. 288 bố cục, 67 cảnh thử mỗi trình duyệt. P95 17,4–18,6 ms, một khoảng 246 ms trên WebKit, 0/901 khoảng trên 50 ms khi đo lại. Lighthouse 100 ở cả bốn hạng mục, FCP/LCP 757,7 và 207,2 ms, tải đầu +126 byte. Cần đo tiếp trên thiết bị thật và tên miền phát hành. |
| 31/12/2026 | v1.64.1–v1.65 · [Nhìn bé, đoán ý](README.md#nhìn-bé-đoán-ý), thước nước và [bưu thiếp](README.md#bưu-thiếp-sau-buổi-diễn) | Node 254/254, Playwright 296/296, 448 bố cục. P95 18–19 ms, 0/1.852 khoảng trên 50 ms. Lighthouse 100 cả bốn mục, FCP/LCP 751,4 và 201,5 ms, tải đầu +1.294 byte. Tiếp tục đo trên thiết bị thật và tên miền phát hành. |
| 31/12/2026 | v1.66 · [Bé dẫn đường](README.md#bé-dẫn-đường) | Node 256/256, Playwright 306/306, 128 bố cục. P95 17,5–18 ms, 0/1.965 khoảng trên 50 ms. Lighthouse 100 cả bốn mục, FCP/LCP 751,8 và 202,4 ms, tải đầu +123 byte. Còn thử trên thiết bị thật và tên miền phát hành. |
| 31/12/2026 | v1.67 · [Bé tìm chỗ nghỉ](README.md#bé-tìm-chỗ-nghỉ) và [Phòng 3D](README.md#phòng-3d) | Node 257/257, Playwright 312/312. 3D kéo bóng P95 17,4–18 ms ở DPR 1, 0/587 khoảng trên 50 ms khi đo riêng. Trang chính Lighthouse 100 cả bốn mục, tải đầu +2.609 byte. Còn thử máy thật và tên miền phát hành. |
| 31/12/2026 | v1.67.1 · [Dáng đi và ánh sáng phòng 3D](README.md#phòng-3d) | Node 261/261, Playwright 312/312 và nhóm 3D sau bổ sung 8/8. P95 bước đi 17,3/18 ms, có khựng trên Chromium. Trang chính Lighthouse giữ 100 cả bốn mục, tải đầu giảm 5 byte. Còn thử trên máy thật và tên miền phát hành. |
| 31/12/2026 | v1.67.2 · [Bé tự đi dạo, vuốt lông và vỗ tay](README.md#phòng-3d) | Node 262/262. Playwright 315/318, chạy lại hai nhóm liên quan đạt 18/18. P95 đi dạo, gọi và vuốt 17,5/18 ms, 0/1.016 khoảng trên 50 ms. Lighthouse trang chính 100 cả bốn mục, tải đầu tăng 36 byte. Còn kiểm tra điện thoại thật và tên miền phát hành. |
| 31/12/2026 | v1.68 · [Cuộn len, bữa ăn và trò chơi 3D](README.md#phòng-3d) | Node 265/265, Playwright 322/322, nhóm kiểm tra lại sau bổ sung 28/28. P95 đi dạo, đá bóng và gọi về 17,5/18 ms, 0/1.121 khoảng trên 50 ms. Lighthouse trang chính 100 cả bốn mục, tải đầu tăng 578 byte. Còn thử trên máy thật và tên miền phát hành. |
| 31/12/2026 | v1.69 · [Chuyển động và sáu phòng trong Nhà](README.md#phòng-3d) | Node 265/265, hai nhóm Playwright 42/42 và 42/42, kiểm tra lại vị trí nút trên hai trình duyệt. P95 vẽ mèo trong Phòng khách 18/18 ms. Khi mở và chuyển sáu phòng trên máy tính có một khoảng 54 ms. Lighthouse trang chính 100 cả bốn mục, tải đầu tăng 81 byte. Còn thử trên máy thật. |
| 31/12/2026 | v1.70 · [Xoay theo tay và chuyển phòng](README.md#phòng-3d) | Node 266/266, Playwright 42/42 lượt liên quan. Mở Nhà từ 58/75 xuống 42/55 ms, WebKit có một lần khựng 85 ms. P95 xoay 18 ms, 0/231 khoảng trên 50 ms. Trang chính +41 byte, FCP/LCP 753,2 và 203,2 ms. Lighthouse giữ 100 cả bốn nhóm. Cần thử thiết bị thật và đo trên tên miền khi phát hành. |
| 31/12/2026 | v1.71 · [Mười cảnh khám phá](README.md#phòng-3d) | Node 266/266, Playwright 56/56 lượt liên quan. P95 khi lăn bóng 18/18 ms. Bản thử tải thêm mã cảnh, trang chính +69 byte, FCP/LCP 753,3 và 203,2 ms. Lighthouse giữ 100 cả bốn nhóm. Chờ đo thiết bị thật và tên miền phát hành. |
| 31/12/2026 | v1.72 · [Chơi cùng bé](README.md#chơi-cùng-bé) | Node 269/269, Playwright 58/58 lượt liên quan. P95 vẽ cần câu WebKit từ 29 xuống 17 ms. Tải đầu +2 byte, FCP/LCP 753,1 và 203,4 ms. Lighthouse giữ 100 cả bốn nhóm. Cần đo trên iOS và Android thật. |
| 01/01/2027 | v1.78 · [Mở phòng, đổi cảnh và đóng album](#mở-phòng-3d-đổi-cảnh-và-đóng-album--v178) | Node 276/276, Playwright 78/78 bài chọn. P95 đổi phòng 20/20 ms. Tải đầu tăng 195 byte. Lighthouse giữ 100 ở cả bốn nhóm. Còn đo GPU và độ mượt trên điện thoại thật. |
| 01/01/2027 | v1.79 · [Đổi phòng và xem lại ảnh](#đổi-phòng-và-xem-lại-ảnh--v179) | Node 276/276, Playwright 78/80 rồi 8/8 lượt chạy lại. Trên CPU Chromium chậm, thời gian chờ phông mới 20 → 5 ms. Tải đầu tăng 25 byte. Performance, Accessibility, SEO và Best Practices giữ 100 tại `/`. Còn đo nhiệt và GPU trên máy thật. |
| 01/01/2027 | v1.80 · [Lần đổi phòng đầu và hai lượt đo](#lần-đổi-phòng-đầu-và-hai-lượt-đo--v180) | Node 276/276, Playwright 80/80 lượt chọn. Chờ phông đầu sau khi mở Nhà 20/4 → 4/1 ms. Tải đầu +7 byte. Performance, Accessibility, SEO và Best Practices giữ 100 trên bản build cục bộ. Còn đo nhiệt và GPU trên máy thật. |
| 01/01/2027 | v1.81 · [Album và hai lượt chơi dài](#album-và-hai-lượt-chơi-dài--v181) | Node 276/276, Playwright 372/374 rồi 8/8 lượt kiểm tra lại. P95 hai lượt WebKit 10 phút đều 18 ms. Tải đầu +4 byte. Performance, Accessibility, SEO và Best Practices giữ 100 tại `/`. Cần đo trên điện thoại thật. |
| 01/01/2027 | v1.82 · [Bé rình cuộn len](#bé-rình-cuộn-len--v182) | Node 280/280, build đạt. JS tải đầu −0,01 kB, Preview +0,59 kB gzip. SEO kiểm tra tĩnh. Chưa chạy trình duyệt theo yêu cầu. |
| 01/01/2027 | v1.83–1.90 · [Nếp sinh hoạt và Chiếc chuông cuối hẻm](#nếp-sinh-hoạt-và-chiếc-chuông-cuối-hẻm) | Node 289/289, build và SEO tĩnh đạt. JS tải đầu +0,34 kB, Preview +1,65 kB gzip so với v1.82. Chưa đo trình duyệt theo yêu cầu. |
| 01/01/2027 | v1.91–1.93 · [Mật hiệu cửa sổ và bộ ảnh Sỏi](#mật-hiệu-cửa-sổ-và-bộ-ảnh-sỏi) | Node 294/294, build và SEO tĩnh đạt. Tải đầu +0,16 kB JS gzip. Preview giữ nguyên. Chưa chạy trình duyệt theo yêu cầu. |
| 01/01/2027 | v1.94–1.96 · [Bé đạp sữa](#bé-đạp-sữa) | Node 301/301, build và SEO tĩnh đạt. Tải đầu +0,21 kB JS gzip, Preview +0,38 kB. Chưa chạy trình duyệt theo yêu cầu. |
| 01/01/2027 | v1.97–1.99 · [Nối bong bóng và tối ưu sân chơi](#nối-bong-bóng-và-tối-ưu-sân-chơi) | Node 306/306, build và SEO tĩnh đạt. Tải đầu và Preview giữ nguyên. Chưa chạy trình duyệt theo yêu cầu. |
| 01/01/2027 | v2.00–2.03 · [Tập thử và Hội chân mèo](#tập-thử-và-hội-chân-mèo) | Node 312/312, build và SEO tĩnh đạt. JS tải đầu tăng 0,14 kB gzip, Preview và Three.js giữ nguyên. Chưa chạy trình duyệt theo yêu cầu. |
| 01/01/2027 | v2.04–2.06 · [Nhảy đệm và lịch Hội](#nhảy-đệm-và-lịch-hội) | Node 318/318, build và SEO tĩnh đạt. Home cùng gói lượt chơi giảm 3,17 kB gzip, PlayRoom tăng 5,02 kB. Chưa chạy trình duyệt theo yêu cầu. |
| 01/01/2027 | v2.07 · [Nét mặt khi cần chăm](#nét-mặt-khi-cần-chăm) | 324/324 kiểm thử Node, build và SEO tĩnh đạt. JS tải đầu thêm 1,13 kB gzip. Chưa đo trên trình duyệt và điện thoại thật. |
| 01/01/2027 | v2.08 · [Bé dẫn tới khay](#bé-dẫn-tới-khay) | 327/327 kiểm thử Node, build và SEO tĩnh đạt. JS tải đầu thêm 0,18 kB gzip. Chưa chạy E2E và đo trên thiết bị thật. |
| 01/01/2027 | v2.09 · [Bụi trên lông và khay đầy](#bụi-trên-lông-và-khay-đầy) | Node 331/331, build và SEO tĩnh đạt. JS tải đầu +0,53 kB gzip. P95 ngoại tuyến 16,7–18 ms, không có khoảng trên 50 ms. Cần đo Lighthouse và kiểm tra điện thoại thật. |
| 01/01/2027 | v2.10 · [Mười lăm giây cuối](#mười-lăm-giây-cuối) | 331/331 Node, 38/38 E2E chọn lọc, build và SEO tĩnh đạt. JS đầu giữ nguyên. P95 3D qua Metal 16,7 ms, WebKit 18 ms. SwiftShader chậm, cần thử thêm trên điện thoại thật. |
| 02/01/2027 | v2.24 · [Chuyến tàu giấy](#chuyến-tàu-giấy) | 361/361 Node và 40/40 ca trình duyệt chọn lọc. P95 tàu 16,8/18 ms, không có khoảng trên 50 ms. JS đầu +0,16 kB gzip. SEO tĩnh đạt, cần đo Lighthouse và thử máy thật. |
| 02/01/2027 | v2.24.1 · [Chăm trực tiếp trong nhà](#chăm-trực-tiếp-trong-nhà) | 366/366 Node, 44/44 lượt trình duyệt chọn lọc. P95 dọn sàn 16,8/18 ms, không có khoảng trên 50 ms. SEO tĩnh đạt. Chờ đo Lighthouse và máy thật. |
| 02/01/2027 | v2.24.2 · [Đập tay và vồ bướm giấy](#đập-tay-và-vồ-bướm-giấy) | 368/368 Node, 50/50 lượt trình duyệt chọn lọc. P95 vồ bướm 16,7/18 ms, không có khoảng trên 50 ms. JS đầu +0,05 kB gzip. SEO tĩnh đạt, chờ Lighthouse và máy thật. |
