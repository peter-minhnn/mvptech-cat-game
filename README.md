# Mèo Ơi!

Game nuôi mèo 3D tiếng Việt, chạy trong trình duyệt trên điện thoại và máy tính. Mỗi ngày bạn chăm bé, làm thêm tối đa ba ca và khám phá [sáu phòng trong nhà](#nhà-của-bé). Bạn có thể đón thêm hai bạn mèo hoặc cùng Mực dựng [Căn cứ bí mật](#căn-cứ-bí-mật).

## Chạy tại máy

Dùng Node.js 22.13 trở lên và npm.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra. Chạy `npm run build` để tạo bản web tĩnh trong `dist/`, rồi `npm run preview` để xem tại máy. Game vẽ mèo và khung cảnh bằng Canvas. Âm thanh và phông chữ được phục vụ tại chỗ.

## Phòng 3D

### Chuyến tàu giấy

Chọn **Vào nhà → Hoạt động → Chuyến tàu giấy** hoặc nhấn **J** trong nhà. Chọn **Tìm vé** khi bé đã được nhận nuôi, đang thức và có thể chơi. Câu chuyện bắt đầu trên tấm thảm phòng khách.

- Mở lại vé để đọc manh mối hoặc chọn đường đi. Bạn có thể tự đi, đổi hướng giữa đường, chạm vào vật trên điện thoại hoặc ngắm và nhấn **E**. Khi khóa chuột, nhấp trái cũng dùng được.
- Hai huy hiệu trên chăn dẫn tới **Vịnh Cá Bay** và **Đồi Sao Rơi**. Chạm vào huy hiệu để chốt nơi đến. Chọn đường đi chỉ giúp bạn tìm món đồ.
- Chạm vào đầu máy trên thảm, rồi vuốt bé để đóng dấu. Mở lại vé để đọc đoạn kết. Chọn **Đi chuyến nữa** để lấy huy hiệu còn lại. Bé giữ dấu trong nhật ký và đặt huy hiệu ở cửa sổ phòng khách.
- Từng chặng được lưu theo bé. Mở lại game, vào nhà và nhấn **J** để tiếp tục. Nếu thoát lúc tàu đang chạy, bạn có thể cho chạy lại hoặc vuốt bé để đóng dấu ngay. Giảm chuyển động vẫn cho phép hoàn thành cả hai tuyến.

### Dạo nhà bằng góc nhìn thứ nhất

Sau khi nhận nuôi, chọn **Vào nhà** bên dưới bảng trạng thái. Bạn bắt đầu ở cửa, trước mặt là bé trên thảm. **Các phòng** vẫn mở những hoạt động riêng của từng phòng.

- **Trên điện thoại**, kéo cần tròn bên trái để đi, vuốt vùng trống để nhìn quanh. Có thể dùng hai ngón cùng lúc.
- **Trên máy tính**, nhấp vào khung cảnh hoặc nhấn **F** để vào FPP. Cú nhấp đầu tiên dùng để khóa chuột. Rê chuột xoay góc nhìn kể cả khi đang cầm đồ. Đi bằng **WASD** hoặc giữ chuột phải. Nếu trình duyệt từ chối khóa chuột, vẫn dùng được tâm ngắm trong phạm vi cửa sổ.
- **Tâm ngắm** chuyển thành vòng vàng khi có thể tương tác. Nhấn chuột trái hoặc **E** để làm theo lời nhắc. Dùng **1** cầm túi hạt, **2** cầm xẻng, **3** cầm lược, **4** cầm bóng, **5** cầm bình nước. Tự đi đến gần hoặc nhấn **G** hay nhấn con lăn để tới vị trí dùng dụng cụ. Ngắm đúng tô, khay hoặc bé rồi mới dùng. Nhấn **Q** để cất.
- Nhấn **Tab** để mở Hoạt động hoặc **Esc** để thả chuột và dùng các nút. Nhấp vào cảnh hoặc nhấn **F** để tiếp tục.
- **Trạng thái của bé** luôn hiện ở phía trên. Chạm **Bụng**, **Sạch**, **Khỏe** hoặc **Vui** để xem cách chăm tương ứng. Chạm tên bé để xem mức gắn bó, chạm số xu để đi làm.
- Mở **Hoạt động** để xem lời nhắn hôm nay, nhật ký, cửa hàng, khám bệnh, việc làm, giờ ngủ, các phòng và trò chơi đã mở khóa. Bạn có thể vỗ tay, gãi tai, xoa má hay gãi cằm. Khi bé ở xa, bạn sẽ đến gần trước khi vuốt. Nhấn **Esc** để đóng bảng. Các trò cần bàn chơi riêng như **Theo dấu chân Mực** sẽ đưa bạn trở về vị trí cũ sau khi đóng.
- **Trên màn hình cảm ứng**, chạm sàn để đi thẳng tới đó. Bạn sẽ dừng trước vật cản và giữ nguyên tầm mắt. Muốn đi qua các cửa, chọn tên phòng. Khi giảm chuyển động, chạm sàn và chọn phòng sẽ đến ngay.
- **Phòng khách** có bóng len. Chạm bé hoặc chọn **Đến bên bé** để lại gần, rồi vuốt má hoặc gọi bé dậy. Chạm bóng để chơi chuyền bóng. Chạm tủ gỗ, cây hoặc cửa sổ để khám phá, chạm sách để đọc nhật ký, chạm tranh gần lối vào để mở khung ảnh. Nhấn kéo trên đồ vật để quay đi mà không mở hoạt động.
- **Nhà bếp** ở bên trái. Chạm tô để cho ăn, thay nước. **Phòng ngủ** ở bên phải. Chạm khay cát để dọn hoặc chạm giường để xem bé đã sẵn sàng ngủ chưa.
- Các nút chăm sóc ở chân màn hình dùng cùng bản lưu với góc chung. Sau khi thả chuột và cất đồ, chọn **Góc chung** hoặc nhấn **Esc** để trở về. Tải lại trang sẽ về góc chung và giữ tiến độ chăm bé.

### Đập tay và vồ bướm giấy

Trong nhà, mở **Hoạt động → Chơi cùng bé** để chọn trò. Trên máy tính, nhấn **4** để cầm bóng, **R** để đổi lần lượt sang **Đập tay**, **Vồ bướm** rồi về **Chuyền bóng**. Nhấn **G** nếu đang đứng xa bé.

- **Đập tay** — Nhìn bên chân bé giơ lên theo hướng bạn nhìn. Ngắm bên ấy rồi nhấn chuột trái hoặc **E**, hoặc dùng **Z** cho trái và **X** cho phải. Trên điện thoại, chạm chân bé hoặc chọn **Trái** hay **Phải**.
- **Vồ bướm** — Khi bướm giấy sà thấp và hiện **Vồ ngay!**, ngắm bé hoặc bướm rồi bấm chuột trái hoặc **E**. Bạn cũng có thể chạm bướm hoặc nút **Vồ bướm**. Bướm bay nhanh hơn sau mỗi lần bé bắt trúng. Khi giảm chuyển động, bướm đợi sẵn trong tầm chân bé.

Đủ ba lần đúng trong một trò sẽ hoàn thành việc **Chơi** hôm nay. Bấm hụt không mất lượt đã ghi. Hai trò mới lưu riêng số lần đúng theo từng bé. Nhấn **Q** hoặc **Cất** để nghỉ và quay lại sau.

### Chăm đủ một ngày trong nhà

Chọn **Thêm** trên thanh dưới hoặc nhấn **C** để đổi nhóm dụng cụ. Các phím số dùng được ở cả hai nhóm. Khi cầm đồ, nhấn **G** để đến gần, rồi nhấp trái hoặc nhấn **E**. Trên màn hình cảm ứng, chạm hoặc kéo dụng cụ đến nơi cần chăm, hoặc dùng nút vàng ở dưới.

| Phím | Dụng cụ | Cách dùng |
| --- | --- | --- |
| 6 | Khám | Áp ống nghe lên bé. Phí khám ghi vào viện phí, có thể trả dần qua Hoạt động → Khám sức khỏe. |
| 7 | Pate | Đưa thìa cho bé đang dỗi. Dùng phần có sẵn trước, hết mới mua với giá 25 xu. |
| 8 | Lau sàn | Hốt và bỏ túi hoặc thấm nước, lau khô rồi lau ba dấu chân. Nhấn G để ngắm dấu còn lại. Từng bước được lưu riêng với việc dọn khay. |
| 9 | Chỗ nghỉ | Khi bé mệt hoặc vừa hồi phục, chọn chăn hoặc đổi sang gối bằng R. Đặt cạnh bé. |
| 0 | Ngủ | Sau khi đủ việc, tới giường và tắt đèn. Nhấn L hoặc chạm bé để gọi dậy trong cùng ngày. |

Khi cầm túi hạt cho bữa phụ, nhấn **R** hoặc chạm tên vị để đổi giữa cá ngừ và thịt gà. Bé chỉ ghi nhớ vị đã ăn khi đổ hạt thành công. Khi bé bệnh, khám trước. Khi bé dỗi, dùng pate. Bảng **Hoạt động** vẫn có các trò chơi, lịch trông bé, cửa hàng và quản lý viện phí.

### Chăm bé bằng đôi tay

Xem ảnh trong game [khi đến gần bé](artwork/gang-chan-meo-v221.png) và [khi đổ hạt](artwork/do-hat-v221.png).

Trong FPP, tay và dụng cụ giữ vị trí theo camera. Tay vươn ra khi vuốt bé hoặc dùng đồ. Nếu quay xa đến mức mục tiêu ra khỏi tầm nhìn trong lúc đổ hạt, rót nước hay chải lông, thao tác đang dở sẽ bị hủy.

Khi dùng cảm ứng, chọn dụng cụ ở chân màn hình hoặc chạm vào tô, khay hay bóng len. Nếu bạn ở xa, game đưa bạn tới gần. Kéo dụng cụ đến chỗ muốn chăm hoặc chọn nút vàng. Khi đi quá xa, chọn **Lại gần** để quay về. Các nút này cũng dùng được sau khi thả chuột bằng **Esc**.

- **Cho ăn** chạm hoặc giữ trên tô đỏ để nghiêng túi. Tô sẽ đầy dần. Sau khi đổ hạt, bạn tự cầm bình nếu bé còn khát. Với **Nước**, chạm hoặc giữ trên tô xanh để rót.
- **Chải lông** cho phép bạn vuốt lược dọc lông bé. Bạn có thể chải thêm sau khi đã hoàn thành lượt trong ngày.
- **Dọn cát** cho phép chạm hoặc quét xẻng qua cục muốn xúc trước. Bạn có thể cất xẻng và tiếp tục ở góc chung. Phí thay cát tính ở lượt cuối.
- **Chơi** cho bạn chuyền bóng ba lần. Vuốt sang trái hoặc phải để chọn bên, vuốt lên để bóng bay cao hơn. Bé giơ chân đỡ rồi chuyền lại. **Trò khác** mở danh sách trò chơi. Cất bóng sẽ kết thúc lượt chuyền hiện tại.

Rời tô khi đang giữ, xoay máy hoặc chọn **Cất** giữa động tác sẽ hủy động tác đó. Trong FPP, dùng **Q** để cất đồ. Khi chuột đã được thả, **Esc** cất dụng cụ trước khi rời góc nhìn thứ nhất.

### Khi bé rảnh

Sau bữa ăn, cho bé uống nước, dọn khay và chăm bé khỏe rồi ở lại phòng một lúc với **Chuyển động** bật. Khi bé đã chào bạn và đi dạo, thử quan sát những thói quen sau.

- **Tìm đồ chơi** · Bé tinh nghịch thường tìm đồ chơi trước. Bé rình bóng len ở chỗ bóng đã lăn tới nếu còn trong tầm chân, hoặc đẩy tay áo hay lá mà bạn hay chơi cùng bé. Bóng lăn chạm tô hoặc khay sẽ nảy nhẹ. Thả bóng từ trên xuống, bóng trượt ra chỗ trống.
- **Sưởi nắng** · Hôm trời quang, bé tìm vệt nắng hắt qua cửa sổ, nằm xuống rồi lim dim. Vệt nắng dài hơn lúc chiều tà. Chạm bé để gãi cằm.
- **Dụi má** · Từ mức **Người quen**, bé nghiêng đầu về bên má bạn hay vuốt. Từ **Người nhà**, bé dụi thêm một lần. Bé quấn người thường tìm tay bạn trước khi ra nắng. Chạm bé để xoa má.

Cũng có thể chọn bé bằng Tab rồi nhấn Enter. Gãi cằm và xoa má được tính vào các vùng đã vuốt trong ngày. Bé tự chơi không tiêu lượt hoặc hoàn thành việc chăm hộ bạn. Khi giảm chuyển động, dùng **Vuốt lông** và **Vỗ tay** ở chân màn hình.

### Từ phố mưa vào nhà

Lần đầu gặp bé dưới mưa, chạm vào bong bóng **Meo...** ba lần để thấy bé vểnh tai, chớp mắt rồi đưa chân về phía bạn. Bạn cũng có thể dùng phím Enter. Khi tắt loa, lời kể và nét mặt vẫn thay đổi. Chọn **Lại gần** bất cứ lúc nào để đón bé.

Phố mưa dùng chung bộ dựng hình 3D với phòng. Game tải phần điều khiển trong nhà khi vào phòng hoặc mở Cài đặt. Nếu kết nối bị ngắt lúc tải phòng, chọn **Thử lại** để mở lại bản lưu trên trình duyệt hiện tại.

[Xem bé đi dạo rồi quay về thảm](artwork/dang-di-v175.mp4) · Clip 6,6 giây dựng bằng mô hình trong game. Khi bé đứng lên, vai đỡ lấy đầu, chuông đung đưa theo bước chân. Bé bước ngắn khi đi thong thả và sải dài hơn lúc chạy.

Khi [bé ngủ trên thảm](artwork/ngu-v174.png), hai chân trước đỡ cằm, hai chân sau nép sát bụng và đuôi cuộn theo hông. Nhìn phần lưng nhô nhẹ để thấy nhịp thở. Vào **Chơi → Trò chơi → Rạp bóng** để kéo con rối theo bóng trên màn vải. Ảnh rạp bóng giữ lại phông sân khấu và chiếc đèn bạn đã chọn.

Khi bé ngủ, chạm **Gọi bé dậy** để tiếp tục chơi trong ngày. Khi bé đi lại, các chân đổi nhịp theo quãng đường và thân nghiêng theo hướng rẽ. Trong **Dạy bé**, thử **Đập tay**, **Nằm xuống** và **Giả vờ ngủ**. Giả vờ ngủ chỉ là động tác trong bài học.

Sáu ca làm, quầy bánh, vườn, ao thuyền, góc nghỉ và ngày hội đã có thêm cảnh và đạo cụ theo phong cách phòng 3D. Ảnh nhóm dùng lại phông ngày hội và giữ đúng màu lông của từng bé. Một số phông được vẽ sẵn, vật dụng 3D được dựng khi cần và dùng lại để giảm tải lúc kéo thả.

Mở `/` để chơi trực tiếp. Đường dẫn cũ `/?3d=1` cũng mở phòng chính. Xem [dáng đi mới](artwork/dang-di-v169.png), [clip gọi bé và đi qua sáu phòng](artwork/nha-v169.mp4), [clip thả len và đá bóng](artwork/len-3d-v168.mp4) và [clip gọi bé rồi vuốt lông](artwork/bon-chan-3d.mp4).

Khi rảnh, bé tự đi dạo rồi quay về thảm. Rê chuột qua phòng sẽ để bé tiếp tục việc đang làm. Nhấc cuộn len rồi thả để bóng rơi, nảy và lăn chậm dần. Bóng nằm yên ở chỗ dừng trong phòng. Khi bàn chân bé chạm vào, bóng sẽ văng đi. Có thể nắm lại giữa đường, đổi hướng hoặc dùng phím ← và →. Hủy kéo hoặc thả lên khu vực thanh trạng thái hay hàng nút chăm bé sẽ trả bóng về chỗ vừa nhấc. Khi bé chủ động chuyền bóng, bạn có thể bắt giữa đường mà không mất lượt. Chạm nhanh để mở trò **Bóng len**. Bốn chân bước theo quãng đường, đầu và đuôi xoay theo đà. Khi ngồi yên, bé có thể giơ chân, ngáp, rửa mặt hoặc duỗi mình.

Khi phòng 3D liên tục bị chậm, game tự giảm độ phân giải và bớt chi tiết ở các khối tròn cùng sợi len. Chữ và vùng chạm giữ nguyên kích thước. Sau khoảng sáu giây chạy mượt, game thử tăng lại độ nét một lần. Nếu máy vẫn chậm, phòng giữ chế độ nhẹ đến khi kích thước màn hình thay đổi. Khi mở bảng ăn, phòng phía sau đứng yên và cập nhật cả hai tô lúc bạn đóng bảng.

**Bé đỡ bóng · v2.14**

Chạm **Bóng len** trên thảm để vào trò chơi. Đẩy bóng sang phải về phía bé, kéo sang trái để nhận lại, rồi đẩy sang phải lần nữa. Bóng xoay theo tay và lăn nốt quãng còn lại khi thả đủ xa. Thả hụt hoặc hủy giữa chừng để thử lại. Bạn cũng có thể chạm bóng, nhấn Enter, Space hoặc phím mũi tên theo hướng chuyền.

Nếu đang dùng bóng tự cuộn, chọn **Xem ảnh** sau lượt cuối. Bé sẽ có ảnh **Chuyền bóng** với cuộn len cùng màu lông. Bạn có thể treo ảnh lên tường. Ảnh vẫn giữ màu này khi đổi về bóng tím. Nếu bé từng chụp với bóng tím, ảnh màu mới sẽ xuất hiện ở cùng vị trí trong **Khoảnh khắc**.

**Bóng len đôi · v2.13**

Vào **Chải lông**, chải cho bé rồi chọn **Cuộn len**. Kéo con thoi gỗ bên phải đến quả bóng bên trái. Bạn cũng có thể chạm vào bóng hoặc dùng phím Enter trên nút cuộn. Mỗi vòng được lưu ngay. Nếu dừng giữa chừng, vào lại **Chải lông → Cuộn tiếp**.

Đủ ba vòng, bé có một quả bóng theo màu lông của mình và một dòng Nhật ký. Thử lăn bóng trên thảm hoặc chơi **Bóng len** khi khám phá phòng. Vào **Chải lông → Màu bóng len** để đổi qua lại giữa bóng tím và màu của bé. Hoạt động này miễn phí và không bắt buộc để hoàn thành ngày.

Khi đang kéo con thoi hoặc khăn lau, bấm Esc để hủy. Xoay màn hình hay chuyển ứng dụng cũng hủy lần kéo đang dở. Các bước đã hoàn thành vẫn được giữ.

Trong **Cài đặt → Đo độ mượt**, dòng **Mèo trong phòng** cho biết khoảng cách giữa các lần vẽ bé khi chuyển động. Nếu game đã tự giảm chi tiết, xem thêm dòng **Mèo trong phòng (nhẹ)**. Hai dòng chỉ xuất hiện khi có đủ khung hình ở từng mức.

**Bé đạp sữa · v1.94–1.96**

Khi bé thức và sẵn sàng chơi, vào **Chơi**. Thử vuốt tai, má rồi cằm trên hình bé, hoặc chọn **Gãi tai**, **Xoa má**, **Gãi cằm** theo thứ tự bạn thích. Mỗi lần chỉ tính chỗ bạn nhấc tay. Dấu chân đổi màu cho biết chỗ nào đã được vuốt trong ngày.

Đủ ba chỗ trong cùng ngày, bé sẽ nhắm mắt, đạp sữa và rừ rừ. Xem tiến độ trong **Nhật ký → Những điều bé thích**. Ngày thứ 1, 3 và 7 bé đạp sữa đều có một dòng nhật ký riêng. Nghỉ vài hôm vẫn giữ số ngày đã tích lũy.

**Mật hiệu cửa sổ · v1.91–1.93**

Đọc hết **Nhật ký → Chiếc chuông cuối hẻm**, rồi chọn **Mật hiệu cửa sổ**. Những lần sau có thể chạm thẳng vào chuông ở góc phải cửa sổ phòng chính, hoặc vào **Nhật ký → Gặp Sỏi**. Nếu bé đang ngủ, gọi bé dậy trước.

- Bấm **Bắt đầu**, nhìn Sỏi ló qua các ô cửa rồi chạm theo đúng thứ tự. Có thể kéo bé lên từng ô hoặc dùng Tab và Enter. Ba vòng có 3, 4 và 5 lượt gõ. Khi tắt loa, chữ bên dưới vẫn báo từng vị trí.
- Thử chạm sai, kéo hụt, nhấn Escape khi đang kéo hoặc xoay máy. Các bước đã đáp đúng vẫn giữ nguyên. **Xem lại mật hiệu** phát lại cả chuỗi. Tải lại trang sẽ bắt đầu lại vòng đang chơi, các vòng đã xong được giữ.
- Thắng đủ ba vòng để nhận ảnh đầu tiên trong **Album**. Quay lại chơi vào hai ngày khác trong game để có thêm ảnh. Không cần chơi liên tiếp. Vuốt ảnh hoặc dùng hai nút mũi tên để xem bộ ảnh. Chơi lại trong ngày chỉ để luyện tập.
- Để thử nhanh cả bộ, dùng **Cài đặt → Chơi thử nhiều ngày** trên bản sao. Chăm bé đủ trước khi chuyển mỗi ngày. Muốn đo, vào **Cài đặt → Đo độ mượt**, mở trò, đóng rồi mở lại bằng chuông. Vào lại **Cài đặt** để xem thời gian hai lần mở.

**Thử các thay đổi v1.83–1.90 trong một lượt**

1. Khi bé thức và có thể chơi, mở **Nhật ký → Chiếc chuông cuối hẻm → Hé cửa**. Chọn một hướng tìm quả lắc, tải lại ngay trong truyện rồi giúp Sỏi về nhà. Lựa chọn cuối quyết định món quà trên cửa sổ phòng 3D. **Xem lại** kể lại đúng những gì bạn đã chọn.
2. Vuốt cùng một bên má ba lần, xem **Những điều bé thích** trong Nhật ký. Chọn **Xoa má** trong bảng Chơi để xem bé nghiêng về bên quen. Thử cho ăn, uống nước, quan sát lượng hạt và nước trong tô, chờ bé liếm mép. Khi bé ngủ, chờ khoảng 6 giây để xem bé trở mình.
3. Bật chuyển động, để bé đi dạo sau khi ăn. Bé có thể núp trong thùng, nằm trên ghế hoặc vờn dây treo nếu nhà có trụ cào. Thử kéo nhanh qua bọt trong ca tắm mèo, kéo xe sang làn khác, thả hụt một món và thử lại bằng cách chạm. Buổi tối, chơi **Bắt đom đóm** đến 6 điểm để xem đường bay đổi dần.
4. Để thử hồi phục, dùng **Cài đặt → Chơi thử nhiều ngày** trên bản sao. Bỏ qua ba ngày chăm khi bé đang khỏe, đưa bé đi khám, cho ăn uống, dọn khay và chuẩn bị chỗ nghỉ. Nghe giọng và quan sát dáng đầu của bé sau từng việc.

**Bé rình cuộn len** · Bật chuyển động, chọn bóng len và để bé nghỉ trên thảm sau khi chăm xong. Khi bóng nằm yên ở một bên, có lúc bé hạ người, ve đuôi rồi bước tới vờn bóng. Chờ bé dừng lại và chạm bé khi thấy **Lăn bóng với bé nhé?** để cùng chơi. Bạn vẫn có thể vỗ tay gọi bé về giữa chừng. Bé tự chơi không tính vào lượt chăm. Khi ghé cửa sổ, bé giơ chân và nhìn theo hạt mưa. Đến gần chậu cây hay món đồ vừa đặt, bé cúi xuống ngửi.

- **Vuốt lông** lần lượt chọn các chỗ còn thiếu. Bạn cũng có thể vuốt trực tiếp tai, má hoặc cằm trên bé trong phòng 3D. Cách này không dùng lượt chăm sóc. Chạm nhanh vẫn thực hiện hành động của bé như trước.
- **Vỗ tay** để gọi bé về thảm. Bé nghiêng đầu và kêu đáp. Game phát tiếng vỗ tay khi bật loa, không dùng micro.
- Có thể chọn hai nút ở chân màn hình bằng Tab, rồi nhấn Enter hoặc phím cách. Cả hai thao tác đều miễn phí và không tiêu lượt chơi.

**Chơi → Dạy bé → Xoay vòng**. Vẽ một vòng quanh bé bằng ngón tay hoặc chuột. Lần đầu bé bước tới, lần hai bé quay lưng, lần ba bé xoay trọn vòng theo chiều bạn vẽ. Có thể dùng nút **Ra hiệu xoay** hoặc **Diễn lại**. Nhấn Esc khi đang vẽ để bỏ nét. [Xem bé xoay hai chiều](artwork/xoay-v170.mp4).

Trong **Nhà của bé**, thử đổi giữa cá và thịt gà rồi kéo nguyên liệu vào nồi. Tô ăn, khăn, vòi sen, máy sấy và bình tưới cũng đã có hình 3D. Khi bạn dừng ở một phòng, game tranh thủ dựng trước phông phòng tiếp theo theo hướng vừa vuốt.

Chạm [Bóng len](artwork/ball-v171.png) để lăn bóng qua lại với bé. Tìm túi cá trong [Tủ gỗ](artwork/snack-v171.png) hoặc nhặt sao khi đến [Giờ ngủ](artwork/dream-v171.png). Mỗi cảnh có ba lượt. Chạm **Xem ảnh** sau lượt cuối để xem lại khoảnh khắc hoặc đổi ảnh treo tường.

Game dùng bản lưu trên trình duyệt hiện tại. Bạn có thể đóng thẻ rồi mở lại cùng địa chỉ để tiếp tục. Lần đầu chơi, bạn tự chọn và đặt tên cho bé. Bản sao của phòng 3D thử nghiệm trước đây trong `sessionStorage` không được nhập tự động để tránh ghi đè tiến độ thật. **Chơi thử nhiều ngày** và `/?kiemtra=1` vẫn dùng dữ liệu riêng.

Phòng chính dùng Three.js và WebGL 2. Bé trong các bảng chăm sóc, trò nhỏ và ảnh kỷ niệm dùng chung mô hình. Các dụng cụ chăm sóc, cá, hộp, chùm lông, bóng và đom đóm dùng hình dựng từ mô hình 3D. Mở **Nhà của bé** rồi vuốt hoặc dùng hai phím mũi tên để ghé sáu phòng. Phông phòng và cảnh dã ngoại được dựng một lần từ mô hình 3D. Bé vẫn chuyển động theo thời gian thực. Mỗi bé có thể nhìn, nghiêng đầu và giơ chân riêng dù hai bé cùng màu lông. Giao diện, một số tranh truyện và đạo cụ vẫn theo nét pixel. Game cần WebGL 2. Nếu mất kết nối với bộ xử lý đồ họa, chọn **Thử lại** để mở lại bản lưu. Chế độ giảm chuyển động của thiết bị và tùy chọn trong game đều được áp dụng.

Trình duyệt tải trước Three.js và mô hình khi mở trang. Phần chơi trong nhà tải khi bạn đã nhận bé. Khi có thể vào **Nhà của bé**, game tranh thủ lúc rảnh để chuẩn bị phòng đang chọn và phòng kế tiếp. Trong Nhà, game chuẩn bị trước theo hướng bạn vừa đi và giữ tối đa sáu phông. Sau một giây ở màn hình chính, game giữ tối đa hai phông và giải phóng mô hình của các bảng đã đóng. Album giữ tối đa 12 ảnh mèo nền trong suốt để mở lại nhanh. Khi bạn chuyển sang thẻ khác hoặc ở màn hình chính 30 giây, game chỉ giữ tối đa một phông và xóa ảnh tạm. Ảnh kỷ niệm đã lưu vẫn còn nguyên. Nếu đường truyền bị ngắt khi tải gói 3D, kết nối lại rồi chọn **Thử lại**.

Để so sánh hai lượt chơi trên điện thoại, vào **Cài đặt → Đo độ mượt**. Thử mở **Nhà của bé**, bấm các mũi tên đổi phòng, rồi vào **Nhật ký → Album**. Mở lại **Cài đặt** để kết thúc và xem kết quả. Bấm **Đo lại** rồi lặp lại các thao tác trong cùng điều kiện. Game chỉ giữ hai lượt gần nhất trong thẻ đến khi tải lại. Mỗi lượt tự dừng sau 10 phút.

Thời gian chơi hiển thị theo phút và giây, bỏ qua lúc thẻ bị ẩn. P95 là khoảng thời gian mà 95% các lần chuyển khung hình không vượt quá. Dòng kế tiếp cho biết bao nhiêu khoảng dài hơn 50 ms trên tổng số đã đo. Nếu có thao tác tương ứng, game hiện thời gian từ khi bấm đến khung hình trình duyệt nhận ra bảng hoặc phông mới. **Vào nhà** tính lần đầu, **Đổi phòng** và **Album** lấy trung vị. Các số này không đo thời điểm màn hình thực sự hiển thị hình ảnh, nhiệt độ hay dung lượng bộ nhớ GPU.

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

### Đo hai lượt chơi liên tiếp trên máy tính

Chạy một trình duyệt mỗi lần từ thư mục dự án. Lệnh đầu kiểm tra nhanh đường đi trong game. Lệnh sau chơi hai lượt, mỗi lượt 10 phút theo đồng hồ thực.

```sh
npm run test:e2e -- --config tests/preview.config.ts soak --project=chromium -g "· 1 phút"
npm run test:e2e -- --config tests/preview.config.ts soak --project=webkit -g "· 10 phút"
```

Đổi `--project` để đo trình duyệt còn lại. Cấu hình này dùng lại bản preview cục bộ ở cổng 4183 nếu đã mở. Dừng bản preview cũ trước khi đo mã vừa sửa để Playwright tự build và mở lại. Mỗi phút, kịch bản đi qua sáu phòng, đổi ảnh bạn và bưu thiếp trong Album, về phòng chính rồi vỗ tay gọi bé. Kiểm tra loa đang bật và có mưa. Kết quả lấy từ **Đo độ mượt** trong game. Các bài dài nằm ngoài `npm run check`.

Khi so sánh, dùng cùng máy và cùng trình dựng hình, đóng các tác vụ nặng khác. Chromium dùng kênh `chromium` để có thể sử dụng GPU. Nếu thấy SwiftShader trong kết quả, trình duyệt đang dùng phần mềm để dựng hình. Phép đo này không cho biết nhiệt độ hay mức tiêu thụ bộ nhớ của điện thoại.

## Thử trên điện thoại

Mở `/` trên Safari iOS hoặc Chrome Android. Giữ nguyên thẻ khi chuyển ứng dụng.

1. Khi khay còn bẩn, mở **Dọn cát**, kéo nhanh xẻng ngang khay nhiều lần rồi giữ ở mép trái. Kiểm tra vùng vừa đi qua có sạch vệt không. Đổi ứng dụng giữa lúc giữ xẻng, quay lại và kiểm tra số xu cùng số cục cát.
2. Trên thảm, thử hất bóng len nhanh rồi thử giữ yên trước khi buông. Khi thả chậm, bóng lăn gần chỗ thả hơn. Đổi ứng dụng giữa lúc kéo, trở lại rồi nhấc bóng lần nữa.
3. Khi bé đã được chăm đủ, chọn **Đi ngủ → Tắt đèn đi ngủ**. Chuyển ứng dụng rồi quay lại và chạm **Gọi bé dậy** một lần. Bé cần thức ngay trong ngày cũ.
4. Nếu đã có ảnh, mở **Nhật ký → Album**, đổi bạn và cảnh rạp bóng, đóng rồi mở lại. Kiểm tra ảnh, tên và nút lưu vẫn khớp sau khi xoay ngang.

Các cảnh đều dùng tính năng của game chính. Khi chơi ở `/`, bạn mở từng hoạt động theo tiến độ của bé. Để đến **Theo dấu chân Mực**, gặp các bạn bên cửa sổ từ ngày 7, hoàn thành đêm hội rồi hồi âm bưu thiếp. Sau khi tìm quà, bạn có thể mơ cùng bé, trồng hoa và đón khách. **Kết quả** là nút riêng của trang đo.

Thêm `?kiemtra=1` vào cuối địa chỉ game, ví dụ `http://localhost:5173/?kiemtra=1` trên máy đang chạy Vite. Để thử trên điện thoại cùng mạng Wi-Fi riêng, chạy `npm run build` rồi `npm run preview -- --host 0.0.0.0`. Trên điện thoại, mở địa chỉ **Network** mà Vite in ra và thêm `?kiemtra=1`. Dừng máy chủ bằng Ctrl+C khi xong.

Mỗi cảnh tạo dữ liệu mẫu trong `sessionStorage` của thẻ hiện tại. Bản chính và bản chơi thử nhiều ngày vẫn ở `localStorage`. Tải lại trang để chọn lại cảnh hoặc chạm **Về game** để mở bản lưu trên cùng địa chỉ. Trang đo chỉ tải khi được yêu cầu.

| Cảnh | Cách thử |
| --- | --- |
| Bé tìm chỗ nghỉ | Đợi bé giẫm khăn rồi cuộn mình. Chạm bé hoặc giỏ, đặt gối rồi tải lại để kiểm tra chỗ nghỉ và ngày hiện tại. |
| Bé dẫn đường | Đợi bé đặt chân bên tô đỏ, chạm tô và cho ăn. Đóng bảng khi chưa thay nước để xem bé tìm tô xanh. |
| Bé chuyền bóng | Chờ bé đẩy bóng, bắt giữa đường rồi hất lại. Thử chạm, phím mũi tên và hủy kéo. |
| Nhìn bé, đoán ý | Nhìn chân, tai và mắt bé. Dọn cát, cho hạt, thay nước rồi chăm sức khỏe. |
| Bé tìm khay cát | Chờ 45 giây. Khi **Sạch** đếm ngược, chạm bé và xúc một cục. Để thử dọn sàn, chờ hết giờ rồi chạm vết bẩn. |
| Bé cần đi gấp | Bé đang dỗi, nhăn mặt và cào cạnh khay. Dọn ngay hoặc chờ 15 giây trong phòng để thử lau sàn. |
| Trước bữa thứ hai | Chờ khoảng 30 giây để bé gọi ăn. Thử cho uống trước rồi cho ăn. |
| Bưu thiếp sau buổi diễn | Chọn cảnh cùng Vá hoặc một trong ba con rối, lưu vào Album và tải PNG. |
| Trăng rơi xuống ao | Kéo que rối cho thỏ khớp với bóng nhạt. Thử thả hụt, xoay máy, diễn tiếp hai cảnh rồi chọn đèn. |
| Đôi tai sau màn | Cùng Vá diễn cảnh cuối. Đóng rạp, tắt đèn đi ngủ rồi tìm ngôi sao nhỏ bên gối. |
| Cú đẩy thứ hai | Lăn bóng, lau nước và chọn chỗ cho Vá. Thử thả hụt cuộn len, xoay mảnh vải rồi lưu ảnh. |
| Xưởng vá thảm | Xoay mái nhà lên trên, ghép miếng vá, tạm nghỉ giữa ca rồi quay lại luồn chỉ và nhận lương. |
| Đo mở Nhà · bật loa | Chạm **Nhà**, chờ thấy cuộn giấy, đóng rồi mở lại. Xem hai thời gian riêng ở **Kết quả**. |
| Đo mở Nhà · tắt loa | Thử lại các bước trên khi tắt loa. Giữ nguyên thiết bị và hướng màn hình để so sánh. |
| Hất bóng trên thảm | Kéo rồi thả bóng cạnh chân bé. Thử hất nhẹ, hất mạnh và bắt lại khi đang lăn. |
| Bé lớn tuổi | Nghe giọng bé, nhìn ria, đưa bé lên cân rồi chải lông. |
| Một vòng khu phố | Gom thư cho Đốm, gỡ diều giúp Mận rồi ghé quầy cá của Muối. |
| Hai thợ gói quà | Chọn món trưng bày, về tiệm và nhờ bé gói một món. |
| Sinh nhật đầu tiên | Tặng bánh, tải ảnh và lật về các dịp trước. |
| Chiếc chuông mất tích | Nối dây chuông và chọn người dẫn đường. |
| Hai bé trú mưa | Chuyền bóng, làm hòa rồi mang gối đến cho hai bé. |
| Tiếng sấm đầu mùa | Dựng lều, kéo đệm tới gần và ngồi cạnh bé. |
| Sắp xếp phòng khách | Đổi màu tường, kéo len về phía thảm, thử thả lên tường rồi nắm lại. |
| Tiệm gói quà | Thử chọn sai một món rồi sửa để hoàn thành đơn của khách đặc biệt. |
| Chiếc chìa khóa thứ ba | Tra chìa vào hộp, chọn ai dẫn đường và xem lại lựa chọn trong Kỷ vật. |
| Ăn ké một hạt | Cho bé ăn, chờ Nếp chạy đến rồi thêm nước. |
| Cuộn giấy trốn chạy | Kéo cuộn giấy qua giỏ rồi kéo ngược lại. Thử buông hụt và nắm lại ngay. |
| Căn cứ bí mật | Kéo khăn lên thùng rồi đặt gối. Thử đóng bảng sau bước đầu và mở lại. |
| Bạn cùng nhà | Chăm Nếp, đón thêm một bạn rồi thử đeo nơ riêng cho từng bé. |
| Dã ngoại trên đồi | Soi dấu chân, thả diều rồi treo chuông lên cành. |
| Đêm tuyết đầu mùa | Lăn cầu tuyết, choàng khăn rồi xem huy hiệu trong **Kỷ vật**. |
| Cá giấy đưa thư | Đặt tên cho chú cá Mực gấp rồi tìm chú trong trò **Vồ cá giấy**. |
| Nghe tim bé | Kéo ống nghe đến trái tim, đưa bé đi khám rồi mang hai tô tới cho bé. |
| Vồ cá giấy | Chạm cá có hai sọc trắng, tạm dừng và xoay máy. |
| Thuyền giấy của Mực | Kéo thuyền từ ghế xuống chậu. Vuốt sang phải, mở thư rồi gửi hình cá vàng hoặc ngôi sao. |
| Đua thuyền cùng Mực | Canh phao vào vạch xanh và bấm **Chèo**. Thử đua lại để vượt kỷ lục hoặc đi thả đèn sau năm nhịp. |
| Đêm hoa đăng | Chọn một điều ước, kéo đèn xuống nước và lưu ảnh hai bé. |
| Bữa trưa bên cửa sổ | Cam thích cá ngừ. Chọn vị cho Mực, kéo tô xanh sang phải hoặc bấm **Đẩy tô**. Chọn **Kết quả → Đổi cảnh**, mở lại cảnh để thử vị kia. |
| Món tủ của bé | Bé đã nếm cá ngừ. Chọn **Thịt gà**, kéo muỗng tới tô đỏ và thay nước. Chạm **Xem Nhật ký** để biết bé thích vị nào. |
| Bữa thứ hai | Cho bé uống trước, chọn vị hạt rồi kéo muỗng sang tô đỏ. Chọn **Lăn bóng**, chuyền đủ ba lần rồi mở **Bữa thứ 3**. |
| Vệt nắng trên thảm | Thử kéo tua rua qua lại lúc mưa. Mở hết rèm, chờ bé tha gối tới rồi chọn **Đón nắng**. |
| Góc nghỉ · Giỏ ấm | Kéo khăn mềm vào giỏ cá voi. Thử kéo hụt, thả tay rồi kéo lại. Bé nhút nhát sẽ ngửi khăn và cuộn mình vào giỏ. |
| Góc nghỉ · Gối mềm | Kéo gối sang thảm cúc. Bé quấn người sẽ dụi má rồi nằm xuống. Thử lại bằng nút **Đặt gối** khi xoay ngang. |
| Bé ốm · Vũng tè | Chạm vũng tè cạnh thảm. Kéo khăn để thấm, chọn **Khám bệnh** khi có 0 xu, khám trả dần rồi về phòng lau khô. |
| Bé dỗi · Dọn phân | Chạm vết cạnh tủ. Kéo xẻng để hốt, kéo tiếp vào túi xanh, lau sàn rồi kiểm tra khay và dỗ bé. |
| Sổ bánh của bé | Đọc thẻ Đậu, thử chọn sai rồi kéo khuôn đúng vào đĩa. Trang trí, lật thẻ và mở thẻ Mít. Nút **Kết quả** nằm cạnh tiêu đề. |
| Đoán chiếc hộp | Theo dõi hộp bé chui vào. Chờ câu **Bé ở hộp nào?** rồi chọn. Đoán đúng hai và bốn lượt để thử hai mức trộn nhanh hơn. |
| Quầy bánh chợ đêm | Chọn khuôn theo đơn của Đậu hoặc Mít. Kéo ca bột đến chảo, thử tạm nghỉ rồi lật bánh lúc vàng. Thử để cháy một chiếc, nướng lại và giao đủ ba chiếc. |
| Ngày hội khu phố | Kéo dây cờ sang cột bên phải. Thử treo sao gỗ và hoa vải cùng bên, rồi đổi móc. Chọn **Đổi bên**, chạm Cam và chụp ảnh. Bấm **Kết quả** để xem thời gian phản hồi của ba bước trang trí và lúc chụp. |
| Sang nhà Đậu | Kéo quà vào túi rồi cùng Đậu tìm chiếc chăn. Thử chạm nhầm, bật **Gợi ý** và xoay máy. Bấm **Kết quả** để xem thời gian mở phòng và phản hồi khi tìm đúng. |
| Sáu lời mời | Chọn thư của một bạn rồi bấm **Ghé nhà**. Ở nhà Mít, chạm chậu cây, kéo rèm sang bên và chụp ảnh. Về phòng, mở **Nhật ký → Album → Ghé thăm** để xem lại. |
| Bóng len trên thảm | Chạm bóng theo mũi tên ba lần. Ở lượt cuối, đợi bé đẩy bóng trở lại. Bấm **Kết quả** ngay trên thanh tiêu đề để xem nhịp khung hình. |
| Tép đến chơi nhà | Kéo một món đến chỗ Tép hoặc chạm để chọn. Thử đưa nhầm món, rồi đưa gối cho hai bé ngủ và chọn **Lưu ảnh đôi**. |
| Tép ghé quán | Nhận đơn đầu của Tép. Thử đưa nhầm món, chọn **Tạm nghỉ** rồi **Tiếp tục**. Sau khi nhận lương, vào **Nhật ký → Khách quen của bé → Mở sổ** để đọc phần mới trong thư của Tép. |
| Khách quen của bé | Có sẵn sáu dấu. Chạm ô có phong bì, chọn **Trưng trong phòng** rồi **Về phòng**. Kỷ vật nằm trên chồng sách bên trái. |
| Làm thêm · Sáu công việc | Chọn quán cà phê, kéo món lên đĩa rồi **Tạm nghỉ**. Thử **Tiếp tục** hoặc **Chọn việc khác** để sang ca giao pate. |
| Nhảy đệm | Chạm một đệm đúng, xem lại, xoay máy rồi chạm tiếp. Thử cả thi và tập. |
| Chuyền bóng | Kéo cuộn len sang một bên, vuốt về phía bé rồi thả. Thử đổi tốc độ và chạm bé để chuyền. |
| Giờ ăn của bé | Thử kéo túi hạt nhầm sang tô xanh, sau đó thả vào tô đỏ. Rót nước rồi về phòng thử dọn cát và chải lông. |
| Thư mời từ khu vườn | Chạm phong bì, chọn **Cá giấy** rồi **Treo lên**. Chọn **Về với bé** để xem bậu cửa. |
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

## Chăm bé bằng tay

Trong [Giờ ăn của bé](artwork/care.png), kéo túi hạt tới tô đỏ và bình nước tới tô xanh. Thả nhầm thì kéo lại, xu vẫn còn nguyên. Khi **Dọn cát**, cầm xẻng đưa tới từng cục cát. Trong **Chải lông**, kéo lược dọc lưng bé hoặc vuốt trực tiếp lên bé. Bạn cũng có thể chạm vào dụng cụ hay dùng Tab và Enter.

### Nhìn bé, đoán ý

Mỗi thước nước có tên, số điểm và hình riêng. Chạm vào thước hoặc dùng Tab và Enter để mở đúng việc cần làm. Khi tắt chuyển động trong game hoặc bật giảm chuyển động trên máy, bạn vẫn thấy mực nước, dáng bé và các dấu hiệu trên lông.

Mực **Bụng** theo thời gian chờ bữa tới. Sau khi được chăm, **Sạch** vơi một điểm mỗi 20 phút, **Khỏe** mỗi 90 phút và **Vui** mỗi 10 phút. Các thước này giảm tối đa 18, 6 và 30 điểm. Mực nước thay đổi không hủy nhiệm vụ đã xong, không gây bệnh hay thu thêm xu. Sau khi ăn uống đủ bữa thứ ba, các việc đã hoàn thành giữ mức đầy đến ngày mới.

| Bé đang làm gì? | Bạn có thể làm gì? |
| --- | --- |
| Mắt mở to, miệng hé, chìa chân về phía bát | Chạm **Bụng** để cho ăn. Bé còn nấp trong thùng cũng có thể nghĩ đến cá. |
| Thè lưỡi, nghĩ đến giọt nước | Thay nước trong tô xanh. |
| Má và bụng lấm bụi, bé nheo mắt, lấy chân rửa mặt | Chải lông để lau bụi. Nếu khay vẫn bẩn, nút **Dọn cát** vẫn hiện số cục còn lại. |
| Nhăn mũi, mím miệng, khay có ba cục cát | Khay đầy. Chạm **Dọn cát** và kéo xẻng hoặc chạm từng cục. |
| Đảo mắt, cụp tai và có giọt mồ hôi | Bé đã ăn uống và cần khay sạch để đi tè. Dọn nốt khay để bé yên tâm. |
| Nhăn mặt, cào cạnh khay hoặc nhìn khay lúc bệnh | Bé chưa tìm được chỗ sạch. Dọn khay hoặc đưa bé đi khám theo lời nhắc. |
| Cúi mặt, nhìn xuống sàn | Nếu [bé lỡ đi ngoài khay](#khi-bé-đi-ngoài-khay), chạm vết bẩn để dọn. |
| Cụp tai, lim dim và ngáp | Xem **Khỏe**. Nếu bé vừa khỏi ốm hoặc hết dỗi, ghé **Góc nghỉ** chọn khăn hay gối. |

Bé có thể đổi nét mặt trong chốc lát khi nhiều việc cần làm cùng lúc. Khi giảm chuyển động, bé giữ nét mặt chính. Bụi vẫn bám trên lông khi bé đi quanh phòng, quay lại, nằm nghỉ hoặc được vuốt ve. Chải lông hoặc dọn sạch khay sẽ làm sạch bụi. Chải lông vẫn để nguyên số cục trong khay.

![Bé đói, khát, mệt và được chăm đủ](artwork/nhin-be-doan-y.png)

### Bé dẫn đường

Khi bé đói, đợi một chút trong phòng. Bé bước tới tô đỏ, kê chân lên mép tô rồi ngẩng mặt nhìn bạn. Nếu còn thiếu nước, tô chuyển sang màu xanh và bé nghĩ đến giọt nước. Chạm **tô** hoặc **bé đang đợi bên tô** để mở Giờ ăn. Bé còn nấp trong thùng vẫn có thể được cho ăn ngay từ tô.

Khi bé ăn uống xong mà khay còn bẩn, **khay cát** tạm hiện ở chỗ đặt tô. Bé khỏe sẽ ghé khay, khều chân hai lần rồi ngước nhìn bạn. Chạm vào bé lúc bé đang đợi hoặc chạm khay để dọn. Số cục cát còn lại vẫn được giữ khi đóng bảng hoặc tải lại. Tô sẽ hiện lại khi khay sạch hoặc đến bữa tiếp theo. Bạn luôn có thể mở **Cho ăn** ở chân màn hình.

Tiếng gọi dọn khay nhẹ hơn tiếng xin ăn. Để ý thanh **Sạch**. Khi hiện **Đầy!**, khay còn cả ba cục. Khi hiện **Gấp!**, chạm vào thanh để [giúp bé kịp lúc](#khi-bé-đi-ngoài-khay).

Khi đã ăn uống đủ, có khay sạch và còn muốn chơi, bé có thể đẩy món đồ mình thích về phía bạn. Thử **chạm để chuyền lại**, nắm ngay lúc bóng đang lăn hoặc dùng phím ← và →. Nếu bạn đang bận, đồ chơi tự về chỗ cũ. Chỉ khi bạn chơi cùng, bé mới ghi nhớ lượt trên thảm. Trò đùa này không tiêu xu hay thay đổi nhiệm vụ **Chơi** trong ngày.

Khi tắt chuyển động, bạn vẫn chạm được khay, tô và chơi với đồ trên thảm. Dùng Tab và Enter để chọn bằng bàn phím.

![Bắp chờ bên tô đỏ, đòi nước ở tô xanh rồi chuyền bóng trên thảm](artwork/be-dan-duong.png)

### Ra hiên

Ngay trong phòng, **kéo rồi thả quả bóng** ở chân bé. Hất nhanh để bóng lăn xa, nắm lại khi bóng còn lăn hoặc dùng phím ← và →. Chạm bóng khi bé không chuyền để vào trò **Bóng len**. Khi bé tha món đồ tới, bạn cũng có thể kéo ngay từ miệng bé.

Mở **Nhà → Phòng khách → Ra hiên**. Chọn **Bóng len**, **Tay áo** hoặc **Lá bay** rồi bấm **Chơi trên thảm** để mang về phòng. Bé nhớ sáu lượt chơi gần nhất. Nếu hai món được chơi nhiều như nhau, bé thích món vừa chơi hơn.

![Bắp chơi ngoài hiên, nhặt thư với Đốm, gặp Muối ở tiệm cá và dự hội thả diều với Mực](artwork/porch-days.png)

- **Chăm chút** cho bé lên cân, gỡ lông, chăm móng và lau vành tai. Mỗi việc tính một lần mỗi ngày. Sổ cân giữ bảy lần gần nhất, số cân chỉ là thông số trong game. Bé trưởng thành từ ngày 30 và lớn tuổi từ ngày 120, tính từ hôm nhận nuôi. Dáng, tiếng kêu và nhịp chơi cũng thay đổi.
- **Khu phố mèo** có Hẻm mái ngói, Công viên và Tiệm cá. Mỗi nơi có hai việc luân phiên. Kéo vật theo lời gợi ý hoặc nhấn nút dưới cùng. Bạn có thể ghé chỗ khác rồi quay lại làm nốt bước còn lại. Xong việc lần đầu, Đốm tặng chuông gió, Mận tặng cánh hoa và Muối tặng cá gỗ.
- **Ngày đáng nhớ** bắt đầu từ ngày về nhà, tròn một tuần rồi mỗi 15 ngày có một dịp mới. Cứ 30 ngày là một sinh nhật. Chọn **Dịp trước** để tặng quà bù, kể cả khi đã qua nhiều ngày. Ảnh giữ lại phụ kiện bé đeo lúc nhận quà. Xem lại trong **Nhật ký → Album**.

### Bé hôm nay

Mở **Nhà → Phòng khách → Bé hôm nay**. Có hôm bé hắt hơi vì bụi bông, có hôm lại tìm chỗ nấp khi nghe sấm. Mang món đồ bé cần đến gần rồi ngồi bên bé. Nếu vừa từ phòng khám về, bé cần một chiếc khăn ấm. Phần này không thay đổi lịch khám và không trừ điểm khi bạn bỏ qua. Cứ ba ngày, thử chạm **Có gì dưới gối?** để nhận một món quà nhỏ trong Nhật ký.

![Sắp xếp phòng khách, Bắp và Mơ ngủ chung, tiệm gói quà và chiếc chìa khóa](artwork/living.png)

- **Chơi đôi** nằm trong **Bé hôm nay** và **Bạn cùng nhà**. Mực có thể tới chơi ngay cả khi bé ở một mình. Chọn bạn, đuổi theo chiếc tất, chuyền bóng, chia đồ chơi, làm hòa rồi mang gối đến. Mỗi bạn thêm một điểm thân thiết mỗi ngày. Sau ba ngày chơi cùng nhau, hai bé thành bạn thân. Chơi lại trong ngày vẫn giữ điểm. Chỉ lượt đầu có thể làm bé đói và khát sớm hơn.
- **Tính nết** thay đổi theo tám trải nghiệm gần nhất. Bé có thể nhõng nhẽo, ham ăn, hậu đậu, tò mò hoặc khó tính. Thử vuốt hai bên má, đổi vị hạt và quan sát lúc bé đánh rơi vụn thức ăn. Bạn cùng nhà đôi khi cũng đến ăn ké. Các lựa chọn và kỷ niệm của những câu chuyện cũ vẫn được giữ lại.
- **Sắp xếp** cho phép đổi bốn màu tường và đặt năm món lên sàn. Kéo bằng tay hoặc chuột, chọn món rồi chạm sàn, hoặc dùng nút đặt ở chân bảng. Chọn món đã đặt rồi dùng các phím mũi tên để chỉnh vị trí. Thả hụt hoặc nhấn Escape giữa lúc kéo để trả món về chỗ cũ. **Cất món** đưa đồ về khay. Khi bật chuyển động, trở về phòng chính để xem bé đi ngửi món vừa dời.

### Tiệm nhỏ

Mở **Đi làm thêm → Tiệm nhỏ**. Sau ca đầu tiên bạn thành thợ quen. Hoàn thành ba ca để mở tiệm, kể cả ca ở quầy bánh chợ đêm. Với bản lưu cũ, game tính những biên nhận còn trong nhật ký của bé đang nuôi.

Mỗi ngày có một đơn gồm ba món. Đọc lời khách, chọn từng món rồi kéo tới túi hoặc chạm nút gói. Chọn nhầm có thể sửa ngay. Lượt và tiền chỉ thay đổi khi gói đủ ba món. Mỗi đơn dùng một ca và trả 45 xu. Cứ ba đơn, Mây ghé thăm và tặng thêm 15 xu. Từ sau ca thứ mười, nghệ nhân nhận thêm 10 xu mỗi đơn. Nếu rời giữa chừng, quay lại trong ngày để gói tiếp.

Sau đơn đầu tiên, vào **Góc chủ tiệm** để đóng kệ, bày chuông, hoa hoặc đèn. Sau ba đơn, kê gối để bé phụ gói một món mỗi ngày. Mỗi lần nâng cấp thêm 5 xu mỗi đơn. Khách quay lại thưởng thêm 5 xu.

### Chiếc chìa khóa thứ ba

Khi kết thúc tám chương **Căn cứ bí mật**, mở **Nhật ký → Xem chìa khóa** hoặc **Nhà → Phòng khách → Chìa khóa thứ ba**. Chiếc chìa có thể xuất hiện trong túi thư, trong ống chiếu hoặc dưới ô cửa sáng đèn. Cùng Mực tìm chủ nhân của chiếc gối rách qua bốn chương, mỗi ngày một chương. Xem lại lựa chọn của mình trong **Kỷ vật**.

### Tiếng chuông ngoài hiên

Sau khi chọn kết thúc cho **Chiếc chìa khóa thứ ba**, vào **Nhật ký → Nghe chuông** hoặc **Ra hiên → Tiếng chuông**. Sợi dây đứt bên cửa đưa bé đi tìm một chiếc chuông mất tích. Chỗ bạn để chiếc chìa quyết định đầu mối đầu tiên. Cùng Mây, Đốm, Mận và Muối đi qua năm chương, mỗi ngày một chương. Các lựa chọn dẫn tới ba đoạn kết. Mở **Kỷ vật** để đọc lại.

![Chăm mèo lớn tuổi, nâng cấp tiệm, tìm chuông với Mây và mừng sinh nhật cùng Mực](artwork/porch-evening.png)

### Rạp bóng tí hon

Từ ngày đầu, khi bé còn thức và đủ khỏe, mở **Chơi → Trò chơi → Rạp bóng**. Bé lên sân khấu với bộ lông và món phụ kiện đang đeo. Vở **Trăng rơi xuống ao** có ba cảnh, không tính giờ.

1. Kéo que rối cho thỏ khớp với hình nhạt trên màn. Nâng que lên để bóng to hơn, hạ xuống để bóng nhỏ lại. Khi vạch trên que chuyển sang xanh, thả tay để bé diễn. Thả hụt hoặc hủy thì que trở về chỗ cũ.
2. Bạn cũng có thể chạm ngay vào hình nhạt, dùng các phím mũi tên rồi Enter, hoặc bấm **Căn giúp bé** hai lần. Bấm **Cảnh sau** để tìm cá chép và đưa thuyền giấy lên đón trăng. Mỗi cảnh đã khớp được lưu riêng theo bé. Mở **Nhật ký → Rạp bóng** để diễn tiếp.
3. Chọn **Về trời** để nhận đèn trăng hoặc **Dưới ao** để nhận đèn cá. Tắt đèn đi ngủ để thấy chiếc đèn bên gối. **Diễn lại** cho phép đổi đèn. Lần đầu khớp bóng trong ngày tính vào việc chơi cùng bé nếu hôm đó chưa chơi.

Nếu câu chuyện trong lều kết thúc ở **Rạp bóng tí hon**, bạn có thêm lối tắt **Nhà → Rạp bóng tí hon → Vào rạp**.

Khi đã có ảnh [Một chỗ trên thảm](#một-chỗ-trên-thảm), chọn **Gọi Vá** sau buổi diễn. Trong **Đôi tai sau màn**, chỗ bạn đặt thảm quyết định Vá xuất hiện từ đâu. Căn đúng bóng để nhận ngôi sao treo trên đèn. Vá vẫn có thể tới diễn khi nhà đã đủ hai bạn.

![Bé diễn cùng thỏ, cá chép đội trăng, chọn đèn và gặp Vá](artwork/moon-stage.png)

### Bưu thiếp sau buổi diễn

Sau khi chọn đèn, bấm **Làm bưu thiếp**. Vuốt bưu thiếp, dùng phím trái/phải hoặc bấm hai nút mũi tên để chọn cảnh thỏ, cá hoặc thuyền. Khi Vá đã tặng sao, bạn có thêm cảnh hai bé cùng diễn. Bấm **Lưu vào Album** rồi **Tải bưu thiếp** nếu muốn giữ ảnh PNG 1440 × 1056.

Vào **Nhật ký → Album** để xem hoặc tải lại. Mỗi bé giữ một bưu thiếp cho mỗi cảnh. Ảnh giữ ngày chụp, màu lông, phụ kiện, đèn và khách mời kể cả sau khi bé chuyển nhà. Chọn **Đổi ảnh** để thay riêng ảnh của cảnh đang xem.

Trong **Album tình bạn**, vuốt ngang ảnh hoặc chọn tên bạn để đổi bé. Khi đang xem **Ghé thăm**, bạn sẽ tiếp tục thấy ảnh chuyến đi nếu bé kế tiếp cũng có ảnh này. Nếu chưa có, game hiện ảnh **Ở nhà**. Vuốt dọc để cuộn trang. Thả khi chưa đủ xa hoặc xoay máy giữa chừng sẽ giữ nguyên ảnh.

### Một chỗ trên thảm

Từ ngày đầu, thử lăn bóng chậm qua chân bé rồi hất nhanh về phía bên kia. Bé sẽ ghì quả bóng, vồ hoặc nằm khều khi mệt. Bạn có thể nắm lại giữa đường. Chạm một lần vẫn mở trò **Bóng len**.

Sau chương **Tiếng chuông ngoài hiên**, để ý xem ai đẩy bóng khi bé đã nằm xuống. Tùy lời hẹn với Mây, sợi len xanh bắt đầu từ phòng khách, tiệm cá hoặc mái hiên. Nếu lỡ lời nhắn, vào **Nhật ký → Gặp Vá** hoặc **Nhà → Phòng khách → Ra hiên → Gặp Vá**.

1. Kéo khăn qua vệt nước, chọn chỗ khô rồi đặt bát của Vá. Bữa của bạn mới không tốn xu và không tính vào ba bữa của bé.
2. Đưa cuộn len về phía Vá cho dây chùng xuống. Kéo về phía bé nhà rồi buông tay. Nếu khó kéo, chạm vào đồ vật hoặc dùng nút ở chân bảng.
3. Chọn màu vải. Bấm **Xoay** đến khi mái nhà hướng lên, ghép vải, luồn chỉ và vuốt phẳng. Tấm thảm này được vá miễn phí, kể cả khi chưa mở tiệm hay đã hết ca.
4. Đặt thảm **Trong nhà** hoặc **Ngoài hiên**. Xem lại ở **Nhật ký → Album** để tải ảnh PNG. Ảnh giữ nguyên màu lông, phụ kiện và màu vải lúc đặt thảm.

Vá là khách, nên nhà đã có hai bạn vẫn đón được em. Mỗi bước đã xong được lưu theo bé. Bạn có thể nghỉ một ngày rồi quay lại.

![Vá ló ra sau giỏ, chơi cuộn len, cùng bé vá thảm và đón khách ngoài hiên](artwork/va-rug.png)

### Nhà của bé

Khi bé đã về nhà, còn thức và đủ khỏe để chơi, chạm **Nhà** cạnh lời nhắn. Vuốt ngang trong cảnh, dùng hai nút mũi tên hoặc nhấn phím trái, phải khi đang chọn một nút trong phòng. Kéo vật tới đích, chạm vật hoặc dùng nút ở chân bảng. Khi thả hụt, bạn có thể thử lại ngay. Mở lại trong ngày để tiếp tục từ bước đã xong.

![Cuộn giấy, chơi cùng Tiêu, lăn tuyết và lều của hai bé](artwork/house.png)

| Phòng | Cùng bé làm gì? |
| --- | --- |
| Phòng khách | Mở **Bé bày trò**, đón **Bạn cùng nhà**, chọn phụ kiện trong **Tủ đồ**, xem **Kỷ vật** hoặc bắt đầu chuyện **Chiếc khăn biết đi**. |
| Nhà bếp | Chọn cá ngừ hoặc thịt gà, thả vào nồi rồi mang tô đến cho bé. Dùng chung phần hạt với **Giờ ăn**, nơi bạn rót nước và dọn những bữa còn lại. |
| Phòng ngủ | Đặt gối, đắp khăn cho bé hoặc vào **Căn cứ**. |
| Phòng tắm | Xoa bọt, xả nước rồi sấy khô. Bước cuối tính luôn lượt chải lông trong ngày. |
| Ban công | Gieo hạt, tưới mầm, ngắm chim hoặc **Dự hội**. |
| Sân vườn | Gọi chim, chuyền bóng cho bạn, đi **Dã ngoại** hoặc **Dự hội**. Từ phòng khách vuốt sang phải là đến sân. |

Đôi khi bé tự nghịch đồ trong phòng. Chạm món vừa rơi hoặc chọn **Bé bày trò → Trò khác** để gặp cả bảy tình huống. Bé có thể gạt cốc, trốn trong túi, kéo giấy, giấu tất, cào ghế, đuổi bướm hay rượt bóng lúc khuya. Mỗi trò xong một lần trong ngày. Bé nhớ những lần được vuốt đầu, chơi bóng, ăn pate và hồi phục sau khi ốm. Thử lặp lại một sở thích vài lần rồi xem bé rủ bạn làm gì.

**Dã ngoại và lễ hội.** Suối đá, Vườn bướm và Đồi cỏ đều có ba chặng và một kỷ vật riêng. Về đích lần đầu mở kẹp Chồi non. Mỗi mùa kéo dài bảy ngày tính từ lúc đón bé. Hội mai vàng, Đua diều, Rước đèn trăng và Đêm tuyết đầu mùa lần lượt quay lại sau một vòng 28 ngày. Huy hiệu đầu tiên mở kẹp Sao băng. Nơ anh đào và Hoa cúc có sẵn.

**Bạn cùng nhà.** Chọn tối đa hai bạn trong ba bé Nếp, Tiêu và Mơ. Chạm bé trong phòng hoặc chọn tên để cho ăn, rót nước, chải lông, khám tai và chơi chung. Mỗi bạn có bộ phụ kiện đang đeo và số ngày chăm đủ riêng. Các việc này tự nguyện, không trừ xu, không tính thêm thưởng hay ngày vắng cho bé đầu. Các bạn gắn với nhà của bé hiện tại.

### Căn cứ bí mật

Vào **Nhật ký → Đến lều** hoặc chọn **Chiếc khăn biết đi** trong phòng khách. Một chiếc khăn biến mất, hai dấu chân in lên gối, rồi một tiếng ngáy lạ vang lên trong lều. Khi dựng xong lều ở chương hai, chạm thẳng vào lều trong phòng chính để quay lại. Nếu đã đặt tên cho [cá giấy của Mực](#cá-giấy-đưa-thư), tên ấy cũng xuất hiện trong truyện.

Tính ngày mang khăn là ngày 1, tám chương mở sớm nhất vào các ngày 1, 2, 3, 4, 5, 8, 14 và 21. Mỗi ngày chơi được một chương. Nếu lỡ hẹn, chương đang chờ vẫn còn nguyên. Từ ngày tân gia có thể **Lưu ảnh** hai bé cùng món trang trí đã chọn. Ba lựa chọn cuối dẫn đến ba kết thúc. Xem lại các lựa chọn trong **Nhà → Phòng khách → Kỷ vật**.

Muốn thử nhiều chương ngay, dùng **Cài đặt → Chơi thử nhiều ngày** trên bản sao. Nhớ chăm bé trước khi sang ngày mới. Năm cảnh ở [trang thử điện thoại](#thử-trên-điện-thoại) dùng dữ liệu mẫu tách biệt.

### Ba bữa cùng bé

Khi đã ăn và uống đủ ở bữa một hoặc hai, mức **Bụng** vơi dần từ 100 về 60 trong ba giờ, kể cả khi bạn rời game. Vận động có thể làm bé đói sớm hơn. Sau bữa ba, bụng giữ mức 100 đến hết ngày. Các mức **Sạch**, **Khỏe** và **Vui** thay đổi theo việc chăm bé. Mực nước không làm mất dấu chân đã nhận.

Kéo túi hạt đến tô đỏ và bình nước đến tô xanh, hoặc dùng **Đổ hạt** và **Thay nước** ở chân bảng. Kéo về chỗ cũ, thả hụt hoặc hủy giữa chừng sẽ giữ nguyên số xu và đồ ăn. Bé nhai khi được đổ hạt, ngẩng lên tìm nước khi khát và cúi xuống uống từng ngụm. Sau bữa đầu, nếu còn kịp ăn trong ngày, bảng sẽ nhắc giờ ăn tiếp theo.

**Cho ăn** hiển thị bữa hiện tại và ba ô nhỏ. Hạt và nước cả ngày vẫn tốn **20 xu**, đã bao gồm trong phí nếu có người trông. Hãy cho bé cả hạt lẫn nước ở bữa đầu để hoàn thành phần Bụng. Hai bữa sau tùy chọn. Bỏ qua vẫn được tính ngày chăm tốt và có thể đi ngủ nếu đã làm đủ các việc khác.

Sau mỗi bữa, chọn **Lăn bóng** rồi chuyền bóng ba lần để bé đói và khát trở lại. Nút này hiện khi bé có thể chơi và không có góc khác đang khám phá dở. Kết thúc một trò chơi có điểm, tập ở cây cào, chạy chơi với bạn hoặc quay lại sau 3 giờ cũng có thể mở bữa tiếp theo. Không cần chờ nếu bé vừa vận động. Mỗi ngày tối đa ba bữa.

Khi bé muốn ăn thêm, nút **Cho ăn** có chấm đỏ và Bụng còn 60. Cho hạt hoặc nước trước đều được. Khi còn thiếu một tô, chỉ số lên 80. Đủ cả hai thì trở lại 100. Game lưu riêng từng tô ngay khi bạn đặt đúng. Chơi thêm lúc đang ăn dở không làm mất bữa. Sang ngày mới bắt đầu lại từ bữa đầu.

### Món tủ của bé

Ở bữa thứ hai hoặc thứ ba, chạm túi **Cá ngừ** hay **Thịt gà**. Nghe túi hạt sột soạt và nhìn xem bé có giơ chân khều túi không. Kéo muỗng đến tô đỏ để đổ hạt. Bạn cũng có thể chạm muỗng, tô đỏ hoặc nút **Đổ hạt**. Dùng bàn phím thì chọn bằng Tab và Enter.

Bạn có thể đổi vị đến lúc đổ hạt. Thả hụt, xoay máy hay tải lại vẫn giữ vị vừa chọn. Lần đầu bé ăn hạt ở bữa phụ, game chọn ngẫu nhiên một vị yêu thích cho riêng bé. Bữa phụ sau sẽ gợi ý vị bé chưa nếm. Hai bữa có thể cách nhau nhiều ngày.

Khi đã ăn cả hai vị, bé để lộ món tủ. Từ đó, túi bé thích có hình tim và được chọn sẵn ở mỗi bữa phụ. Bạn có thể mở **Nhật ký** để đọc lại kỷ niệm. Chi phí và số bữa trong ngày vẫn như cũ.

[Xem hai vị hạt, phản ứng của bé và Nhật ký](artwork/flavors.png)

### Bữa trưa bên cửa sổ

Từ ngày thứ 7 ở nhà, khi bé đã có [món tủ](#món-tủ-của-bé), hãy cho bé cả hạt và nước ở bữa 2 hoặc 3. Chọn **Mời Mực** khi bé đang thức và khỏe. Bạn cũng có thể mở lời mời trong **Nhật ký**. Bữa trưa dùng phần hạt có sẵn. Mời bạn hoàn toàn tùy ý, không tốn thêm xu, dấu chân hay lượt chơi.

- Tô đỏ đựng món bé thích. Chọn **Cá ngừ** hoặc **Thịt gà** cho tô xanh của Mực. Đổi ý lúc nào cũng được trước khi Mực nhận tô.
- Kéo tô xanh dọc bệ cửa sổ sang phải. Mực sẽ nhích lại gần và chìa chân đỡ. Bạn có thể chạm vào chỗ đặt tô, bấm **Đẩy tô**, hoặc dùng phím mũi tên, Home và End.
- Thả tay giữa đường để lưu vị trí. Nếu thả ra ngoài bệ, tô trở về chỗ đã lưu. Sau khi nghỉ hoặc sang ngày mới, mở **Nhật ký → Bữa trưa bên cửa sổ → Tiếp tục**.
- Thử xem hai bé sẽ làm gì nếu cùng thích một vị hoặc muốn đổi tô. Mỗi bé có một kỷ niệm riêng. Chọn **Xem lại** trong Nhật ký để xem lại kết thúc đã lưu.

[Xem lời mời, lúc Mực đón tô và hai kết thúc](artwork/window-lunch.png)

### Chiếc thuyền giấy của Mực

Từ hôm sau [bữa trưa](#bữa-trưa-bên-cửa-sổ), khi bé thức và khỏe, chọn **Cửa sổ → Thuyền giấy** hoặc mở **Nhật ký**. Mực để lại một phong thư trong chiếc thuyền trên ghế. Kéo thuyền xuống chậu, vuốt nước sang phải cho thuyền trôi đến chân bé. Bạn cũng có thể chạm thuyền, chạm mặt nước hoặc dùng Tab và Enter với các nút ở chân bảng.

Thả hụt hoặc nhấn Escape khi đang kéo sẽ trả thuyền về chỗ cũ. Sau mỗi lần tạo sóng, game nhớ quãng đường thuyền đã đi. Khi bé đón được thuyền, bấm **Mở thư**. Mực còn nhớ lần hai bé cụng trán hoặc đổi tô. Gửi hình **Cá vàng** hoặc **Ngôi sao** để Mực làm cờ cho thuyền của bé.

### Đua thuyền cùng Mực

Canh phao trên thanh màu rồi bấm **Chèo**. Vạch xanh được 3 điểm, vàng được 2, cam được 1. Thuyền đỏ của Mực đi đều 2 điểm mỗi nhịp. Phao nhanh dần qua năm nhịp. Khi giảm chuyển động, phao đứng yên ở giữa. Bạn có thể nghỉ giữa chừng rồi trở lại từ Nhật ký. Chọn **Đua lại** để thử phá kỷ lục của bé.

### Đêm hoa đăng

Chỉ cần chèo đủ năm nhịp, dù về trước hay sau Mực. Chọn **Thả đèn**, ước một điều rồi kéo đèn hoa sen xuống nước hoặc bấm nút ở chân bảng. Điều ước sẽ đi cùng ảnh kỷ niệm đầu tiên của hai bé. Chọn **Lưu ảnh** để tải PNG 1536 × 1152. Trong **Album**, bạn có thể xem lại thư và ảnh theo từng bé, kể cả khi bé đã về nhà mới. Đua lại vẫn giữ ảnh cũ. Cả chuyến đi miễn phí và không tính vào nhiệm vụ chăm sóc.

[Xem thuyền giấy, lá thư, cuộc đua và đêm hoa đăng](artwork/paper-boat.png)

### Cá giấy đưa thư

Từ hôm sau khi có ảnh đêm hoa đăng, vào những ngày không có thư theo lịch, Mực gửi ba lá thư mới. Mỗi lá chờ bạn trả lời. Bỏ lỡ vài ngày vẫn đọc tiếp được khi bé khỏe và thức.

1. Trong **Phong bì quẫy đuôi**, chọn tên **Bọt** hoặc **Vây**. Khi chưa có trò khác đang chơi dở, bạn có thể bấm **Vồ cá giấy** ngay trong thư.
2. Trong **Một chỗ bên mâm**, vẽ cho cá một tô hạt theo món tủ của bé hoặc một con sóng.
3. Trong **Bức thư dài bằng hai căn nhà**, tìm lại bức vẽ và điều ước đêm hoa đăng. Bạn có thể nối hai mái nhà hoặc gấp tấm bản đồ thành thuyền.

[Xem cảnh nghe tim, bữa ăn, lá thư và trò vồ cá](artwork/paper-fish.png)

### Vệt nắng trên thảm

Chạm **Cửa sổ → Kéo rèm**. Trượt tua rua sang phải, hoặc dùng phím mũi tên, Home, End và các nút ở chân bảng. Thả giữa chừng để lưu độ mở trong ngày. Nếu thả ra ngoài mép trên hoặc dưới, rèm trở lại vị trí đã lưu. Chạm **Trở lại** để tiếp tục tìm dấu vết trên cửa sổ.

Bé sẽ tha khăn hoặc gối từng chọn ở Góc nghỉ đến bên cửa sổ. Nếu chưa có, bé vẫn chơi trên thảm. Mở hết rèm lần đầu để lưu một câu chuyện vào Nhật ký. Đổi giữa **Ngắm mưa** và **Đón nắng** ngay trong cảnh này mà không thay đổi thời tiết của phòng.

[Xem hình ba bữa và cảnh kéo rèm](artwork/meals.png)

### Khi bé đi ngoài khay

Sau khi ăn và uống, nếu khay vẫn đầy cả ba cục, bé khỏe chờ **một phút** trong phòng trước khi lỡ tè hoặc đi ngoài. Chỉ cần xúc một cục là bé có chỗ. Mở bảng khác hoặc ẩn trang sẽ tạm dừng thời gian chờ. Quay lại thì tính tiếp, tải lại trang thì bắt đầu đợi từ đầu.

Trong **15 giây cuối**, thanh **Sạch** chuyển sang màu đỏ và hiện số giây còn lại. Bé quay về khay, khều chân rồi đợi bạn. Chạm bé, lời nhắc hoặc thanh **Sạch** để mở khay ngay. Khi bật giảm chuyển động, bé vẫn nhăn mặt và bạn vẫn có thể chạm bé để dọn.

Trong game chính, thỉnh thoảng bé đang dỗi sẽ cào cạnh khay bẩn, còn bé ốm sẽ đi chậm và nhìn về khay. Chạm khay hoặc lời nhắc để **Dọn cát** khi bé dỗi hoặc **Khám bệnh** khi bé ốm. Bạn cũng có thể dỗ bé đang dỗi bằng pate. Làm kịp thì tránh được sự cố. Bạn có 15 giây trong phòng. Khi mở bảng khác hoặc ẩn trang, thời gian chờ sẽ bắt đầu lại từ lúc bạn quay về.

Nếu bé lỡ đi ngoài khay, chạm thanh **Sạch**, [vết trên sàn](artwork/floor.png) hoặc lời nhắc trên đầu bé. Với vũng tè, kéo khăn để thấm rồi lau khô. Với phân, dùng xẻng hốt, đưa vào túi rồi lau lại. Có thể chạm vào dụng cụ, chạm đích hoặc dùng Tab và Enter ở các nút cuối bảng. Kéo hụt hay hủy kéo vẫn giữ nguyên bước. Dù đã thay cát, chỉ số Sạch vẫn thấp cho đến khi lau xong sàn.

Dọn sàn miễn phí, không tính là thay cát hay khám bệnh. Bạn có thể khám trước khi dọn, kể cả lúc hết xu. Viện phí được ghi lại để trả dần. Nếu bé dỗi, kiểm tra khay, dỗ bé rồi để bé nghỉ. Lần đầu dọn xong có một dòng trong Nhật ký.

**Dấu chân về thảm** · Sau khi lau khô sàn, bé để lại ba dấu chân nhỏ. Kéo khăn tới từng dấu theo thứ tự bạn thích, chạm trực tiếp hoặc dùng Tab và Enter. Lau hết cả ba để xem phản ứng của bé và đọc mẩu chuyện trong Nhật ký. Góc tủ và cạnh thảm có hai đoạn kết khác nhau.

Bạn có thể bỏ qua hoặc quay lại trong ngày bằng **Dọn cát → Lau dấu chân**. Khi khay đã sạch, chạm chữ **Lau** trên thanh **Sạch** để tiếp tục. Từng dấu đã lau được lưu riêng. Sang ngày mới, các dấu còn lại tự mờ đi. Việc này miễn phí và không tính vào bốn chỉ số chăm bé.

Mỗi ngày có tối đa một sự cố. Bước đang dọn được lưu riêng cho từng bé, kể cả khi qua ngày. Không phát sinh thêm khi còn vết cũ, khi bạn vắng, khi bé ngủ, nằm viện, có người trông hay đã chuyển nhà. Để thử nhanh mà vẫn giữ nguyên bản chính, mở hai [cảnh thử](#thử-trên-điện-thoại) đã có sẵn vết trên sàn.

### Nghe tim và chăm bé sau khi khám

Chọn **Khám sức khỏe**. Kéo ống nghe lên trái tim, chạm vào một trong hai hình hoặc dùng Tab và Enter. Nghe tim bao nhiêu lần cũng miễn phí. Khi tắt loa, bé vẫn phản ứng và có lời nhắn. Chỉ bấm **Khám** mới ghi nhận việc chăm sóc và viện phí nếu có.

Sau khi đưa bé ốm đi khám, chọn **Mang bữa tới**. Nếu bé có đủ hạt và nước trong ngày, sáng hôm sau Nhật ký sẽ kể chuyện bé tự ra bếp. Nếu đã chọn khăn hoặc gối, câu chuyện sẽ nhắc lại món đó.

### Bé tìm chỗ nghỉ

Từ ngày thứ hai, khi mệt, bé có thể tự đến giỏ, giẫm khăn bằng hai chân trước rồi cuộn mình. Chạm bé khi bé ở giỏ hoặc chọn giỏ trực tiếp khi tắt chuyển động. Trong **Góc nghỉ**, bạn có thể kéo khăn vào giỏ hoặc đặt gối lên thảm. Giấc nghỉ ngắn giữ nguyên ngày, xu và lịch khám. Nếu bé cần khám, bạn vẫn cần đưa bé đi khám.

### Góc nghỉ của bé

Sau khi **khám cho bé đang ốm** hoặc **dỗ bé đang dỗi bằng pate**, chạm **Góc nghỉ** ở chân bảng. Nếu đã đóng, mở lại từ **Khám sức khỏe** hoặc **Chơi** trong ngày, lúc bé còn thức. Bạn có thể bỏ qua mà vẫn chăm bé và cho bé ngủ như thường lệ.

Trong [Góc nghỉ](artwork/rest.png), đặt một món cho bé. Kéo khăn sang giỏ bên phải hoặc đưa gối đến thảm bên trái. Mũi tên đổi màu khi có thể thả tay. Nếu kéo hụt, đồ sẽ trượt về chỗ cũ. Bạn cũng có thể chạm trực tiếp vào món đồ hoặc dùng Tab và Enter ở hai nút bên dưới. Bé dùng đúng giỏ và thảm đang bày trong phòng. Tùy tính cách, bé sẽ ngửi, dụi má hoặc giẫm chân thử độ êm.

Game lưu ngay khi bạn đặt đồ. Mở lại trong ngày sẽ thấy bé đang nằm nghỉ. Sáng hôm sau, xem dấu chân in trên khăn hoặc hai nếp gấp hình tai mèo trên gối và đọc lại câu chuyện trong **Nhật ký**. Góc nghỉ miễn phí, không tự kết thúc ngày, không thay đổi điểm chăm, giấc mơ hay bước dọn sàn.

## Làm thêm

Chạm **Đi làm thêm** hoặc số xu để mở [bảng công việc](artwork/work.png). Sáu công việc đầu có 30 giây mỗi ca. Đúng được một điểm, sai mất một điểm, thấp nhất là 0. Đủ 5 điểm thì nhận lương ngay. Chuông reo khi làm đúng ba lần liền và khi đủ điểm nếu loa đang bật. Sau ảnh hội đầu tiên, bạn có thể mở thêm [Quầy bánh chợ đêm](#quầy-bánh-chợ-đêm).

| Công việc | Cách chơi | Lương |
| --- | --- | ---: |
| Quán cà phê mèo | Nhìn món khách gọi rồi kéo lên đĩa giữa quầy. | 40 xu |
| Trông mèo hàng xóm | Nhìn dáng bé để chọn cuộn len, đệm ngủ hoặc thức ăn. | 40 xu |
| Spa mèo | Giữ miếng bọt biển và chà qua từng chùm bọt. Có thể rê tay trực tiếp trên bồn. | 45 xu |
| Chụp ảnh mèo | Chờ bé mở mắt rồi chạm vào ống kính hoặc bấm **Chụp ảnh**. | 45 xu |
| Giao pate | Lái xe sang làn có đồng cá rồi thả. Tránh hai vũng nước. | 35 xu |
| Phụ trạm cứu hộ | Đưa dụng cụ tới đúng chuồng của Mây, Tép hoặc Nếp. Nếu đang nuôi mèo, bé còn được tặng bóng len. | 25 xu |
| Xưởng vá thảm | Xoay miếng vải, ghép đúng chiều, luồn chỉ rồi vuốt phẳng. | 40 xu |

**Xưởng vá thảm** mở từ ngày đầu khi bé đã về nhà, còn thức và đủ khỏe để chơi. Ca này không đếm ngược. Bạn có thể tạm nghỉ rồi quay lại đúng mũi khâu trong ngày. Chọn **Nhận 40 xu** để hoàn tất một ca.

Mọi ca đều chơi được bằng cách chạm hoặc dùng bàn phím. Chọn **Tạm nghỉ** để giữ thời gian, điểm và chuỗi làm đúng. Mở lại trong ngày và chọn **Tiếp tục**. Hết giờ mà chưa đủ điểm thì được thử lại. Game chỉ trừ lượt khi nhận lương.

[Xem cảnh chơi của cả sáu công việc](artwork/shifts.png)

### Quầy bánh chợ đêm

Sau khi chụp ảnh ở [Ngày hội khu phố](#ngày-hội-khu-phố), chọn **Đi làm thêm → Quầy bánh chợ đêm** khi bé thức và khỏe. Hai bạn trong cùng một ảnh hội sẽ ghé quầy. Khi có nhiều ảnh, dùng hai mũi tên bên dưới tên quầy để đổi cặp khách trước khi bắt đầu. Game ưu tiên ảnh gần nhất có khách chưa tặng thẻ. Ảnh đã lưu từ bản trước cũng được tính.

1. Nhìn hình bánh trên đầu khách rồi chọn khuôn cá, sao hoặc tim.
2. Kéo ca bột vào chảo hoặc bấm **Rót bột**. Khi bánh vàng, chạm vào chảo hoặc bấm **Lật bánh**. Nếu bánh cháy, chọn **Nướng lại** để làm lại chiếc đó.
3. Kéo bánh đến khách, chạm vào bạn ấy hoặc chọn tên ở cuối màn hình. Bé sẽ mang bánh tới tận nơi.

Giao đủ ba chiếc rồi bấm **Nhận 50 xu**. Ca này không có đồng hồ 30 giây. Chỉ cần canh lửa sau mỗi lần rót. Tạm nghỉ, đóng quầy hay chuyển ứng dụng đều giữ đơn đang làm trong ngày. Đổi việc sẽ bỏ ca dở. Mỗi lần nhận lương dùng một ca trong hạn mức chung.

[Xem quầy bánh và trò đoán hộp trên màn hình điện thoại](artwork/stall.png)

### Sổ bánh của bé

Khi bạn **nhận lương** ở chợ đêm, mỗi vị khách lần đầu ghé quầy sẽ tặng một thẻ. Mở **Nhật ký → Sổ bánh** để đọc. Nếu đã có biên nhận từ v1.18, game khôi phục thẻ khi chỉ có một cặp trong ảnh hội vào thời điểm đó. Nếu có nhiều cặp và không biết ai đã ghé, bạn có thể chọn cặp mình muốn cho ca sau.

- Chạm vào chân dung một bạn. Đoán khuôn cá, sao hay tim từ lời kể, sau đó tìm món trang trí theo gợi ý màu sắc. Kéo từng món lên đĩa hoặc chọn bằng nút ở cuối màn hình. Trên máy tính, dùng Tab và Enter.
- Chọn nhầm thì thử lại. Game lưu từng bước cho từng bạn. Bạn có thể chuyển thẻ hoặc đóng sổ giữa chừng. Nếu bé ngủ, dỗi hoặc ốm, bạn vẫn đọc được thẻ và có thể làm tiếp lúc bé thức, khỏe.
- Làm xong, chọn **Lật thẻ** để đọc lại lời nhắn, **Xem bánh** để xem đoạn kết hoặc **Thẻ tiếp** để tìm món khác. Chạm ổ khóa để biết cách nhận thẻ còn thiếu.

Có sáu công thức khác nhau. Ca lặp lại giữ nguyên những bánh đã làm. Mở sổ và làm bánh miễn phí, không dùng ca, không thay đổi điểm chăm sóc.

[Xem lời nhắn, trang trí và bánh đã hoàn thành](artwork/recipes.png)

## Khách quen của bé

Nhận lương lần đầu ở mỗi công việc trong sáu ca dưới đây để thêm một con dấu vào sổ của bé. Khi thấy chấm đỏ trên **Nhật ký**, chọn **Khách quen của bé → Mở sổ**. Chạm ô có phong bì để đọc thư, hoặc ô chưa có dấu để xem cần làm ca nào.

| Ca làm | Bạn mới | Món quen ở quán | Kỷ vật |
| --- | --- | --- | --- |
| Quán cà phê mèo | Sữa | Trà sữa | Tách cá |
| Trông mèo hàng xóm | Đậu | Cà phê | Cuộn len |
| Spa mèo | Bông | Trà sữa | Vịt bông |
| Chụp ảnh mèo | Mít | Bánh kem | Máy ảnh |
| Giao pate | Cốm | Cà phê | Xe giao hàng |
| Phụ trạm cứu hộ | Tép | Bánh kem | Nhà của Tép |

Thử bắt đầu ở **Phụ trạm cứu hộ**. Khi về nhà, bạn nhận được thư của Tép báo tin đã có gia đình mới. Trong ca cà phê sau đó, Tép có thể dẫn chị chủ đến gọi bánh kem. Nếu đưa nhầm món, Tép vẫn đợi. Đưa đúng món, hoàn thành ca rồi nhận lương để đọc tiếp câu chuyện trong lá thư cũ.

Quán đón một khách quen ở đầu mỗi ca, ưu tiên những bạn từ công việc khác chưa ghé lần nào. Mỗi câu chuyện chỉ thêm lời nhắn gặp lại một lần. Mở thư, trưng quà và xem lại đều miễn phí. Trong phòng có một chỗ trưng trên tủ bên trái. Chọn **Trưng trong phòng** để đổi món hoặc **Cất kỷ vật** để dọn chỗ.

Mỗi bé giữ sổ riêng. Với bản lưu cũ, game tìm dòng nhận lương đầu tiên của từng công việc trong Nhật ký để khôi phục dấu. Xu, bóng len và số ca còn lại giữ nguyên.

[Xem sổ tem, kỷ vật và lần gặp lại Tép](artwork/regulars.png)

## Mời bạn đến nhà

Sau lần gặp lại ở quán cà phê, mở **Nhật ký → Khách quen của bé → Mở sổ**. Chọn lá thư vừa có thêm lời nhắn. Khi bé đang thức và đủ khỏe, bấm nút mời ở cuối thư, chẳng hạn **Mời Đậu chơi**.

Kéo món đồ đến chỗ khách, chạm vào món đó hoặc dùng Tab rồi Enter. Mỗi bạn thích một món. Đậu và Cốm muốn chuyền bóng len, Sữa và Mít thích vồ lông vũ, Bông và Tép muốn ngủ chung gối. Chọn nhầm có thể thử lại ngay. Lời mời không tốn xu hay ca làm.

Lần đầu chọn đúng, game lưu ảnh và một dòng Nhật ký ngay khi hoạt cảnh bắt đầu. Tải lại trong ngày để tiếp tục. Chọn **Chơi lại** để xem hai bé chơi lần nữa. Ảnh đầu tiên và ngày chụp được giữ nguyên. Vào **Nhật ký → Album → Album tình bạn** để xem lại từng đôi, kể cả khi bé đã về nhà mới. **Lưu ảnh đôi** tải một tệp PNG 1024 × 608 về máy.

[Xem thư mời, lượt chuyền bóng với Đậu và ảnh ngủ trưa với Tép](artwork/playdate.png)

## Sang nhà bạn chơi

Sau khi có ảnh đôi, chọn **Thư mời** ngay dưới ảnh. Nếu đã có ảnh từ lần chơi trước, mở **Nhật ký → Khách quen của bé → Mở sổ**, chọn thư của bạn rồi bấm **Ghé nhà**. Bé cần thức và đủ khỏe để đi chơi.

Kéo **Cá giấy**, **Hoa vải** hoặc **Sao gỗ** vào túi. Bạn cũng có thể chạm món quà hoặc dùng Tab và Enter. Mỗi món có một màn chào khác nhau. Cùng hai bé lần theo ba manh mối trong phòng. Nếu bí, bấm **Gợi ý** để xem nên tìm ở đâu. Chọn nhầm không mất xu hay ca làm.

| Bạn | Chuyện trong thư |
| --- | --- |
| Sữa | Chiếc chuông cửa quán bỗng im bặt, dù đuôi Sữa vẫn quẫy. |
| Đậu | Một sợi len tím là dấu vết cuối cùng của chiếc chăn ông hay đắp cho Đậu. |
| Bông | Cả đàn sắp đến giờ ăn mà vẫn thiếu một bạn vịt con. |
| Mít | Ảnh hẹn giờ cứ thiếu một chiếc tai. Kéo hoặc chạm rèm để đón nắng rồi thử chụp lại. |
| Cốm | Giúp Cốm chuẩn bị một chuyến giao hàng bí mật cho bố. |
| Tép | Tìm chiếc vòng đỏ trước khi vệt nắng cuối ngày biến mất. |

Game nhớ món quà và từng manh mối của mỗi bạn. Nếu rời phòng, mở lại lá thư và chọn **Tìm tiếp**. Tìm đủ ba manh mối sẽ lưu ảnh và một dòng Nhật ký. Chọn **Xem ảnh → Lưu ảnh chuyến đi** để tải PNG 1024 × 784. Trong **Album tình bạn**, chuyển giữa **Ở nhà** và **Ghé thăm**. Chơi lại vẫn giữ ngày chụp, màu lông và món quà ban đầu.

[Xem cảnh chọn quà, tìm chăn và ảnh của hai bé](artwork/outing.png)

## Ngày hội khu phố

Khi đã tìm đủ ba manh mối ở nhà hai người bạn khác nhau, mở **Nhật ký → Ngày hội khu phố → Vào hội**. Các chuyến thăm đã hoàn thành ở bản trước vẫn được tính. Bé cần thức và đủ khỏe để ra sân.

1. Nếu còn nhiều nhóm chưa có ảnh, chọn **Đổi bạn** để xem từng cặp. Kéo đầu dây cờ từ cột trái sang cột phải hoặc bấm **Giăng cờ**.
2. Hai bạn mang theo món quà bạn đã tặng khi ghé nhà. Kéo từng món từ nút dưới cùng lên một móc sáng. Có thể chạm thẳng vào móc hoặc dùng Tab và Enter. Mỗi móc treo một món. Rời hội giữa chừng thì vào **Nhật ký → Bày tiếp**.
3. Chọn **Đổi bên** để hai bạn chạy qua đổi chỗ cùng quà. Chạm một bé để bé giơ chân chào trong ảnh, chạm lại để bỏ chọn. Bấm **Chụp ảnh** rồi **Lưu ảnh nhóm** để tải PNG 1216 × 896.

Mỗi cặp bạn có một ảnh cùng bé và một dòng Nhật ký. Với sáu người bạn, bé có thể sưu tầm 15 ảnh. Mở **Nhật ký → Album → Ngày hội khu phố** để lật ảnh, kể cả khi bé đã về nhà mới. Đi hội không tốn xu hay ca làm.

[Xem cảnh treo quà, tạo dáng và ảnh ngày hội](artwork/fair.png)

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
- Với **Bóng len**, chạm khi mũi tên xuất hiện. Bé đón bóng, đẩy ngược lại và trả bóng ở lượt cuối. Chạm nhanh trong lúc bóng đang lăn chỉ tính một lượt. Tắt **Chuyển động** để đến ngay vị trí kế tiếp. Sau ba lượt, chọn **Chuyền bóng** để vào trò tính điểm có kéo và thả.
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

Khi đã ăn hoặc từ ngày thứ hai, bé chào theo mức gắn bó lúc bạn mở lại phòng. Ban đầu bé chỉ vểnh tai, sau đó nhận ra mùi quen, nghiêng má và từ mức Người nhà sẽ chạy ra đón. Kéo bóng len trên thảm để bé vờn theo. Lúc rảnh, bé có thể khều chân, hất đồ khỏi tủ hoặc tha cần câu về. Chạm bé đang ngậm cần câu để mở trò chơi. Tắt chuyển động vẫn chơi được bằng nút **Chơi**.

Chạm **Chơi** rồi vuốt đầu để bé chớp mắt chào. Từ mức **Người quen** (10 điểm gắn bó), thử chạm má trái rồi má phải, bé sẽ dụi đầu theo tay bạn. Chạm **Rung chuông** để bé nghiêng tai. Khi tắt loa vẫn thấy bé phản ứng. Nếu giảm chuyển động, bé giữ tư thế tĩnh. Giữ ở bụng hơn ba giây để thấy bé cắn yêu.

Vào **Chơi → Trò chơi**, chọn một trò rồi bấm **Bắt đầu**. Bé đang nuôi sẽ chơi ngay trong phòng khách. Thanh điểm và đồng hồ thay cho các chỉ số chăm sóc trong 20 giây mỗi lượt.

Thử [vồ lông vũ ở hai phía](artwork/can-cau-v172.mp4). Từ hai lần trúng liên tiếp, bé sẽ khoe chuỗi của mình. Khi hụt, chuỗi bắt đầu lại. Lúc hết giờ, bạn có thể xem chuỗi dài nhất trong ván nếu đạt ít nhất hai lần. Mỗi lần trúng vẫn tính một điểm.

| Trò chơi | Cách chơi |
| --- | --- |
| Cần câu mèo | Kéo chùm lông qua lại trên thảm hoặc chạm sang phía đối diện. Đổi hướng để thấy dây căng và lông vũ đung đưa khi bé vồ. |
| Trốn tìm | Chạm vào đôi tai ló lên ở cửa sổ, kệ sách, tủ, giỏ ngủ hoặc hộp trên thảm. |
| Chuyền bóng | Nắm cuộn len, vuốt về phía bé rồi thả. Vuốt nhanh để bóng lăn nhanh lúc đầu. Bé đập chân lên cuộn len và đẩy lại. Cũng có thể chạm bé để chuyền. |
| Nối bong bóng | Vuốt một nét từ số 1 đến số cuối rồi nhấc tay để bé vồ. Có thể chạm từng số, kéo tiếp từ hạt vàng cuối cùng hoặc dùng phím số 1–4. |
| Đoán chiếc hộp | Ba hộp giống hệt nhau. Nhớ hộp bé chui vào rồi dõi theo 3 lần đổi chỗ. Từ 2 điểm, hộp đổi 4 lần. Từ 4 điểm, hộp đổi 5 lần và nhanh hơn. Chờ hộp dừng rồi chọn một lần. Khi giảm chuyển động, hộp đứng yên để bạn nhớ vị trí. |
| Nhảy đệm | Nhớ thứ tự chân bé chạm đệm. Khi thấy **Đến lượt bạn**, chạm theo thứ tự hoặc nhấn phím 1–3. |
| Vồ cá giấy | Chạm cá có **hai sọc trắng** giữa hai chú cá chấm bi. Cá đổi chỗ sau mỗi cú vồ và bơi nhanh dần khi bé ghi điểm. Dùng ← hoặc → rồi Enter nếu chơi bằng bàn phím. Khi giảm chuyển động, cá đứng yên. Có thể chơi ngay từ ngày đầu, kể cả trước khi nhận thư. |
| Bắt đom đóm | Chạm đom đóm bay trong phòng để bé nhảy bắt. Trò này mở từ 19 giờ đến trước 6 giờ theo giờ thiết bị. |

Trên máy tính, sau khi bấm **Bắt đầu**, dùng các phím mũi tên để nhắm và Enter hoặc phím cách để chọn. Chơi miễn phí, không cần mua đồ. Đạt ít nhất 1 điểm khi hết giờ sẽ tính cho mục Vui nếu hôm đó chưa chơi. Kỷ lục lưu riêng theo từng trò và từng bé. Chơi lại không nhận thêm dấu chân hay quà chăm đủ.

Chạm **Tạm dừng** ở cuối màn hình để nghỉ. Khi ẩn trang, trò chơi cũng tự tạm dừng. Mở lại trong ngày rồi bấm **Tiếp tục**. Nếu đã bấm **×** để về phòng, vào **Chơi → Tiếp tục chơi**. **Bỏ lượt** xóa lượt dở. Sang ngày mới, bé giữ kỷ lục và bắt đầu lượt mới.

### Tập thử và Hội chân mèo

Vào **Chơi → Trò chơi**. Chọn một trong tám trò khi trò đó đang mở rồi nhấn **Tập thử** để chơi tùy thích. Trò Bắt đom đóm vẫn mở từ 19 giờ đến trước 6 giờ. Lượt tập giữ điểm riêng trong ngày, không tính kỷ lục, quà, mục Vui hay cờ. Bấm **Tạm dừng** rồi chọn **Tiếp tục**, **Dừng tập** để về danh sách hoặc **Thi 20s** để chuẩn bị thi từ 0 điểm.

Hội có 21 cặp trò luân phiên theo ngày nuôi. Hai trò có cờ ghi số điểm cần đạt trong một lượt thi. Ngày đầu bé rủ bạn chơi **Cần câu mèo** (3 điểm) và **Nối bong bóng** (2 điểm). Chơi theo thứ tự nào cũng được. Đợi hết giờ để ghi nhận kết quả rồi chọn **Trò tiếp**. Nếu chưa đủ điểm, có thể thi lại. Sang ngày khác, hai trò đổi mới. Trò Bắt đom đóm ở ngoài lịch thi để bạn chơi Hội được cả ban ngày.

Mỗi ngày đạt cả hai mốc được tính một lần. Thắng tổng cộng **1, 3 và 5 ngày** để nhận lần lượt cờ **Nắng sớm**, **Diều giấy** và **Trăng non**. Nghỉ vài ngày vẫn giữ số ngày thắng. Chạm các lá cờ trong danh sách trò chơi hoặc vào **Nhật ký → Xem cờ**. Vuốt ảnh, dùng phím trái/phải hoặc chọn tên từng lá cờ để xem lại bé hôm nhận cờ. Ảnh cũng được giữ trong Album sau khi bé về nhà mới.

Mở **Cài đặt → Độ mượt 3D → Đo độ mượt**, bật chuyển động rồi thử cả lượt tập và lượt thi. Mở lại Cài đặt để xem P95 và số khoảng khung hình trên 50 ms riêng từng trò và từng chế độ. Chỉ những lượt có ít nhất hai khung hình chuyển động mới có số đo riêng.

### Nhảy đệm

Mở **Chơi → Trò chơi → Nhảy đệm** từ ngày đầu. Bé nhảy qua ba đệm đánh số. Đợi bé quay lại giữa rồi chạm theo thứ tự, dùng các phím **1, 2, 3** hoặc chọn đệm bằng **← →** và **Enter**. Nhấc tay trên đúng đệm để xác nhận. Rê ngón tay ra ngoài hoặc hủy thao tác sẽ giữ các bước đã đúng. Khi giảm chuyển động, nhìn số đệm trong lời nhắc và dấu vàng dưới đệm.

Mỗi chuỗi đúng được một điểm. Chuỗi đầu dài hai bước, sau đó tăng dần đến năm. Nếu quên, bấm **Xem lại** để giữ các bước đã đúng và xem bé làm mẫu từ đầu. Khi thi, đồng hồ vẫn chạy trong lúc xem. Nếu chọn sai, dấu đỏ đánh dấu đệm vừa chạm, dấu vàng chỉ đệm cần chọn. Bé sẽ làm lại chuỗi đó cho bạn thử từ bước đầu.

Đạt hai điểm trong lượt thi khi trò có cờ để hoàn thành mốc Hội. Lần đầu thi được ít nhất ba điểm, bé để lại một mẩu chuyện trong Nhật ký. Có thể thử riêng bằng **Nhảy đệm** ở `/?kiemtra=1`.

### Nối bong bóng

Mở **Chơi → Trò chơi → Nối bong bóng**. Nếu đang chơi dở trò khác, hãy hoàn tất lượt đó trước. Trong 20 giây, mỗi chuỗi đúng được một điểm. Hai chuỗi đầu có hai bóng, hai chuỗi tiếp có ba, rồi mỗi chuỗi có bốn bóng. Lần đầu kết thúc ván với ít nhất 5 điểm, mở **Nhật ký** để đọc chuyện quả bóng vỡ trên mũi bé.

Chạm từng số để giữ từng bước hoặc vuốt qua nhiều số rồi thả trên bóng vừa nối. Nếu thả hụt, hủy hoặc xoay máy, bé vẫn nhớ các số đã xác nhận trước khi bắt đầu đường vuốt đó. Để thử lưu giữa chừng, chạm số 1, tạm dừng, tải lại rồi chọn **Tiếp tục**. Khi tắt chuyển động, các bóng đứng yên và bé phản hồi ngay khi nối xong.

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

**Gọi bé dậy** ở chân màn hình để chơi tiếp trong ngày. Nếu bé không ôm quà, bạn cũng có thể chạm trực tiếp vào bé. Khi bé có quà, chạm vào bé vẫn mở giấc mơ. Bạn có thể đánh thức bé từ bảng **Đi ngủ**. Ngày, số xu, ca làm và các việc đã chăm đều giữ nguyên.

Nếu đang mơ dở, hãy cho bé ngủ lại trong cùng ngày rồi chọn **Mơ tiếp**. Giấc mơ đã hoàn thành vẫn được ghi vào nhật ký sáng hôm sau dù bạn gọi bé dậy trước đó.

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

## Thư mời từ khu vườn

Sau bức ảnh đầu tiên, chạm [phong bì của Mực](artwork/garden-letter.png) trong vườn. Mực kể lại chuyện vị khách đã đậu ở đâu và mách cách đón bạn còn lại. Chọn **Chuông gió** hoặc **Cá giấy**, bấm **Treo lên** rồi **Về với bé** để xem món quà bên cửa sổ. Có thể mở lại thư để đổi món.

Khi cả hai chậu đều đã có ảnh, vào **Nhật ký → Album** để xem ảnh chung và lưu PNG. Bản lưu cũ đã có đủ ảnh cũng mở được ngay.

## Bưu điện bên cửa sổ

Sau khi đón bé, chạm ô thư màu vàng dưới bốn chỉ số để chọn một góc trú. Trong 30 ngày đầu có 19 câu chuyện theo lịch. Sau đêm hoa đăng, Mực còn gửi thêm [ba lá thư cá giấy](#cá-giấy-đưa-thư) vào những ngày trống. Thư từ trạm cứu hộ kể về Mực, bé tam thể đang chờ nhà mới. Lựa chọn của bạn thay đổi lời hồi âm, đồ đạc trong phòng, trò chơi và cách bày bữa ăn. Ngày 30, bạn chọn chủ đề cho những lá thư tháng sau.

Ngày 6, gấp cá vàng hoặc sao giấy. Ngày 9, chọn một chiếc nơ từ phong bì của Mực. Ngày 13, giữ chuông nhỏ hoặc hạt thủy tinh và gửi món còn lại về trạm. Có 8 cách kết hợp nếu đọc đủ ba thư. Kỷ vật xuất hiện bên cửa sổ và trong nhật ký. Dù bỏ lỡ thư trước, bạn vẫn có thể nhận thư tiếp theo.

Ngày 14, Mực gửi ảnh chơi với món nhận được. Giữ chuông thì bạn sẽ thấy Mực đuổi đốm sáng xanh. Giữ hạt thủy tinh thì Mực rung chuông. Nếu lỡ thư ngày 13, Mực sẽ ngậm phong bì ra cửa. Từ ngày 14 có thể xem ảnh trong **Nhật ký**, kể cả khi chưa chọn con dấu.

Trong tháng thứ hai, Mực gửi một tấm thiệp vào ngày 32. Bạn vẽ cá đỏ hoặc lá xanh, rồi chọn cách chào một người bạn nhút nhát vào [ngày 44](artwork/month-two.png). Đến ngày 52, bạn chọn kẹp sao vàng hoặc trái tim cho khung ảnh. Thư ghi nhớ ảnh đôi đang treo khi bạn trả lời lần đầu, hoặc ảnh đôi mới nhất nếu bạn đang treo ảnh khác. Nếu chưa có ảnh đôi, hai dấu chân trên thiệp mở ra một câu chuyện riêng.

Bạn có thể đóng thư rồi mở lại trong ngày. Khi bé ốm hoặc đang dỗi, hãy chăm bé trước. Mỗi câu trả lời chỉ được ghi một lần vào **Nhật ký**. Đọc thư không tính là đã chăm bé.

Các tình huống làm quen và chơi cùng mèo tham khảo Cats Protection về [những ngày đầu về nhà](https://www.cats.org.uk/help-and-advice/getting-a-cat/bringing-a-cat-home) và [các buổi chơi ngắn](https://www.cats.org.uk/help-and-advice/cat-behaviour/cats-and-play). Ý tưởng cho bé sở thích riêng lấy cảm hứng từ [Neko Atsume 2](https://www.nekoatsume.com/sp2/index_en.html).

## Ảnh từ nhà mới

Sau khi chọn gia đình mới, đợi đủ 7 ngày trong game để xem [tấm ảnh đầu tiên](artwork/new-home.png). Mỗi tuần có thêm một ảnh. Bé nhút nhát ló tai khỏi hộp, bé tinh nghịch rủ chuyền len, bé ham ăn canh tô, còn bé quấn người thì ngủ trên khăn. Tám cảnh luân phiên với lời nhắn của từng gia đình.

- Mở **Album kỷ niệm** ở màn hình đón mèo. Khi đã đón bé khác, vào **Nhật ký → Album** hoặc chọn **Tin từ nhà mới → Ảnh mới nhất** trong Nhật ký.
- Chọn tên bé rồi vuốt ảnh sang phải để xem tuần trước, sang trái để xem tuần sau. Bạn cũng có thể dùng nút **Trước**, **Sau** hoặc phím ← → khi đang chọn ảnh. Vuốt ngắn rồi thả để giữ nguyên tuần.
- Nếu hai bé trùng tên, ngày chuyển nhà giúp phân biệt các bé. Khi mở lại trong ngày, Album nhớ tuần đang xem.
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
| `src/houseState.ts`, `src/house.ts` | Trạng thái từng bé, đổi ngày, khôi phục bản lưu, luật chơi trong nhà và các nhánh truyện |
| `src/DayHouse.tsx`, `src/HouseStage.tsx`, `src/house.css`, `src/houseArt.ts` | Sáu phòng, dã ngoại, lễ hội, kéo và lăn vật, vẽ cảnh và lưu ảnh lều |
| `src/HouseGuests.tsx`, `src/guestsAtHome.css` | Lều, bạn cùng nhà và đồ vật bé làm rơi trong phòng chính |
| `src/decor.ts`, `src/DecorShop.tsx`, `src/DecorArt.tsx`, `src/decor.css` | Mẫu giỏ và thảm, phản ứng của bé, giá mua, xem trước và đặt đồ |
| `src/neighbors.ts`, `src/neighborStories.ts`, `src/NeighborsPanel.tsx`, `src/PorchArt.tsx`, `src/neighbors.css` | Lịch ghé thăm, lựa chọn, hội thoại, tranh cửa sổ và ảnh đêm hội |
| `src/postcard.ts`, `src/postcardStory.ts`, `src/PostcardPanel.tsx`, `src/postcardArt.ts`, `src/mucArt.ts`, `src/postcard.css` | Ngày nhận thư, lời Mực, hai mặt thiếp, dấu chân hồi âm và ảnh PNG |
| `src/trail.ts`, `src/trailPath.ts`, `src/TrailRoom.tsx`, `src/useTrailCat.ts`, `src/TrailGift.tsx`, `src/trail.css` | Câu đố theo màu dấu chân, đường chạy trong phòng và quà của Mực |
| `src/dream.ts`, `src/dreamGame.ts`, `src/DreamRoom.tsx`, `src/dreamArt.ts`, `src/dream.css` | Tiến độ trong đêm, câu chuyện sáng hôm sau, bầu trời và vật thể tương tác |
| `src/garden.ts`, `src/gardenGame.ts`, `src/GardenRoom.tsx`, `src/GardenPlant.tsx`, `src/gardenArt.ts`, `src/garden.css` | Hạt từ giấc mơ, tiến độ tưới từng chậu, cảnh vườn và hình cây dùng chung với phòng và Album |
| `src/gardenVisit.ts`, `src/GardenGuest.tsx`, `src/guestArt.ts`, `src/guest.css`, `src/GardenPhoto.tsx`, `src/gardenPhoto.css` | Khách theo loài hoa, chọn chỗ đậu, ảnh trong Album và bản PNG |
| `src/RoomPanels.tsx`, `src/YarnRoll.tsx`, `src/picture.ts`, `src/roomArt.ts` | Trò tìm dấu vết, lăn bóng trên thảm, bộ ảnh và tranh phòng khách |
| `src/gardenMail.ts`, `src/GardenLetter.tsx`, `src/SillCharm.tsx` | Thư của Mực, gợi ý vị khách tiếp theo và quà treo cửa |
| `src/match.ts`, `src/play.ts`, `src/stepGame.ts`, `src/stepArt.ts`, `src/PlayRoom.tsx`, `src/toyMotion.ts`, `src/play.css`, `src/bubbles.ts`, `src/bubbleArt.ts` | Luật tám trò, lưu lượt và kỷ lục, chuyển động đồ chơi, điều khiển cảm ứng và bàn phím |
| `src/skills.ts`, `src/Training.tsx`, `src/TrickCat.tsx`, `src/trainingArt.ts`, `src/training.css` | Kỹ năng, cử chỉ, động tác của bé và kỷ niệm ngày mưa |
| `src/furniture.ts`, `src/playLayout.ts`, `src/playArt.ts`, `src/Wand.tsx` | Vị trí đồ đạc, vùng chạm, tư thế của bé và đồ chơi trong phòng khách |
| `src/Care.tsx`, `src/CareTools.tsx`, `src/care.css` | Ba bữa ăn, thao tác chăm sóc, dụng cụ và cửa hàng |
| `src/Checkup.tsx`, `src/checkup.css` | Ống nghe, tiếng tim và hướng dẫn sau khám |
| `src/flavor.ts`, `src/Snack.tsx`, `src/snack.css` | Sở thích của từng bé, túi hạt, muỗng và tiếng sột soạt ở bữa phụ |
| `src/LunchInvite.tsx`, `src/Lunch.tsx`, `src/lunchGame.ts`, `src/lunchArt.ts`, `src/lunch.css` | Mời Mực, trượt tô trên bệ cửa sổ, đổi món và lưu kỷ niệm |
| `src/boatState.ts`, `src/boatGame.ts`, `src/BoatStory.tsx`, `src/BoatPond.tsx`, `src/BoatRace.tsx`, `src/BoatPhoto.tsx`, `src/boatArt.ts`, `src/boat.css` | Thả thuyền, gửi hình cho Mực, chèo năm nhịp và lưu ảnh hoa đăng theo bé |
| `src/Curtain.tsx`, `src/curtainArt.ts`, `src/curtain.css` | Kéo rèm, đón nắng và ngắm mưa cùng bé |
| `src/Work.tsx`, `src/WorkScene.tsx`, `src/workArt.ts`, `src/shift.ts`, `src/work.css` | Sáu cảnh làm thêm, thao tác, chuỗi làm đúng, tạm nghỉ và nhận lương |
| `src/stallState.ts`, `src/stall.ts`, `src/NightStall.tsx`, `src/stallArt.ts`, `src/stall.css` | Quầy bánh, đơn của khách dự hội, kéo rót, canh lửa, giao bánh và lưu ca |
| `src/recipes.ts`, `src/RecipeBook.tsx`, `src/recipeArt.ts`, `src/recipes.css` | Sáu thẻ từ khách quen, lời kể, lựa chọn và tranh trong Sổ bánh |
| `src/floor.ts`, `src/FloorSpot.tsx`, `src/FloorCleanup.tsx`, `src/FloorMark.tsx`, `src/floorArt.ts` | Cảnh báo bên khay, hai kiểu sự cố, dụng cụ và bước dọn của từng bé |
| `src/RestCorner.tsx`, `src/restArt.ts`, `src/BeddingArt.tsx`, `src/rest.css`, `src/useCarry.ts` | Góc nghỉ, khăn và gối nền trong suốt, phản hồi kéo thả và kỷ niệm buổi sáng |
| `src/cakeArt.ts`, `src/useCarry.ts` | Hình bánh và thao tác kéo dùng chung ở quầy và trong sổ |
| `src/guestBook.ts`, `src/regulars.ts`, `src/RegularsPanel.tsx`, `src/regulars.css` | Dấu nghề, thư và món quen, khách trở lại quán, khôi phục dấu từ Nhật ký cũ |
| `src/playdateGame.ts`, `src/Playdate.tsx`, `src/playdate.css`, `src/FriendPhoto.tsx`, `src/friendPhoto.css` | Mời khách đến nhà, gợi ý trong thư, hoạt cảnh hai bé và Album tình bạn |
| `src/visitGame.ts`, `src/Outing.tsx`, `src/visitArt.ts`, `src/outing.css` | Sáu lá thư, cảnh nhà từng bạn, manh mối và thao tác kéo rèm |
| `src/PackGift.tsx`, `src/packGiftArt.ts`, `src/packGift.css`, `src/VisitPrint.tsx`, `src/visitPrint.css` | Kéo quà vào túi, vẽ và lưu ảnh chuyến đi |
| `src/fairGame.ts`, `src/Fair.tsx`, `src/fair.css` | Chọn cặp bạn dự hội, kéo cờ, treo quà và đổi chỗ |
| `src/fairArt.ts`, `src/FairPhoto.tsx`, `src/fairPhoto.css` | Sân hội, dây cờ, ảnh nhóm trong Album và xuất PNG |
| `src/JobCharm.tsx`, `src/jobCharm.css` | Sáu kỷ vật dùng chung trong sổ và phòng khách |
| `src/FriendPanel.tsx`, `src/friend.ts`, `src/friendArt.ts` | Chơi cùng Mực, ảnh đôi và tranh trong thư |
| `src/Bond.tsx`, `src/trust.ts`, `src/bondArt.ts`, `src/bond.css` | Mốc gắn bó, lời chào và năm kỷ niệm có tương tác |
| `src/Life.tsx`, `src/Notes.tsx`, `src/events.ts`, `src/WindowCharm.tsx` | Nhật ký, thẻ 30 ngày, chuyện trong nhà, kỷ vật và cài đặt |
| `src/Journey.tsx`, `src/journeyGame.ts`, `src/journeyArt.ts`, `src/journey.css` | Bản đồ sáu mốc, tiến độ theo từng bé, gợi ý và lối tắt đến hoạt động |
| `src/Album.tsx`, `src/album.css`, `src/albumPage.ts`, `src/homeMail.ts`, `src/homePhotoArt.ts` | Album, trang đang xem, lời nhắn và ảnh pixel hằng tuần từ nhà mới |
| `tests/*.test.ts` | Kiểm thử luật theo ngày, khôi phục tiến trình, nhánh truyện, âm thanh và chuyển động bằng Node.js |
| `playwright.config.ts`, `tests/e2e/` | Chơi thử tự động trên bản build với Chromium và WebKit |

## Giao diện pixel art

- [src/pixel.css](src/pixel.css) định nghĩa bảng màu, đơn vị lưới `--px`, phông VT323 hỗ trợ tiếng Việt, nút, khung, thanh công cụ và hộp thoại. Dùng `.box` cho khung, `.gold` cho hành động chính, `.soft` cho nút phụ. Dùng `Sheet`, `Line` và `Actions` từ [src/shared.tsx](src/shared.tsx) khi thêm màn mới.
- [src/style.css](src/style.css) bố trí màn mở đầu và đón mèo. [src/home.css](src/home.css) bố trí phòng và nhật ký. [src/care.css](src/care.css) và [src/work.css](src/work.css) đi cùng các cảnh tương tác khi mở từng hoạt động.
- [src/model/kitten.ts](src/model/kitten.ts) dựng mèo, [src/model/Backdrop3D.tsx](src/model/Backdrop3D.tsx) dựng phố mưa và phông phòng, [src/model/view.ts](src/model/view.ts) cập nhật phòng khi chơi. [src/icons.tsx](src/icons.tsx) chứa biểu tượng SVG theo lưới 16 × 16. Tranh WebP cũ được giữ trong `artwork/original/`, ngoài bản build.
- [src/audio.ts](src/audio.ts) giải mã tiếng mưa bằng Web Audio, bỏ 80 ms ở hai đầu, trộn chồng 1,25 giây và lặp trực tiếp trên bộ đệm. Các lần kêu dùng lại cùng bản ghi với âm lượng, cao độ và khoảng nghỉ tùy trạng thái. Hai tệp MP3 gốc trong `public/sounds/` được tạo bằng Sound.
