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

- Bấm **Lại gần** hoặc chạm vào mèo. Chọn một trong ba cách đón rồi bấm **Chọn mèo và đặt tên**. Chạm từng bé để xem trước. Giữ nút ký giấy hứa một giây. Khi mua mèo con, bạn có thể ghé thăm và đổi tên trước khi ký vào ngày 5.
- [Bảng chọn 9 ngoại hình](artwork/kitten-picker.png) gồm Mướp cam, Mướp xám, Trắng sữa, Tam thể, Tuxedo, Xiêm, Anh lông ngắn, Mun và Ba Tư. Cả ba cách đón đều có đủ chín lựa chọn. Chi phí, ngày đón và tính cách ban đầu phụ thuộc vào cách đón.
- Để đổi ngoại hình cho bé đang nuôi, chạm **tên bé → Đổi ngoại hình**, chọn mẫu rồi bấm **Áp dụng**. Đổi miễn phí và giữ nguyên tiến trình. Ảnh trong phòng của bé được vẽ lại theo ngoại hình hiện tại. Những bé đã chuyển nhà giữ ngoại hình riêng trong album.
- Chạm **Bụng**, **Sạch**, **Khỏe** và **Vui** để chăm bé. Chạm tên bé hoặc mức gắn bó để xem chi tiết. Hàng nút dưới cho phép cho ăn, dọn cát, chải lông và chơi. Chạm **Khỏe** hoặc dấu cộng đỏ để khám. Xem giấy hứa trên tường, thẻ điểm danh và báo cáo trong **Nhật ký**.
- Bật **Cài đặt → Chơi thử nhiều ngày** để tạo bản sao. Chạm vào ngày bên cạnh tên bé hoặc chọn **Sang ngày mới** trong cài đặt để đi tiếp 1, 3, 7 hay 30 ngày. Những ngày bỏ qua vẫn tính là vắng mặt trong bản thử.
- Bản thử chỉ chuyển ngày khi bạn chọn và vẫn mở lại sau khi tải lại trang. Chạm **Thử** màu vàng, tắt **Chơi thử nhiều ngày** rồi chọn **Về bản chính** để xóa bản sao. Xu, ảnh và lựa chọn khi thử không chuyển về. **Bản chính vẫn theo lịch thật**, kể cả những ngày bạn dùng bản thử.
- Âm thanh mặc định bật. Nếu trình duyệt chặn tự phát, chạm vào màn hình để nghe. Nút loa nhớ lựa chọn tắt tiếng. Game ngừng phát khi ẩn trang và thử phát lại khi bạn quay về.
- Trong phòng khách, bé tự kêu cách nhau 7–12 giây khi đói, 14–22 giây khi ốm, 18–30 giây khi bình thường và 25–40 giây khi vui. Bé ngừng gọi khi ngủ, nằm viện, khi bạn mở bảng khác, ẩn tab hoặc tắt loa.

## Khám phá phòng khách

Sau khi cho ăn, để màn hình phòng khách mở khoảng 9 giây. Bé có thể nhảy lên bậu cửa, chui vào hộp, ngủ trong giỏ hoặc tha bóng về. Khi bé dừng ở một góc, chạm vào bé để chơi cùng. Khi tắt chuyển động hoặc bật giảm chuyển động trên thiết bị, bạn vẫn có thể chạm vào từng đồ vật.

