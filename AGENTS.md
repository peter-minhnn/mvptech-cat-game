# Kế hoạch phát triển Mèo Ơi!

Mỗi khi lập kế hoạch hoặc thêm việc mới, luôn đưa **hiệu năng, tốc độ tải, SEO và Best Practices** vào kế hoạch theo [bốn mục kiểm tra trong PROGRESS.md](PROGRESS.md#kiểm-tra-cho-mỗi-thay-đổi). Khi hoàn thành, ghi kết quả so với lần đo trước. Nếu chưa đo được mục nào, ghi rõ lý do và bước cần làm tiếp.

## Hình ảnh và cảm giác tương tác

- Giữ nét pixel, bảng màu, phông chữ và đúng bé mèo của người chơi. Vẽ vật phẩm trên nền trong suốt để hòa vào cảnh. Tránh nền vuông, viền thẻ quanh từng món, lớp màu phủ, hiệu ứng sáng và trang trí rập khuôn. Chỉ dùng nền khi cần cho bối cảnh hoặc để nội dung dễ đọc.
- Với thao tác nắm, kéo, trượt, lăn hoặc thả, luôn có phản hồi theo chuyển động của tay. Thể hiện lúc nhấc lên, bám ngón tay hoặc chuột, đến đúng chỗ và đặt xuống. Vật lăn xoay theo quãng đường. Khi thả hụt hoặc hủy, vật trở lại nhẹ nhàng, giữ nguyên tiến độ.
- Giữ chuyển động mượt trên điện thoại. Ưu tiên transform và cập nhật trực tiếp khi kéo, tránh render React mỗi khung hình. Tôn trọng cài đặt giảm chuyển động của game và thiết bị. Luôn có cách chạm hoặc dùng bàn phím, giữ nút hành động ở chân bảng và tránh che vùng chơi.
- Thử kéo đúng, kéo hụt, hủy, xoay máy và tải lại. Đo P95 khoảng cách khung hình và số khoảng trên 50 ms khi bật loa, mưa và chuyển động. Ghi kết quả cùng bốn mục kiểm tra ở trên.
