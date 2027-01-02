# Kế hoạch phát triển Mèo Ơi!

Mỗi khi lập kế hoạch hoặc thêm việc mới, luôn đưa **hiệu năng, tốc độ tải, SEO và Best Practices** vào kế hoạch theo [bốn mục kiểm tra trong PROGRESS.md](PROGRESS.md#kiểm-tra-cho-mỗi-thay-đổi). Khi hoàn thành, ghi kết quả so với lần đo trước. Nếu chưa đo được mục nào, ghi rõ lý do và bước cần làm tiếp.

## Hướng chơi đã chốt

- Tiếp tục phát triển căn nhà theo góc nhìn thứ nhất (FPP). Rê chuột xoay camera kể cả lúc cầm đồ. Tay và dụng cụ giữ vị trí theo camera, chỉ vươn ra khi có thao tác. Không gắn tay vào tọa độ con trỏ khi nhìn quanh. Chọn vật bằng tia qua tâm màn hình, chuột trái hoặc E để dùng. Giữ khóa chuột, phương án dự phòng trong cửa sổ, phím tắt và thao tác cảm ứng riêng.
- Ưu tiên tính năng có thể chơi trực tiếp trong nhà, có phản hồi của bé, câu chuyện và kỷ vật gắn với từng bé. Lưu tiến độ qua từng chặng, hỗ trợ bản lưu cũ và chế độ thử độc lập. Kiểm tra cả đường vào, tạm dừng, quay lại và kết thúc.

## Hình ảnh và cảm giác tương tác

- Dùng duy nhất phòng 3D ở `/` theo [mockup](artwork/meo-oi-3d-mockup.png), bé đầu tròn, chân ngắn, vật liệu mờ, phòng hồng ấm và giao diện pixel. Liên kết cũ `/?3d=1` mở cùng bản lưu. Giữ chế độ thử nhiều ngày và bàn kiểm tra độc lập. Nếu máy thiếu WebGL 2, hiện hướng dẫn và nút thử lại.
- Ưu tiên chuyển động mượt và code dễ bảo trì. Tách dựng hình, điều khiển chuyển động và dữ liệu game. Dùng thời gian thực cho hoạt ảnh, tránh cấp phát và render React từng khung hình, giới hạn độ phân giải, dừng khi khuất và giải phóng tài nguyên GPU. So riêng độ mượt, tải đầu và tải 3D sau mỗi thay đổi. Kiểm tra trên thiết bị thật trước khi phát hành.

- Giữ nét pixel, bảng màu, phông chữ và đúng bé mèo của người chơi. Vẽ vật phẩm trên nền trong suốt để hòa vào cảnh. Tránh nền vuông, viền thẻ quanh từng món, lớp màu phủ, hiệu ứng sáng và trang trí rập khuôn. Chỉ dùng nền khi cần cho bối cảnh hoặc để nội dung dễ đọc.
- Với thao tác nắm, kéo, trượt, lăn hoặc thả, luôn có phản hồi theo chuyển động của tay. Thể hiện lúc nhấc lên, bám ngón tay hoặc chuột, đến đúng chỗ và đặt xuống. Vật lăn xoay theo quãng đường. Khi thả hụt hoặc hủy, vật trở lại nhẹ nhàng, giữ nguyên tiến độ.
- Giữ chuyển động mượt trên điện thoại. Ưu tiên transform và cập nhật trực tiếp khi kéo, tránh render React mỗi khung hình. Tôn trọng cài đặt giảm chuyển động của game và thiết bị. Luôn có cách chạm hoặc dùng bàn phím, giữ nút hành động ở chân bảng và tránh che vùng chơi.
- Thử kéo đúng, kéo hụt, hủy, xoay máy và tải lại. Đo P95 khoảng cách khung hình và số khoảng trên 50 ms khi bật loa, mưa và chuyển động. Ghi kết quả cùng bốn mục kiểm tra ở trên.
