# Mèo Ơi!

Game nuôi mèo tiếng Việt, chạy trong trình duyệt trên điện thoại và máy tính. Mỗi ngày người chơi chăm một bé mèo, làm thêm tối đa ba ca và giữ lời hứa đón bé về nhà.

## Chạy tại máy

Dùng Node.js 22.13 trở lên và npm.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra. Chạy `npm run build` để tạo bản web tĩnh trong `dist/`, rồi `npm run preview` để xem tại máy. Game vẽ mèo và khung cảnh bằng Canvas. Âm thanh và phông chữ được phục vụ tại chỗ.

## Kiểm tra trước khi phát hành

Sau `npm ci`, cài hai trình duyệt khi chạy lần đầu hoặc sau khi nâng cấp Playwright.

```sh
npx playwright install chromium webkit
npm run check
```

`npm run check` chạy kiểm thử luật chơi, kiểm tra TypeScript, build và chơi thử trên Chromium cùng WebKit. Playwright tự mở và tắt Vite preview tại `http://127.0.0.1:4177`. Cổng này cần trống. Mỗi bài có phiên trình duyệt riêng, không đụng đến bản lưu đang chơi. Game phát hành không tải Playwright.

| Muốn kiểm tra | Lệnh |
| --- | --- |
| Luật chơi và bản lưu, không cần trình duyệt | `npm test` |
| Giao diện trên cả hai trình duyệt | `npm run test:e2e` |
| Một trình duyệt, có cửa sổ để quan sát | `npm run test:e2e -- --project=webkit --headed` |
| Một tình huống, ví dụ trò cần câu | `npm run test:e2e -- -g "Cần câu"` |

Khi có lỗi, xem ảnh chụp và `trace.zip` trong `test-results/` trước khi chạy lại. Dùng lệnh `npx playwright show-trace` kèm đường dẫn tệp mà Playwright in ra để xem từng thao tác, giao diện và yêu cầu mạng.

