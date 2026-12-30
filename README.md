# Mèo Ơi!

Game nuôi mèo tiếng Việt, chạy trong trình duyệt trên điện thoại và máy tính. Mỗi ngày người chơi chăm một bé mèo, làm thêm tối đa ba ca và giữ lời hứa đón bé về nhà.

## Chạy tại máy

Dùng Node.js 22.13 trở lên và npm.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra. Để kiểm tra trước khi phát hành, chạy `npm test`, `npm run build`, rồi `npm run preview`. Bản web tĩnh nằm trong `dist/`. Game vẽ mèo và khung cảnh bằng Canvas. Âm thanh và phông chữ được phục vụ tại chỗ.

## Chơi thử

- Bấm **Lại gần** hoặc chạm vào mèo. Chọn một trong ba cách đón, đặt tên và giữ nút ký giấy hứa một giây. Khi mua mèo con, người chơi có thể ghé thăm và đổi tên trước khi ký vào ngày 5.
- Chạm **Bụng**, **Sạch**, **Khỏe** và **Vui** để chăm bé. Chạm tên bé hoặc mức gắn bó để xem chi tiết. Hàng nút dưới cho phép cho ăn, dọn cát, chải lông và chơi. Chạm **Khỏe** hoặc dấu cộng đỏ để khám. Xem giấy hứa trên tường, thẻ điểm danh và báo cáo trong **Nhật ký**.
- Vào **Cài đặt → Chơi thử nhiều ngày** để bật chuyển ngày thủ công. Chạm ngày bên cạnh tên bé hoặc dùng **Sang ngày mới** trong cài đặt. Sau khi tắt đèn cũng có thể sang ngày ngay từ thanh dưới.
- Ngày thử ảnh hưởng trực tiếp đến bản lưu. Dùng hồ sơ trình duyệt riêng nếu muốn thử bỏ bê, hồi sinh hay gửi trạm mà vẫn giữ tiến trình chính.
- Trình duyệt có thể yêu cầu thao tác đầu tiên để phát tiếng. Chạm bong bóng thoại để nghe bé kêu.
- Trong phòng khách, bé tự kêu cách nhau 7–12 giây khi đói, 14–22 giây khi ốm, 18–30 giây khi bình thường và 25–40 giây khi vui. Bé ngừng gọi khi ngủ, nằm viện, khi bạn mở bảng khác, ẩn tab hoặc tắt loa.

## Dữ liệu và lựa chọn cho bản thử

Tiến trình nằm trong `localStorage` với khóa `meo-oi-v1`, riêng cho từng trình duyệt và địa chỉ web. Ngày đổi theo lịch địa phương của thiết bị. Khi quay lại, game tính số ngày đã trôi qua. Không có máy chủ tài khoản, đồng bộ đám mây, thông báo ngoài game hay giao dịch tiền thật.

- Người chơi bắt đầu với 600 xu. Thu khoản đầu tiên theo cách đón bé, phần còn lại ghi vào sổ phòng khám. Bé nhặt ngoài đường được khám ngay cả khi chưa có xu.
- Ca làm kéo dài 30 giây. Mục tiêu là 5 điểm để nhận tiền. Ca không đạt có thể thử lại. Phụ trạm được tặng bóng len để chơi với bé.
- Mỗi lần chăm đủ tăng một ngày gắn bó. Mốc 30 ngày dùng số liệu tích lũy từ khi bé về nhà. Thẻ PNG có thể tải về để tự chia sẻ.
- Người trông làm việc từ ngày mai. Ngày đã thuê được bảo vệ và không mất thêm tiền ăn, cát. Dấu chân và gắn bó chỉ tăng khi người chơi tự chăm.
- Khi bé mất mạng, viện giữ bé trong 7 ngày tính từ lúc quay lại. Nếu quá hạn, bé vào album. Chế độ trẻ em dùng kết thúc ở trạm cứu hộ. Ảnh từ chủ mới được mô phỏng theo tuần trong album.

## Mã nguồn

| Tệp | Phần phụ trách |
| --- | --- |
| `src/game.ts` | Lịch, chi phí, chăm sóc, gắn bó, 9 mạng, chuyển nhà |
| `src/main.tsx`, `src/shared.tsx` | Lưu tiến trình, âm thanh, điều hướng, giao diện dùng chung |
| `src/Intro.tsx`, `src/Home.tsx` | Mở đầu, giấy hứa, phòng khách và trạng thái chờ |
| `src/Care.tsx`, `src/Work.tsx` | Thao tác chăm sóc, cửa hàng và sáu việc làm thêm |
| `src/Life.tsx`, `src/events.ts` | Nhật ký, xuất PNG, chuyện trong nhà, cài đặt và album |
| `tests/game.test.ts` | Kiểm thử các quy tắc theo ngày bằng Node.js |

## Giao diện pixel art

- [src/pixel.css](src/pixel.css) định nghĩa bảng màu, đơn vị lưới `--px`, phông VT323 hỗ trợ tiếng Việt, nút, khung, thanh công cụ và hộp thoại. Dùng `.box` cho khung, `.gold` cho hành động chính, `.soft` cho nút phụ. Dùng `Sheet`, `Line` và `Actions` từ [src/shared.tsx](src/shared.tsx) khi thêm màn mới.
- [src/style.css](src/style.css) bố trí màn mở đầu và đón mèo. [src/home.css](src/home.css) bố trí phòng, chăm sóc, nhật ký và việc làm thêm.
- [src/pixels.ts](src/pixels.ts) vẽ mèo trên lưới 112 × 112. [src/scenes.tsx](src/scenes.tsx) vẽ cảnh mưa và phòng khách. [src/icons.tsx](src/icons.tsx) chứa biểu tượng SVG theo lưới 16 × 16. Tranh WebP cũ được giữ trong `artwork/original/`, ngoài bản build.
- [src/audio.ts](src/audio.ts) giải mã tiếng mưa bằng Web Audio, bỏ 80 ms ở hai đầu, trộn chồng 1,25 giây và lặp trực tiếp trên bộ đệm. Các lần kêu dùng lại cùng bản ghi với âm lượng, cao độ và khoảng nghỉ tùy trạng thái. Hai tệp MP3 gốc trong `public/sounds/` được tạo bằng Sound.