- Chạm **cửa sổ**, **tủ gỗ**, **chậu cây**, **giỏ ngủ** hoặc **bóng len**. Mua thêm **cây cào** trong cửa hàng để mở góc thứ sáu. Chạm ba lần theo vị trí mũi tên hoặc vuốt từ trên xuống ở cây cào. Trò đang mở tự lưu từng bước trong ngày.
- Chạm **khung ảnh** hoặc vào **Nhật ký → Khoảnh khắc** để xem 10 ảnh và gợi ý tìm ảnh còn thiếu. Tấm đầu tiên tự treo lên tường. Chọn một tấm khác rồi bấm **Treo lên tường** để đổi. Chơi lại vẫn giữ ngày chụp đầu tiên.
- Chạm **tên bé** để xem tính cách. Bé có thể quấn người, tinh nghịch, nhút nhát hoặc ham ăn. Cách chăm và các trò vừa chơi ảnh hưởng tới những nơi bé thích ghé. Mỗi góc chỉ tác động một lần mỗi ngày. Chơi trong phòng không thay cho các việc chăm hằng ngày.
- Ánh sáng theo giờ thiết bị, chuyển sang hoàng hôn lúc 17 giờ, đêm lúc 19 giờ và sáng lúc 6 giờ. Thời tiết mô phỏng theo tuần kể từ ngày đón bé. Ngày thứ 3 có mưa, ngày thứ 6 có giông và ngày thứ 7 có khách bên cửa sổ.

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
| `src/Intro.tsx`, `src/Home.tsx` | Mở đầu, phòng khách và trạng thái chờ |
| `src/Onboarding.tsx`, `src/PromiseText.tsx`, `src/kittens.css` | Chọn mèo, đặt tên, ký giấy hứa và đổi ngoại hình |
| `src/coats.ts`, `src/profiles.ts`, `src/pixels.ts` | Mã ngoại hình, tên gợi ý, dáng tai, mắt và họa tiết lông |
| `src/room.ts`, `src/RoomStage.tsx`, `src/room.css` | Tính cách, thời tiết, di chuyển và vùng chạm đồ vật |
| `src/RoomPanels.tsx`, `src/picture.ts`, `src/roomArt.ts` | Trò tìm dấu vết, bộ ảnh và tranh phòng khách |
| `src/play.ts`, `src/PlayRoom.tsx`, `src/play.css` | Luật năm trò, lưu lượt và kỷ lục, giao diện, điều khiển cảm ứng và bàn phím |
| `src/furniture.ts`, `src/playLayout.ts`, `src/playArt.ts`, `src/Wand.tsx` | Vị trí đồ đạc, vùng chạm, tư thế của bé và đồ chơi trong phòng khách |
| `src/Care.tsx`, `src/Work.tsx`, `src/shift.ts` | Thao tác chăm sóc, cửa hàng, sáu việc làm thêm và nhận lương |
| `src/FriendPanel.tsx`, `src/friend.ts`, `src/friendArt.ts` | Chơi cùng Mực, ảnh đôi và tranh trong thư |
| `src/Bond.tsx`, `src/trust.ts`, `src/bondArt.ts`, `src/bond.css` | Mốc gắn bó, lời chào và năm kỷ niệm có tương tác |
| `src/Life.tsx`, `src/Notes.tsx`, `src/events.ts`, `src/WindowCharm.tsx` | Nhật ký, thẻ 30 ngày, chuyện trong nhà, kỷ vật và cài đặt |
| `src/Album.tsx`, `src/album.css`, `src/albumPage.ts`, `src/homeMail.ts`, `src/homePhotoArt.ts` | Album, trang đang xem, lời nhắn và ảnh pixel hằng tuần từ nhà mới |
| `tests/` | Kiểm thử luật theo ngày, khôi phục tiến trình, nhánh truyện, âm thanh và chuyển động bằng Node.js |

## Giao diện pixel art

- [src/pixel.css](src/pixel.css) định nghĩa bảng màu, đơn vị lưới `--px`, phông VT323 hỗ trợ tiếng Việt, nút, khung, thanh công cụ và hộp thoại. Dùng `.box` cho khung, `.gold` cho hành động chính, `.soft` cho nút phụ. Dùng `Sheet`, `Line` và `Actions` từ [src/shared.tsx](src/shared.tsx) khi thêm màn mới.
- [src/style.css](src/style.css) bố trí màn mở đầu và đón mèo. [src/home.css](src/home.css) bố trí phòng, chăm sóc, nhật ký và việc làm thêm.
- [src/pixels.ts](src/pixels.ts) vẽ mèo trên lưới 112 × 112. [src/scenes.tsx](src/scenes.tsx) vẽ cảnh mưa và quản lý kích thước Canvas. [src/roomArt.ts](src/roomArt.ts) vẽ phòng khách. [src/icons.tsx](src/icons.tsx) chứa biểu tượng SVG theo lưới 16 × 16. Tranh WebP cũ được giữ trong `artwork/original/`, ngoài bản build.
- [src/audio.ts](src/audio.ts) giải mã tiếng mưa bằng Web Audio, bỏ 80 ms ở hai đầu, trộn chồng 1,25 giây và lặp trực tiếp trên bộ đệm. Các lần kêu dùng lại cùng bản ghi với âm lượng, cao độ và khoảng nghỉ tùy trạng thái. Hai tệp MP3 gốc trong `public/sounds/` được tạo bằng Sound.