Các bài này kiểm tra thao tác cảm ứng, bàn phím, tải lại giữa lượt, tách bản thử, xuất PNG, điều khiển âm thanh và một số điều kiện SEO. Đo thời gian tải bằng [quy trình Lighthouse](PROGRESS.md#kiểm-tra-cho-mỗi-thay-đổi) riêng. Cần nghe thử loa và kiểm tra độ mượt trên điện thoại thật.

## Thử trên điện thoại

Các cảnh đều dùng tính năng của game chính. Khi chơi ở `/`, bạn mở từng hoạt động theo tiến độ của bé. Để đến **Theo dấu chân Mực**, gặp các bạn bên cửa sổ từ ngày 7, hoàn thành đêm hội rồi hồi âm bưu thiếp. Sau khi tìm quà, bạn có thể mơ cùng bé, trồng hoa và đón khách. **Kết quả** là nút riêng của trang đo.

Thêm `?kiemtra=1` vào cuối địa chỉ game, ví dụ `http://localhost:5173/?kiemtra=1` trên máy đang chạy Vite. Để thử trên điện thoại cùng mạng Wi-Fi riêng, chạy `npm run build` rồi `npm run preview -- --host 0.0.0.0`. Trên điện thoại, mở địa chỉ **Network** mà Vite in ra và thêm `?kiemtra=1`. Dừng máy chủ bằng Ctrl+C khi xong.

Mỗi cảnh tạo dữ liệu mẫu trong `sessionStorage` của thẻ hiện tại. Bản chính và bản chơi thử nhiều ngày vẫn ở `localStorage`. Tải lại trang để chọn lại cảnh hoặc chạm **Về game** để mở bản lưu trên cùng địa chỉ. Trang đo chỉ tải khi được yêu cầu.

| Cảnh | Cách thử |
| --- | --- |
| Hành trình của bé | Bé Cam đã tìm được một dấu xanh. Chạm **Chụp ảnh** để xem cách mở, bấm **Hôm nay** rồi **Tìm tiếp**. Thử xoay máy, đóng trò và chọn **Kết quả**. |
| Khách ghé vườn · Bướm Mơ | Chạm bướm, mời bạn đậu trên đầu bé rồi **Chụp ảnh**. Thử **Lưu ảnh**, chọn **Về với bé** rồi **Kết quả**. |
| Khách ghé vườn · Sẻ Nâu | Chọn **Làm quen**, chạm chậu hoa rồi **Đổi chỗ**. Thử xoay máy, chụp ảnh và xem lại trong **Nhật ký → Album**. |
| Vườn sao · Gieo hạt | Chọn màu chậu, bấm **Gieo hạt** rồi chạm ba giọt sương theo thứ tự tùy thích. Khi mầm nhú lên, chọn **Về với bé** để xem chậu bên cửa sổ. |
| Vườn sao · Hoa nở | Chạm vào bé, xoay máy rồi tưới nụ bằng nút **Hứng sương**. Chọn **Về với bé** rồi **Kết quả**. |
| Mơ cùng bé · Cá bông | Chọn **Sao vàng** hoặc **Mây hồng**, chạm cá rồi chạm trăng. Bấm **Ngủ ngon** rồi **Kết quả**. |
| Mơ cùng bé · Gối trái tim | Thắp hai dấu chân theo thứ tự bạn thích rồi chạm trái tim. Thử xoay máy giữa các bước. Bấm **Ngủ ngon** rồi **Kết quả**. |
| Theo dấu chân Mực | Bấm **Đánh hơi**, lần theo ba dấu xanh rồi chạm nơ vàng để mở quà. Thử xoay máy giữa lúc bé chạy và bấm **Kết quả** khi chơi xong. |
| Bưu thiếp từ khu phố | Lật thiếp để đọc lời Mực, chọn **Đỏ son** hoặc **Xanh biển** rồi lưu ảnh. Chạm lại để xem mái nhà. |
| Bạn bên cửa sổ | Chạm vào tranh để gọi Mây. Chọn **Cắt sao** hoặc **Cắt lá**, lật về lần gặp trước rồi trở về phòng để xem kết quả. |
| Góc riêng của bé | Thử vài mẫu giỏ và thảm, xoay ngang rồi đặt giỏ cá voi. Chờ bé đi tới giỏ, nằm xuống và vểnh tai nghe bong bóng. |
| Dạy bé đập tay | Chạm vào tranh, mở **Bí mật ngày mưa**, ghé nhìn rồi đập tay với bé. Đóng bảng để xem kết quả. |
| Mưa và tiếng mèo | Chạm **Meo…**, chuyển ứng dụng rồi quay lại. Nghe xem mưa có tiếp tục và mèo có chào một lần. Thử lại khi tắt loa. |
| Tiếng chuông | Chạm **Rung chuông** trước và ngay sau khi chuyển ứng dụng. Kiểm tra tiếng ở lần chạm đầu. Đóng bảng chơi. |
| Cần câu mèo | Bấm **Bắt đầu**. Chạm luân phiên bên phải và trái 6 lần, đợi bé tiếp đất giữa hai lần chạm. Thử xoay máy. |
| Ảnh từ nhà mới | Mở **Ảnh mới nhất** từ Nhật ký, lật ảnh và đổi tuần. Đóng album. Để đo lần tải đầu, dùng thẻ riêng tư mới và chọn cảnh này trước. |

Chạm **Kết quả** để dừng đo. Với cảnh âm thanh, chọn **Nghe rõ** hoặc **Mất tiếng** theo những gì bạn nghe. Game không dùng micro hay tự gửi số liệu. **Sao chép** tạo bản tóm tắt, có ô chọn văn bản nếu trình duyệt chặn ghi vào bộ nhớ tạm.

Trang đo khoảng cách giữa các khung hình khi game hiển thị, số khoảng trên 50 ms và số lần quay lại. P95 là mức mà 95% số khoảng không vượt quá. Với cần câu, lấy trung vị từ khi chạm đến khung hình đầu ghi nhận mèo đổi vị trí hoặc hướng. Với album, đo từ khi chọn ảnh đến khung hình đầu có tranh. Đây là số đo trong trình duyệt, không đo độ trễ của loa hay thời điểm màn hình vật lý đổi màu.

## Chơi thử

- Bấm **Lại gần** hoặc chạm vào mèo. Chọn một trong ba cách đón rồi bấm **Chọn mèo và đặt tên**. Chạm từng bé để xem trước. Giữ nút ký giấy hứa một giây. Khi mua mèo con, bạn có thể ghé thăm và đổi tên trước khi ký vào ngày 5.
- [Bảng chọn 9 ngoại hình](artwork/kitten-picker.png) gồm Mướp cam, Mướp xám, Trắng sữa, Tam thể, Tuxedo, Xiêm, Anh lông ngắn, Mun và Ba Tư. Cả ba cách đón đều có đủ chín lựa chọn. Chi phí, ngày đón và tính cách ban đầu phụ thuộc vào cách đón.
- Để đổi ngoại hình cho bé đang nuôi, chạm **tên bé → Đổi ngoại hình**, chọn mẫu rồi bấm **Áp dụng**. Đổi miễn phí và giữ nguyên tiến trình. Ảnh trong phòng của bé được vẽ lại theo ngoại hình hiện tại. Những bé đã chuyển nhà giữ ngoại hình riêng trong album.
- Chạm **Bụng**, **Sạch**, **Khỏe** và **Vui** để chăm bé. Chạm tên bé hoặc mức gắn bó để xem chi tiết. Hàng nút dưới cho phép cho ăn, dọn cát, chải lông và chơi. Chạm **Khỏe** hoặc dấu cộng đỏ để khám. Xem giấy hứa trên tường, thẻ điểm danh và báo cáo trong **Nhật ký**.
- Bật **Cài đặt → Chơi thử nhiều ngày** để tạo bản sao. Chạm vào ngày bên cạnh tên bé hoặc chọn **Sang ngày mới** trong cài đặt để đi tiếp 1, 3, 7 hay 30 ngày. Những ngày bỏ qua vẫn tính là vắng mặt trong bản thử.
- Bản thử chỉ chuyển ngày khi bạn chọn và vẫn mở lại sau khi tải lại trang. Chạm **Thử** màu vàng, tắt **Chơi thử nhiều ngày** rồi chọn **Về bản chính** để xóa bản sao. Xu, ảnh và lựa chọn khi thử không chuyển về. **Bản chính vẫn theo lịch thật**, kể cả những ngày bạn dùng bản thử.
- Âm thanh mặc định bật. Nếu trình duyệt chặn tự phát, chạm vào màn hình để nghe. Nút loa nhớ lựa chọn tắt tiếng. Game ngừng phát khi ẩn trang và thử phát lại khi bạn quay về.
- Trong phòng khách, bé tự kêu cách nhau 7–12 giây khi đói, 14–22 giây khi ốm, 18–30 giây khi bình thường và 25–40 giây khi vui. Bé ngừng gọi khi ngủ, nằm viện, khi bạn mở bảng khác, ẩn tab hoặc tắt loa.

## Hành trình của bé

Từ phòng khách, mở **Nhật ký → Hành trình của bé**. Bản đồ dùng ngày ở nhà và kỷ niệm của bé đang nuôi. Bạn có thể vào ngay bằng bản lưu cũ. Dấu tích xanh đánh dấu mốc đã hoàn thành. Ô vàng gợi ý việc tiếp theo. Chạm mốc đã mở để vào hoạt động, hoặc chạm ổ khóa để đọc gợi ý rồi chọn **Hôm nay**.

| Mốc | Khi nào hoàn thành |
| --- | --- |
| [Gặp bạn](#bạn-bên-cửa-sổ) | Gặp Mây từ ngày 7, làm quen với Tép và Nếp, dự đêm hội ở lần gặp thứ bảy. |
| [Bưu thiếp](#bưu-thiếp-từ-khu-phố) | Ba ngày sau đêm hội, đọc thư của Mực và hồi âm bằng một dấu chân. |
| [Tìm quà](#theo-dấu-chân-mực) | Tìm ba dấu cùng màu rồi mở quà. Bản đồ nhớ cả hộp quà chưa mở. |
| [Giấc mơ](#mơ-cùng-bé) | Chăm bé đủ, tắt đèn và đi hết ba chặng trong mơ. |
| [Vườn sao](#vườn-sao-bên-cửa-sổ) | Gieo hạt mang về lúc thức dậy, hứng sương trong hai ngày cho hoa nở. |
| [Chụp ảnh](#khách-ghé-vườn) | Mời khách đậu trên hoa hoặc trên đầu bé rồi chụp ảnh. |

Tấm ảnh đầu tiên hoàn tất **6/6 mốc**. Muốn gặp vị khách còn lại, chọn lối khác trong giấc mơ để tìm hạt thứ hai. Nút ở cuối bản đồ thay đổi theo tiến độ. Khi bé đang ốm hoặc dỗi, bạn sẽ thấy gợi ý chăm bé trước. Mở bản đồ và xem gợi ý đều miễn phí.

Nhật ký hiển thị 30 dòng mới nhất. Chọn **Đọc thêm** để đọc tiếp từng nhóm 30 dòng, hoặc **Xem tất cả** khi còn nhiều trang. Các dòng cũ vẫn được giữ trong bản lưu.

[Xem bản đồ khi bé đang tìm quà](artwork/journey.png)

## Khám phá phòng khách

Sau khi cho ăn, để màn hình phòng khách mở khoảng 9 giây. Bé có thể nhảy lên bậu cửa, chui vào hộp, ngủ trong giỏ hoặc tha bóng về. Khi bé dừng ở một góc, chạm vào bé để chơi cùng. Khi tắt chuyển động hoặc bật giảm chuyển động trên thiết bị, bạn vẫn có thể chạm vào từng đồ vật.

- Chạm **cửa sổ**, **tủ gỗ**, **chậu cây**, **giỏ ngủ** hoặc **bóng len**. Mua thêm **cây cào** trong cửa hàng để mở góc thứ sáu. Chạm ba lần theo vị trí mũi tên hoặc vuốt từ trên xuống ở cây cào. Trò đang mở tự lưu từng bước trong ngày.
- Chạm **khung ảnh** hoặc vào **Nhật ký → Khoảnh khắc** để xem 10 ảnh và gợi ý tìm ảnh còn thiếu. Tấm đầu tiên tự treo lên tường. Chọn một tấm khác rồi bấm **Treo lên tường** để đổi. Chơi lại vẫn giữ ngày chụp đầu tiên.
- Chạm **tên bé** để xem tính cách. Bé có thể quấn người, tinh nghịch, nhút nhát hoặc ham ăn. Cách chăm và các trò vừa chơi ảnh hưởng tới những nơi bé thích ghé. Mỗi góc chỉ tác động một lần mỗi ngày. Chơi trong phòng không thay cho các việc chăm hằng ngày.
- Ánh sáng theo giờ thiết bị, chuyển sang hoàng hôn lúc 17 giờ, đêm lúc 19 giờ và sáng lúc 6 giờ. Thời tiết mô phỏng theo tuần kể từ ngày đón bé. Ngày thứ 3 có mưa, ngày thứ 6 có giông và ngày thứ 7 có khách bên cửa sổ.

## Góc riêng của bé

Mở **Cửa hàng → Trang trí phòng** khi bé thức và có thể chơi. Chọn **Giỏ ngủ** hoặc **Thảm** rồi chạm từng mẫu để xem bé thử đồ. Chạm vào tranh để xem lại động tác và gọi bé. Dấu tích xanh chỉ món đang đặt trong phòng.

| Giá mỗi món | Giỏ ngủ | Thảm |
| --- | --- | --- |
| Có sẵn | Giỏ mây | Thảm xanh |
| 60 xu | Giỏ dâu | Thảm cúc |
| 90 xu | Giỏ cá voi | Thảm cá koi |
| 120 xu | Giỏ trăng non | Thảm sao băng |

Chỉ **Mua & đặt** mới trừ xu. Cửa hàng để dành tiền ăn và cát còn cần hôm nay. Đồ đã mua thuộc về căn nhà, có thể **Đặt miễn phí** kể cả khi đón bé khác. Tải lại trong lúc xem thử sẽ hiện mẫu đang dùng. Mua đồ trong bản thử chỉ thay đổi bản thử.

Khi bật chuyển động, bé đến thử đồ vừa đặt. Chạm bé trong giỏ để khám phá hoặc chạm bé đang nghịch thảm để mở bảng chơi. Khi giảm chuyển động, bạn vẫn có thể thử mẫu, chạm giỏ và dùng nút **Chơi**.

[Xem bé thử giỏ dâu, giỏ cá voi và thảm cúc](artwork/decor.png)

## Bé dần tin bạn

Chạm **tên bé** để mở **Gắn bó**, rồi chọn một cảnh trong **Kỷ niệm của hai đứa**. Khi vừa mở một mốc mới, bạn cũng có thể chạm ô trái tim dưới các chỉ số sau khi chăm đủ và đọc thư trong ngày. Chạm tranh hoặc dùng các nút bên dưới để tương tác.

| Mốc | Kỷ niệm | Bé làm gì |
| --- | --- | --- |
| 3 ngày gắn bó | Chiếc mũi ướt | Đưa tay rồi chờ bé tự đến ngửi. |
| 10 ngày gắn bó | [Cái dụi má đầu tiên](artwork/bond.png) | Chạm bên trái hoặc phải rồi gãi cằm. Ở mức Người quen, bé nghiêng về bên má bạn xoa lần đầu khi đón bạn. |
| 14 dấu chân | Nắng trên bộ lông | So với hôm mới đón, chải lông cho bé dưới nắng. |
| 30 ngày gắn bó | Tiếng chân sau cửa | Gõ cửa, gọi tên bé rồi nhìn bé chạy ra đón. |
| 100 ngày gắn bó | Chung một giấc mơ | Đắp chăn rồi tắt đèn để bé ngủ trên tay áo. Khi bạn về, bé nằm ngửa khoe bụng. |

Mỗi ngày bạn tự chăm đủ bốn chỉ số, bé nhận một dấu chân và thêm một ngày gắn bó. Bỏ lỡ nhiều ngày có thể làm giảm gắn bó. Dấu chân đã nhận vẫn còn. Nếu bé ốm hoặc dỗi, hãy chăm bé trước. Khi bé đang ngủ, bạn có thể xem danh sách và chờ hôm sau để chơi.

Game lưu cảnh đang chơi trong ngày. Chọn **Để sau** rồi mở lại cùng cảnh để tiếp tục. Bạn có thể chơi lại những cảnh đủ điều kiện. Nhật ký giữ lần đầu, chơi lại không tính thêm xu, dấu chân hay gắn bó.

## Chơi cùng bé

Khi đã ăn hoặc từ ngày thứ hai, bé chào theo mức gắn bó lúc bạn mở lại phòng. Ban đầu bé chỉ vểnh tai, sau đó nhận ra mùi quen, nghiêng má và từ mức Người nhà sẽ chạy ra đón. Thử di chuột ngang thảm hoặc kéo ngón tay từ chỗ bé đang ngồi. Bé tinh nghịch đuổi xa hơn bé nhút nhát. Lúc rảnh, bé có thể khều chân, hất đồ khỏi tủ hoặc tha cần câu về. Chạm bé đang ngậm cần câu để mở trò chơi. Tắt chuyển động vẫn chơi được bằng nút **Chơi**.

Chạm **Chơi** rồi vuốt đầu để bé chớp mắt chào. Từ mức **Người quen** (10 điểm gắn bó), thử chạm má trái rồi má phải, bé sẽ dụi đầu theo tay bạn. Chạm **Rung chuông** để bé nghiêng tai. Khi tắt loa vẫn thấy bé phản ứng. Nếu giảm chuyển động, bé giữ tư thế tĩnh. Giữ ở bụng hơn ba giây để thấy bé cắn yêu.

Vào **Chơi → Trò chơi**, chọn một trò rồi bấm **Bắt đầu**. Bé đang nuôi sẽ chơi ngay trong phòng khách. Thanh điểm và đồng hồ thay cho các chỉ số chăm sóc trong 20 giây mỗi lượt.

| Trò chơi | Cách chơi |
| --- | --- |
| Cần câu mèo | Kéo chùm lông qua lại trên thảm hoặc chạm sang phía đối diện. Bé nhìn theo, chạy lấy đà và giơ chân vồ. |
| Trốn tìm | Chạm vào đôi tai ló lên ở cửa sổ, kệ sách, tủ, giỏ ngủ hoặc hộp trên thảm. |
| Chuyền bóng | Vuốt cuộn len về phía bé theo đường ngắm hoặc chạm bé để chuyền. Bé đẩy bóng lại rồi đổi chỗ. |
| Đoán chiếc hộp | Nhớ hộp bé chui vào, chờ đổi chỗ rồi chọn. Từ 3 điểm có hai lần đổi. Khi giảm chuyển động, hộp đứng yên. |
| Bắt đom đóm | Chạm đom đóm bay trong phòng để bé nhảy bắt. Trò này mở từ 19 giờ đến trước 6 giờ theo giờ thiết bị. |

Trên máy tính, sau khi bấm **Bắt đầu**, dùng các phím mũi tên để nhắm và Enter hoặc phím cách để chọn. Chơi miễn phí, không cần mua đồ. Đạt ít nhất 1 điểm khi hết giờ sẽ tính cho mục Vui nếu hôm đó chưa chơi. Kỷ lục lưu riêng theo từng trò và từng bé. Chơi lại không nhận thêm dấu chân hay quà chăm đủ.

Chạm **Tạm dừng** ở cuối màn hình để nghỉ. Khi ẩn trang, trò chơi cũng tự tạm dừng. Mở lại trong ngày rồi bấm **Tiếp tục**. Nếu đã bấm **×** để về phòng, vào **Chơi → Tiếp tục chơi**. **Bỏ lượt** xóa lượt dở. Sang ngày mới, bé giữ kỷ lục và bắt đầu lượt mới.

## Dạy bé

[Xem ảnh Bắp đập tay, Sữa nằm xuống và bí mật của Cam](artwork/skills.png)

Vào **Chơi → Dạy bé** khi bé thức, khỏe và không dỗi. Chọn một trò, làm động tác trên tranh hoặc dùng nút vàng bên dưới. Nút cũng nhận Enter và phím cách. Ba dấu chân nhỏ cho biết bé đã tập được mấy lần. Khi bé thuộc trò, bấm **Diễn lại** để xem.

| Trò | Cử chỉ trên tranh | Nút thay thế |
| --- | --- | --- |
| Đập tay | Chạm một lần | Đưa tay |
| Xoay vòng | Vẽ một vòng quanh bé theo một trong hai chiều | Ra hiệu xoay |
| Nằm xuống | Vuốt từ đầu bé xuống thảm | Hạ tay |
| Giả vờ ngủ | Chạm và giữ ít nhất 0,6 giây rồi thả | Nói khẽ |

Bé có thể ngửi tay bạn, đi nhầm hướng hoặc lăn ra khoe bụng trước khi làm đúng. Mỗi bé nhớ trò đã học qua các ngày và khi đổi ngoại hình. Tập miễn phí, không thay việc chăm hằng ngày. Diễn lại không tăng dấu chân, xu hay điểm gắn bó.

Sau bữa ăn, để phòng khách mở và bật chuyển động. Bé có thể tự khoe một trò đã thuộc. Chạm bé lúc đó để mở đúng bài tập. Bé hay được vuốt ve thích quấn người, bé hay chơi sẽ tinh nghịch hơn, bé thích ăn hay ghé tô tìm pate. Khi bạn đi làm, nhìn cạnh đồng hồ để thấy bé nằm đợi ở cửa.

**Bí mật ngày mưa** mở sau khi tập đập tay ít nhất một lần. Vào ngày mưa hoặc giông (ngày 3 và 6 trong mỗi tuần kể từ khi đón bé), mở **Dạy bé** rồi chạm ô vàng mang tên câu chuyện. Có thể tiếp tục cảnh đang dở khi trời tạnh. Kết thúc truyện, bé để lại dấu chân trên cửa kính. Vào **Nhật ký → Bí mật ngày mưa → Xem lại** để xem kỷ niệm.

## Chơi cùng Mực

Từ **ngày thứ 7** ở nhà, vào **Chơi → Chơi cùng Mực** hoặc mở **Nhật ký** khi bé thức và khỏe. Mỗi lượt có ba bước, không giới hạn thời gian. Chạm vào tranh hoặc dùng Tab và Enter để chọn. Bấm **Để lần sau** để nghỉ và tiếp tục trong ngày. Sang ngày mới, bé sẽ chọn trò theo tính cách lúc đó.

| Tính cách | Trò chơi |
| --- | --- |
| Tinh nghịch | Chuyền cuộn len qua lại rồi cùng vồ |
| Nhút nhát | Tìm đôi tai ló ra sau hộp giấy |
| Quấn người | Chớp mắt chúc nhau ngủ ngon |
| Ham ăn | Tìm đĩa bánh cá theo số lượng |

Mỗi trò mở một [ảnh đôi](artwork/muc-album.png) trong **Nhật ký → Album**. Chơi lại giữ ngày chụp đầu tiên. Các lượt này không tốn xu và không thay đổi điểm chăm sóc, gắn bó hay dấu chân.

Chạm ảnh đôi của bé đang nuôi trong **Album** để treo ngay. Bạn cũng có thể chạm **Khung ảnh** trong phòng, chọn ảnh rồi bấm **Treo lên tường**. Ảnh và chiếc kẹp trên khung cũng xuất hiện trong thẻ PNG. Ảnh của bé đã chuyển nhà vẫn xem được trong album.

## Bạn bên cửa sổ

Từ **ngày thứ 7** ở nhà, khi bé thức và khỏe, chạm **phong bì vàng** trên cửa sổ hoặc vào **Nhật ký → Gặp bạn**. Nếu vừa nhận thư của Mực, bạn có thể đọc hoặc đóng thư rồi chạm phong bì. Mỗi ngày có một lần gặp mới. Nghỉ vài ngày vẫn tiếp tục ở lần gặp đang chờ.

Chạm vào tranh để gọi bạn mèo rồi chọn một trong hai cách đáp ở cuối bảng. Mỗi bạn ghé hai lần và nhớ cách bé chào hôm trước. Nếu bé đẩy chiếc lá sang cho Mây, hôm sau Mây sẽ mang nó về để in vân lá lên giấy. Tép lo cuộn len, còn Nếp dành một chỗ cho đèn lồng. Dùng hai mũi tên để xem lại từng lần gặp. Mở lại truyện sẽ giữ nguyên lựa chọn, xu và lượt chơi cùng Mực.

Ở lần thứ bảy, chọn **Nắng mật** hoặc **Biển đêm** để thắp sáng dây đèn trên cửa sổ. Trong **Nhật ký → Album**, bạn có thể tải ảnh bốn bé trên mái nhà cùng ba món trang trí đã chọn (PNG 1440 × 816). Mỗi bé có câu chuyện riêng. Ảnh vẫn còn trong album khi bé chuyển nhà.

[Xem ba cảnh trong Bạn bên cửa sổ](artwork/neighbors.png)

## Bưu thiếp từ khu phố

Ba ngày sau **Đêm hội trên mái**, Mực gửi một tấm bưu thiếp. Ví dụ, nếu cả nhóm lên đèn ngày 13 thì thư đến ngày 16. Khi bé thức và khỏe, chạm **phong bì xanh** ở cửa sổ hoặc vào **Nhật ký → Đọc thư**. Bạn có thể đến muộn. Mực vẫn để thư ở đó.

Mặt trước là mái nhà nhìn từ bên kia phố, với chính bé mèo của bạn, màu đèn và ba món cả nhóm đã làm. Chạm vào tranh hoặc bấm **Đọc lời nhắn** để lật thiếp. Nếu chưa hồi âm, lần mở sau sẽ hiện lại lời nhắn.

Chọn **Đỏ son** hoặc **Xanh biển** để bé in dấu chân và gửi cho Mực trong game. Mỗi bé gửi một lần, không tốn xu hay lượt chơi. Bấm **Lưu bưu thiếp** để tải ảnh PNG 1536 × 1152 có lời nhắn và dấu chân. Trong **Nhật ký → Album**, thiếp nằm cạnh ảnh đêm hội. Sau khi bé chuyển nhà, tìm thiếp trong **Những ngày bên bé** của bé đó.

[Xem tranh, lời nhắn và dấu chân](artwork/postcard.png)

## Theo dấu chân Mực

Sau khi hồi âm bưu thiếp, một dấu chân cùng màu xuất hiện bên cửa sổ. Chạm vào đó hoặc mở **Nhật ký → Tìm quà**. Mực giấu một món quà trong phòng của bé.

Mỗi chặng có hai dấu trùng màu. Đọc câu đố để chọn đúng chỗ, hoặc bấm **Đánh hơi** để bé chỉ đường. Nếu đoán nhầm hai lần, bé tự giúp bạn. Tìm đủ ba dấu, bé tha hộp về thảm. Chạm nơ vàng hoặc bấm **Mở quà**. Dấu **Đỏ son** dẫn đến **Gối trái tim**, dấu **Xanh biển** dẫn đến **Cá bông**.

Game lưu từng dấu đúng và cả hộp chưa mở. Nếu phải đi giữa chừng, vào **Nhật ký → Tìm tiếp** khi bé thức và khỏe. Trò này không tốn xu, không dùng lượt chơi với Mực và giữ nguyên manh mối khám phá phòng. Vào **Nhật ký → Xem quà → Tìm lại** để đi theo thứ tự ngược. Bé chỉ nhận quà một lần. Trong **Album**, quà và ngày nhận nằm dưới bưu thiếp của từng bé, kể cả sau khi bé chuyển nhà.

[Xem bé giải câu đố, đánh hơi và ôm quà](artwork/trail.png)

## Mơ cùng bé

Sau khi mở quà của Mực và chăm bé đủ trong ngày, chọn **Đi ngủ → Tắt đèn đi ngủ**. Khi bé ngủ ôm quà, chạm vào bé hoặc bấm **Mơ cùng bé**. Trong bản chơi thử nhiều ngày, nút ở chân màn hình vẫn là **Sang ngày mới**. Bạn có thể vào giấc mơ bằng cách chạm vào bé.

| Món quà | Chuyện đêm nay |
| --- | --- |
| Cá bông | Nhờ sao vàng hoặc mây hồng dẫn đường, thả cá rồi chạm trăng để gọi cả đàn. |
| Gối trái tim | Chọn bé hoặc Mực bước trước, thắp dấu chân còn lại rồi nối hai dấu thành chòm sao. |

Chạm hình trên trời hoặc dùng nút ở chân màn hình. Có thể dùng Tab và Enter. Thoát giữa chừng rồi chọn **Mơ tiếp** trong cùng đêm để đi tiếp. Hoàn thành ba bước và bấm **Ngủ ngon** để trở về phòng. Bé vẫn ngủ. Xem lại giấc mơ trong đêm không đổi kết thúc.

Sáng hôm sau, bé kể chuyện theo lựa chọn đầu tiên. Bạn có thể đọc lại trong **Nhật ký**. Mỗi đêm chỉ ghi một chuyện. Bỏ qua hoặc chơi dở không ảnh hưởng đến việc chăm bé, xu hay gắn bó. Đêm sau bé có thể mơ tiếp một câu chuyện mới.

[Xem hai giấc mơ của bé](artwork/dream.png)

## Vườn sao bên cửa sổ

Sáng sau khi hoàn thành giấc mơ đầu tiên, bé nhặt được một hạt sao. Chạm ngôi sao trên bậu cửa hoặc chọn **Nhật ký → Vào vườn**. Nếu đã chơi từ v1.9, game nhận ra những giấc mơ đã ghi trong Nhật ký.

1. Thử chậu **Đào**, **Biển** hoặc **Mật** rồi bấm **Gieo hạt** để giữ chậu đó.
2. Chạm ba giọt sương trên lá để hạt nảy mầm. Bạn cũng có thể chạm chậu hoặc bấm **Hứng sương**. Game nhớ từng giọt khi bạn rời vườn.
3. Từ ngày kế tiếp trong game, tưới thêm ba giọt để hoa nở. Cây không héo khi bạn vắng mặt. Việc chăm cây không tốn xu và không thay đổi nhu cầu của bé.

| Quà của Mực | Lựa chọn đầu tiên trong giấc mơ | Hoa |
| --- | --- | --- |
| Cá bông | Sao vàng | Sao mật |
| Cá bông | Mây hồng | Mây bông |
| Gối trái tim | Chân bé | Tim đào |
| Gối trái tim | Chân Mực | Dấu nắng |

Mỗi bé có thể trồng hai loài theo món quà của mình. Thử lối còn lại trong một giấc mơ khác để tìm hạt thứ hai. Chọn chậu đã gieo ở đầu màn hình để trưng bên cửa sổ. **Nhật ký → Album** lưu hoa cùng ngày nở, kể cả sau khi bé chuyển nhà.

[Xem cảnh gieo hạt, tưới nụ và hoa nở](artwork/garden.png)

## Khách ghé vườn

Khi hoa nở, mở vườn từ bậu cửa hoặc **Nhật ký → Vào vườn**. **Bướm Mơ** thích Sao mật và Tim đào. **Sẻ Nâu** tìm đến Mây bông và Dấu nắng. Nếu đã có hoa từ v1.10, bạn có thể đón khách ngay.

Chạm vị khách hoặc bấm **Làm quen**. Chạm bé hoặc bông hoa để mời bạn đậu. Bạn cũng có thể chọn bằng nút bên dưới. Mỗi vị trí có một câu chuyện riêng. Nếu rời vườn, bé vẫn nhớ vị trí đã chọn. Dùng **Đổi chỗ** để thử lại trước khi chụp.

**Chụp ảnh** giữ một kỷ niệm cho mỗi chậu. Ảnh xuất hiện trong **Nhật ký → Album**, kèm ngày chụp và màu lông của bé lúc ấy. Bạn có thể **Lưu ảnh** dạng PNG 1536 × 1260 từ vườn hoặc Album. Khi bé chuyển nhà, tìm ảnh ở **Những ngày bên bé**. Chụp ảnh và xem lại đều miễn phí.

[Xem Bướm Mơ và Sẻ Nâu ghé vườn](artwork/guests.png)

## Bưu điện bên cửa sổ

Sau khi đón bé, chạm ô thư màu vàng dưới bốn chỉ số để chọn một góc trú. Trong 30 ngày đầu có 19 câu chuyện. Thư từ trạm cứu hộ kể về Mực, bé tam thể đang chờ nhà mới. Lựa chọn của bạn thay đổi lời hồi âm, đồ đạc trong phòng, trò chơi và cách bày bữa ăn. Ngày 30, bạn chọn chủ đề cho những lá thư tháng sau.

Ngày 6, gấp cá vàng hoặc sao giấy. Ngày 9, chọn một chiếc nơ từ phong bì của Mực. Ngày 13, giữ chuông nhỏ hoặc hạt thủy tinh và gửi món còn lại về trạm. Có 8 cách kết hợp nếu đọc đủ ba thư. Kỷ vật xuất hiện bên cửa sổ và trong nhật ký. Dù bỏ lỡ thư trước, bạn vẫn có thể nhận thư tiếp theo.

Ngày 14, Mực gửi ảnh chơi với món nhận được. Giữ chuông thì bạn sẽ thấy Mực đuổi đốm sáng xanh. Giữ hạt thủy tinh thì Mực rung chuông. Nếu lỡ thư ngày 13, Mực sẽ ngậm phong bì ra cửa. Từ ngày 14 có thể xem ảnh trong **Nhật ký**, kể cả khi chưa chọn con dấu.

Trong tháng thứ hai, Mực gửi một tấm thiệp vào ngày 32. Bạn vẽ cá đỏ hoặc lá xanh, rồi chọn cách chào một người bạn nhút nhát vào [ngày 44](artwork/month-two.png). Đến ngày 52, bạn chọn kẹp sao vàng hoặc trái tim cho khung ảnh. Thư ghi nhớ ảnh đôi đang treo khi bạn trả lời lần đầu, hoặc ảnh đôi mới nhất nếu bạn đang treo ảnh khác. Nếu chưa có ảnh đôi, hai dấu chân trên thiệp mở ra một câu chuyện riêng.

Bạn có thể đóng thư rồi mở lại trong ngày. Khi bé ốm hoặc đang dỗi, hãy chăm bé trước. Mỗi câu trả lời chỉ được ghi một lần vào **Nhật ký**. Đọc thư không tính là đã chăm bé.

Các tình huống làm quen và chơi cùng mèo tham khảo Cats Protection về [những ngày đầu về nhà](https://www.cats.org.uk/help-and-advice/getting-a-cat/bringing-a-cat-home) và [các buổi chơi ngắn](https://www.cats.org.uk/help-and-advice/cat-behaviour/cats-and-play). Ý tưởng cho bé sở thích riêng lấy cảm hứng từ [Neko Atsume 2](https://www.nekoatsume.com/sp2/index_en.html).

## Ảnh từ nhà mới

Sau khi chọn gia đình mới, đợi đủ 7 ngày trong game để xem [tấm ảnh đầu tiên](artwork/new-home.png). Mỗi tuần có thêm một ảnh. Bé nhút nhát ló tai khỏi hộp, bé tinh nghịch rủ chuyền len, bé ham ăn canh tô, còn bé quấn người thì ngủ trên khăn. Tám cảnh luân phiên với lời nhắn của từng gia đình.

- Mở **Album kỷ niệm** ở màn hình đón mèo. Khi đã đón bé khác, vào **Nhật ký → Album** hoặc chọn **Tin từ nhà mới → Ảnh mới nhất** trong Nhật ký.
- Chọn tên bé rồi nhấn **Trước** hoặc **Sau** để xem từng tuần. Nếu hai bé trùng tên, ngày chuyển nhà giúp phân biệt các bé. Khi mở lại trong ngày, Album nhớ tuần đang xem.
- **Lật ảnh** để đọc về kỷ vật bé mang theo. Thử tìm chiếc nơ, món quà bé từng tha về hoặc tấm ảnh bạn treo trong phòng cũ. **Lưu ảnh** tải tệp PNG 1024 × 880 có cả lời nhắn.
- Mở **Những ngày bên…** để đọc nhật ký, xem giấy hứa và ảnh cũ. Chỉ ảnh của bé đang sống cùng bạn mới có thể treo trong phòng hiện tại.

Game dựng ảnh ngay trên thiết bị từ dữ liệu đã lưu khi bé chuyển nhà. Bản lưu cũ vẫn xem được các tuần đã qua. Ảnh và lời nhắn được mô phỏng trong game, không gửi dữ liệu ra ngoài.

## Dữ liệu và lựa chọn cho bản thử

Tiến trình nằm trong `localStorage` với khóa `meo-oi-v1` cho bản chính và `meo-oi-trial-v1` cho bản thử. Với bản lưu cũ từng bật chuyển ngày, game giữ tiến trình đó làm bản chính và tắt chuyển ngày thủ công. Dùng lại đúng trình duyệt và địa chỉ web. Các URL preview Vercel khác tên miền có bản lưu riêng. Xóa dữ liệu trang web hoặc đóng phiên riêng tư có thể làm mất bản lưu. Game không đồng bộ giữa các thiết bị.

Trong cùng ngày, mở lại trang sẽ trở về màn hình trước đó. Game lưu cả tên đang nhập, cách đón, phần khay cát đã dọn, lựa chọn trong thư và ca làm dở. Khi ẩn trang, ca làm tạm dừng. Bấm **Tiếp tục** để chơi với số điểm và thời gian còn lại. Khi qua nửa đêm theo lịch thiết bị, game tính số ngày đã trôi qua và bắt đầu lịch chăm, ca làm của ngày mới.

- Người chơi bắt đầu với 600 xu. Thu khoản đầu tiên theo cách đón bé, phần còn lại ghi vào sổ phòng khám. Bé nhặt ngoài đường được khám ngay cả khi chưa có xu.
- Mỗi ca kéo dài tối đa 30 giây. Đủ 5 điểm là có thể nhận lương ngay. Hết giờ mà chưa đạt thì thử lại miễn phí. Phụ trạm được tặng bóng len để chơi với bé.
- Khi trả viện phí, phòng khám chừa lại tiền cho những việc chưa làm hôm nay, gồm 20 xu cho bữa ăn và 10 xu cho cát. Những ngày đã có người trông thì không cần chừa khoản này.
- Mỗi lần chăm đủ tăng một ngày gắn bó. Mốc 30 ngày dùng số liệu tích lũy từ khi bé về nhà. Thẻ PNG có thể tải về để tự chia sẻ.
- Người trông làm việc từ ngày mai. Ngày đã thuê được bảo vệ và không mất thêm tiền ăn, cát. Dấu chân và gắn bó chỉ tăng khi người chơi tự chăm.
- Khi bé mất mạng, viện giữ bé trong 7 ngày tính từ lúc quay lại. Nếu quá hạn, bé vào album. Chế độ trẻ em dùng kết thúc ở trạm cứu hộ. Ảnh từ chủ mới được mô phỏng theo tuần trong album.

## Mã nguồn

| Tệp | Phần phụ trách |
| --- | --- |
| `src/game.ts` | Lịch, chi phí, chăm sóc, gắn bó, 9 mạng, chuyển nhà |
| `src/main.tsx`, `src/save.ts`, `src/shared.tsx` | Lưu tiến trình, âm thanh, điều hướng, giao diện dùng chung |
| `src/PhoneCheck.tsx`, `src/phoneMeter.ts`, `src/phone.css` | Cảnh mẫu riêng cho điện thoại, đo khung hình và phản hồi khi chạm |
| `src/Intro.tsx`, `src/Home.tsx` | Mở đầu, phòng khách và trạng thái chờ |
| `src/Onboarding.tsx`, `src/PromiseText.tsx`, `src/kittens.css` | Chọn mèo, đặt tên, ký giấy hứa và đổi ngoại hình |
| `src/coats.ts`, `src/profiles.ts`, `src/pixels.ts` | Mã ngoại hình, tên gợi ý, dáng tai, mắt và họa tiết lông |
| `src/room.ts`, `src/RoomStage.tsx`, `src/room.css` | Tính cách, thời tiết, di chuyển và vùng chạm đồ vật |
| `src/decor.ts`, `src/DecorShop.tsx`, `src/DecorArt.tsx`, `src/decor.css` | Mẫu giỏ và thảm, phản ứng của bé, giá mua, xem trước và đặt đồ |
| `src/neighbors.ts`, `src/neighborStories.ts`, `src/NeighborsPanel.tsx`, `src/PorchArt.tsx`, `src/neighbors.css` | Lịch ghé thăm, lựa chọn, hội thoại, tranh cửa sổ và ảnh đêm hội |
| `src/postcard.ts`, `src/postcardStory.ts`, `src/PostcardPanel.tsx`, `src/postcardArt.ts`, `src/mucArt.ts`, `src/postcard.css` | Ngày nhận thư, lời Mực, hai mặt thiếp, dấu chân hồi âm và ảnh PNG |
| `src/trail.ts`, `src/trailPath.ts`, `src/TrailRoom.tsx`, `src/useTrailCat.ts`, `src/TrailGift.tsx`, `src/trail.css` | Câu đố theo màu dấu chân, đường chạy trong phòng và quà của Mực |
| `src/dream.ts`, `src/dreamGame.ts`, `src/DreamRoom.tsx`, `src/dreamArt.ts`, `src/dream.css` | Tiến độ trong đêm, câu chuyện sáng hôm sau, bầu trời và vật thể tương tác |
| `src/garden.ts`, `src/gardenGame.ts`, `src/GardenRoom.tsx`, `src/GardenPlant.tsx`, `src/gardenArt.ts`, `src/garden.css` | Hạt từ giấc mơ, tiến độ tưới từng chậu, cảnh vườn và hình cây dùng chung với phòng và Album |
| `src/gardenVisit.ts`, `src/GardenGuest.tsx`, `src/guestArt.ts`, `src/guest.css`, `src/GardenPhoto.tsx`, `src/gardenPhoto.css` | Khách theo loài hoa, chọn chỗ đậu, ảnh trong Album và bản PNG |
| `src/RoomPanels.tsx`, `src/picture.ts`, `src/roomArt.ts` | Trò tìm dấu vết, bộ ảnh và tranh phòng khách |
| `src/play.ts`, `src/PlayRoom.tsx`, `src/play.css` | Luật năm trò, lưu lượt và kỷ lục, giao diện, điều khiển cảm ứng và bàn phím |
| `src/skills.ts`, `src/Training.tsx`, `src/TrickCat.tsx`, `src/trainingArt.ts`, `src/training.css` | Kỹ năng, cử chỉ, động tác của bé và kỷ niệm ngày mưa |
| `src/furniture.ts`, `src/playLayout.ts`, `src/playArt.ts`, `src/Wand.tsx` | Vị trí đồ đạc, vùng chạm, tư thế của bé và đồ chơi trong phòng khách |
| `src/Care.tsx`, `src/Work.tsx`, `src/shift.ts` | Thao tác chăm sóc, cửa hàng, sáu việc làm thêm và nhận lương |
| `src/FriendPanel.tsx`, `src/friend.ts`, `src/friendArt.ts` | Chơi cùng Mực, ảnh đôi và tranh trong thư |
| `src/Bond.tsx`, `src/trust.ts`, `src/bondArt.ts`, `src/bond.css` | Mốc gắn bó, lời chào và năm kỷ niệm có tương tác |
| `src/Life.tsx`, `src/Notes.tsx`, `src/events.ts`, `src/WindowCharm.tsx` | Nhật ký, thẻ 30 ngày, chuyện trong nhà, kỷ vật và cài đặt |
| `src/Journey.tsx`, `src/journeyGame.ts`, `src/journeyArt.ts`, `src/journey.css` | Bản đồ sáu mốc, tiến độ theo từng bé, gợi ý và lối tắt đến hoạt động |
| `src/Album.tsx`, `src/album.css`, `src/albumPage.ts`, `src/homeMail.ts`, `src/homePhotoArt.ts` | Album, trang đang xem, lời nhắn và ảnh pixel hằng tuần từ nhà mới |
| `tests/*.test.ts` | Kiểm thử luật theo ngày, khôi phục tiến trình, nhánh truyện, âm thanh và chuyển động bằng Node.js |
| `playwright.config.ts`, `tests/e2e/` | Chơi thử tự động trên bản build với Chromium và WebKit |

## Giao diện pixel art

- [src/pixel.css](src/pixel.css) định nghĩa bảng màu, đơn vị lưới `--px`, phông VT323 hỗ trợ tiếng Việt, nút, khung, thanh công cụ và hộp thoại. Dùng `.box` cho khung, `.gold` cho hành động chính, `.soft` cho nút phụ. Dùng `Sheet`, `Line` và `Actions` từ [src/shared.tsx](src/shared.tsx) khi thêm màn mới.
- [src/style.css](src/style.css) bố trí màn mở đầu và đón mèo. [src/home.css](src/home.css) bố trí phòng, chăm sóc, nhật ký và việc làm thêm.
- [src/pixels.ts](src/pixels.ts) vẽ mèo trên lưới 112 × 112. [src/scenes.tsx](src/scenes.tsx) vẽ cảnh mưa và quản lý kích thước Canvas. [src/roomArt.ts](src/roomArt.ts) vẽ phòng khách. [src/icons.tsx](src/icons.tsx) chứa biểu tượng SVG theo lưới 16 × 16. Tranh WebP cũ được giữ trong `artwork/original/`, ngoài bản build.
- [src/audio.ts](src/audio.ts) giải mã tiếng mưa bằng Web Audio, bỏ 80 ms ở hai đầu, trộn chồng 1,25 giây và lặp trực tiếp trên bộ đệm. Các lần kêu dùng lại cùng bản ghi với âm lượng, cao độ và khoảng nghỉ tùy trạng thái. Hai tệp MP3 gốc trong `public/sounds/` được tạo bằng Sound.
