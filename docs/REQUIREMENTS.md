# Tài liệu yêu cầu: Website Rèm thiết kế Love is You

> Nguồn: **Phiếu DEV 123 – Rèm thiết kế Love is You** (sale ghi), cùng logo và kho ảnh trên Drive của phiếu (xem ngày 28/12/2026).
> Đây là nguồn sự thật duy nhất về nội dung và phạm vi. Yêu cầu thay đổi thì sửa file này trước (kèm mục 11), rồi mới sửa code.

**Cách đọc nhãn**

| Nhãn | Nghĩa |
|---|---|
| **[P]** | Có trong phiếu. Bắt buộc, không tự đổi |
| **[T]** | Thấy trực tiếp trên logo, ảnh của khách. Dùng được |
| **[Đ]** | Dev đề xuất để làm được demo. Đổi được, nhưng phải ghi vào mục 11 |
| **Q…** | Chưa rõ, phải hỏi sale. Xem mục 9 |

---

## 1. Thông tin phiếu [P]

| Mục | Giá trị |
|---|---|
| STT phiếu | 123 |
| Ngày giao hồ sơ | 24/12/2026 |
| Sale phụ trách | Ngọc Ánh |
| Mã DN (file sale) | DN0108 |
| Tên doanh nghiệp | Rèm thiết kế Love is You |
| Ngành | Nội thất / Xây dựng |
| Tỉnh / TP | Hà Nội |
| Ngôn ngữ website | Tiếng Việt |

**Ô để trống trong phiếu:** người liên hệ, website hiện tại, khách đồng ý xem demo, website tham khảo, nội dung sẵn có (giới thiệu, bảng giá, giờ mở cửa), lưu ý / điều cần tránh, ưu tiên, hạn giao demo, ngày gửi khách, phản hồi của khách. Ô "Nhắc" ghi **SALE GHI HẠN**, tức là sale còn nợ hạn giao. Không tự điền thay.

**Dev phải điền vào phiếu:** dev phụ trách, trạng thái demo, link demo, trạng thái gửi sale. Chọn "Xong - chờ sale gửi" thì phiếu tự đóng, nên chỉ chọn khi link demo đã mở được.

---

## 2. Mục tiêu và khách hàng

- **Mục tiêu: bán hàng.** [P]
- Phiếu không yêu cầu giỏ hàng và không có bảng giá. Vì vậy hành động chính của website là **đặt lịch khảo sát, đo đạc tại nhà**; hành động phụ là gọi, Zalo, Messenger. [Đ]
- Đường đi chính: xem loại rèm → xem chi tiết → đặt lịch hoặc nhắn tin. [Đ]

**Khách hàng mục tiêu [P]:** gia đình ở Hà Nội đang hoàn thiện nhà mới hoặc làm mới nội thất. Họ quan tâm thẩm mỹ, thích rèm "thiết kế" kiểu căn hộ Hàn Quốc, có nhu cầu rèm tự động và rèm mái che.

---

## 3. Thương hiệu và liên hệ

| Mục | Giá trị | Nguồn |
|---|---|---|
| Tên hiển thị | Rèm thiết kế Love is You | [P] |
| Khẩu hiệu trên logo | "Về nhà thôi" | [T] |
| SĐT / Zalo | 0937887866, hiển thị `093 788 7866`. Ảnh của khách cũng in số này | [P] [T] |
| Địa chỉ cửa hàng | Số 5 Phùng Khắc Khoan, Hai Bà Trưng, Hà Nội | [P] |
| Facebook | https://www.facebook.com/remloveisyou | [P] |
| Google Maps | https://www.google.com/maps?cid=6755907975647910606 | [P] |
| Link gọi | `tel:0937887866` | [Đ] |
| Link Zalo | `https://zalo.me/0937887866` | [Đ] |
| Link Messenger | `https://m.me/remloveisyou` (suy ra từ tên Page, phải bấm thử) | [Đ] |
| Giờ mở cửa | Chưa có (Q4) | – |

### Điểm mạnh (USP)

| Nội dung trong phiếu [P] | Dùng trên web [Đ] |
|---|---|
| Định vị "rèm thiết kế" | Có, là thông điệp chính |
| Có cửa hàng tại số 5 Phùng Khắc Khoan, Hai Bà Trưng | Có |
| Dòng sản phẩm đa dạng: cầu vồng, tự động, mái che, voan thêu, vintage | Có |
| Page có 73K người theo dõi, đăng bài đều | Được ghi "73K người theo dõi trên Facebook"; kiểm tra lại số trước khi go-live |
| Tháng 12 có bài ngày 8, 10, 11, 12; đang chạy quảng cáo Facebook | **Không.** Đây là ghi chú nội bộ của sale |

---

## 4. Sản phẩm và dịch vụ

### 4.1. Danh mục loại rèm

Phiếu yêu cầu danh mục theo loại rèm: "cầu vồng, tự động, mái che, voan, vintage…". Năm loại dưới đây là bắt buộc. Dấu "…" cho phép thêm loại, nhưng chỉ thêm khi khách xác nhận.

| # | Loại [P] | Mô tả trong phiếu [P] | Slug [Đ] |
|---|---|---|---|
| 1 | Rèm cầu vồng | Phong cách Hàn Quốc | `rem-cau-vong` |
| 2 | Rèm tự động | Đóng mở bằng nút bấm | `rem-tu-dong` |
| 3 | Rèm mái che | Cho giếng trời, sân thượng | `rem-mai-che` |
| 4 | Rèm voan thêu | Một trong 2 mục nổi bật trên Page | `rem-voan-theu` |
| 5 | Rèm vintage | Một trong 2 mục nổi bật trên Page | `rem-vintage` |

### 4.2. Dịch vụ [P]

Tư vấn, thiết kế rèm cho **nhà mới** hoặc **thay rèm cũ**. Đây là dịch vụ, không phải loại rèm: không đưa vào bộ lọc danh mục, chỉ dẫn tới form đặt lịch.

---

## 5. Chức năng

Năm chức năng F1–F5 đều có trong phiếu. Phần "Tiêu chí chấp nhận" do dev viết để kiểm tra được.

| Mã | Yêu cầu [P] | Tiêu chí chấp nhận [Đ] |
|---|---|---|
| **F1** | Danh mục theo loại rèm | Đủ 5 loại ở mục 4.1. Lọc được theo loại, link của từng loại chia sẻ được. Loại chưa có mẫu thì hiện lời mời tư vấn, không để trang trắng |
| **F2** | Trang chi tiết có **ảnh, chất liệu, ứng dụng** | Đủ cả 3 phần. Nhiều ảnh thì xem được từng ảnh. Chất liệu chưa có thông tin thì ghi "Liên hệ để được tư vấn chất liệu" (Q5). Có nút "Đặt lịch đo tại nhà" (điền sẵn loại rèm vào form) và nút Zalo |
| **F3** | Form đặt lịch khảo sát, đo đạc tại nhà | Theo mục 5.1 |
| **F4** | Nút gọi, Zalo, Messenger **nổi** | Đủ 3 nút trên mọi trang, cả điện thoại và máy tính. Không che nút gửi form hay nội dung cuối trang. Có nhãn cho trình đọc màn hình |
| **F5** | Bản đồ cửa hàng | Bản đồ nhúng đúng vị trí cửa hàng, kèm địa chỉ chữ và nút "Chỉ đường" mở link Google Maps ở mục 3. Bản đồ không tải được thì vẫn còn địa chỉ và nút |

### 5.1. Form đặt lịch [Đ]

| Trường | Bắt buộc | Quy tắc |
|---|---|---|
| Họ tên | Có | Không nhận chuỗi chỉ có khoảng trắng |
| SĐT / Zalo | Có | Số di động Việt Nam; chấp nhận khoảng trắng, dấu chấm, `+84` |
| Địa chỉ cần đo | Có | Chữ tự do. Chỉ gợi ý "Hà Nội", không chặn nơi khác (Q6) |
| Nhu cầu | Không | Nhà mới / Thay rèm cũ |
| Loại rèm quan tâm | Không | Chọn nhiều trong 5 loại, hoặc "Chưa rõ, cần tư vấn" |
| Ngày mong muốn | Không | Không chọn được ngày đã qua, tính theo giờ Việt Nam |
| Buổi | Không | Sáng / Chiều. Không ghi giờ cụ thể khi chưa có giờ làm việc (Q4) |
| Ghi chú | Không | Chữ tự do |

- Lỗi hiện ngay dưới trường, dữ liệu đã nhập được giữ nguyên.
- Chưa chốt nơi nhận dữ liệu (Q3). Demo làm như sau: bấm gửi → hiện bản tóm tắt yêu cầu → nút sao chép nội dung, mở Zalo hoặc gọi. **Không** hiện "Đã gửi thành công" hay "Đã đặt lịch", vì cửa hàng chưa nhận được gì.
- Ghi rõ lịch chỉ được chốt khi cửa hàng liên hệ xác nhận.

### 5.2. Ngoài phạm vi

Không tự làm nếu chưa được yêu cầu: giỏ hàng, thanh toán, tài khoản khách, trang quản trị, blog, đa ngôn ngữ, chatbot, đánh giá khách hàng, công cụ tính giá, công cụ thử rèm.

---

## 6. Cấu trúc trang [Đ]

| Route | Trang | Phục vụ |
|---|---|---|
| `/` | Trang chủ | Giới thiệu, dẫn tới F1, F3, F5 |
| `/san-pham` | Tất cả mẫu rèm, lọc theo loại | F1 |
| `/san-pham/[slug]` | Chi tiết mẫu rèm | F2 |
| `/dat-lich` | Đặt lịch khảo sát, đo đạc | F3 |
| `/lien-he` | Liên hệ và bản đồ | F5 |

Nút nổi (F4) nằm ở layout chung.

### 6.1. Định mức trang chủ (người dùng chốt 28/12/2026)

| Khối | Chữ tiêu đề | Chữ nội dung | Padding dọc PC / mobile | Nền |
|---|---|---|---|---|
| 1. Hero (tối đa 1 màn hình; máy tính không quá 46rem) | 6–9 từ, chứa khẩu hiệu "Về nhà thôi" | 16–22 từ + nút "Đặt lịch đo tại nhà" và link "Xem mẫu rèm" trên cùng một hàng | 40 / 28px (tối đa, co lại khi màn hình thấp) | Ảnh (máy tính) / Kem (điện thoại) |
| 2. Năm loại rèm | 4–6 từ | Tên + 6–9 từ mỗi loại | 104 / 64px | Kem |
| 2b. Mẫu nổi bật | 3–5 từ + link "Xem tất cả mẫu" | Đúng 2 hàng thẻ mẫu rèm (thẻ như `/san-pham`, nền ô kem): 4 / 6 / 8 mẫu ở 2 / 3 / 4 cột; ghi "mẫu tham khảo" một lần dưới tiêu đề | 104 / 64px | Trắng |
| 3. Voan thêu và vintage | 5–8 từ | 18–24 từ mỗi mục + link xem mẫu | 104 / 64px | Trắng |
| 4. Rèm tự động và mái che | 5–8 từ | 16–22 từ mỗi mục + link tư vấn | 96 / 60px | Tím than |
| 5. Nhà mới / thay rèm cũ | 5–8 từ, hai tầng: dòng nhỏ chữ thường, dòng lớn viết tay | Ba cột trên nền kem: ảnh dọc lớn bên trái (mặt tiền nhà mới), chữ căn giữa ở giữa (tiêu đề, đường kẻ dọc mảnh, 1 đoạn 28–40 từ nói cả nhà mới lẫn thay rèm cũ, 1 nút), hai ảnh phòng xếp chồng bên phải. Điện thoại: chữ trên, dưới là ảnh dọc cạnh hai ảnh chồng | 104 / 64px | Kem |
| 6. Ảnh công trình | 4–6 từ, căn giữa | 6 ảnh xếp đối xứng quanh một ảnh dọc lớn ở giữa. Máy tính 5 cột: câu giới thiệu + 1 ảnh, 2 ảnh chồng, ảnh giữa, 2 ảnh chồng, link đặt lịch. Chú thích tên phòng; tiêu đề đã nói là công trình nên không lặp nhãn từng ảnh. Không trích dẫn khách, không số liệu | 104 / 64px | Trắng |
| 7. Mời đặt lịch | 6–9 từ | 14–20 từ + số điện thoại cỡ lớn, không ảnh | 96 / 60px | Tím than |
| 8. Cửa hàng, bản đồ | Logo + tên | Địa chỉ, SĐT, bản đồ | 64 / 48px | Kem |

Footer nền tím than, nằm ngay dưới khối 8.

**Khoảng cách chung:** tiêu đề → nội dung 40–48px (PC), 28–32px (mobile); khe giữa các thẻ 24–28px (PC), 16px (mobile), riêng dải ảnh nhỏ ở khối 2 khe 12px (mobile) / 20px (PC); bo góc 8px; đoạn văn rộng tối đa 540–600px.

### 6.2. Style áp cho từng khối (người dùng chốt 28/12/2026)

| Style | Dùng ở | Cách áp |
|---|---|---|
| Phẳng, ít khung | Form, bản đồ, ô mời tư vấn | Class `card`: nền trắng, viền mảnh, bo 8px, **không** bóng, **không** nổi lên khi rê chuột. Ảnh và chữ đặt thẳng trên nền, không bọc thẻ (trừ thẻ mẫu rèm ở `/san-pham`) |
| Conversion-Optimized | Toàn site | Loại rèm → chi tiết → đặt lịch. Mỗi khối trang chủ có một lối đi tiếp. **Không** tạo cảm giác khẩn cấp |
| Editorial Grid | Trang chủ: khối 3, 4, 6 | Mỗi khối một bố cục riêng, không lặp kiểu ảnh trái / chữ phải đảo chiều. Không dùng cho `/san-pham` |
| Hero-Centric | Trang chủ: khối 1 | Máy tính: ảnh rèm tràn cả khung; cột chữ căn giữa đặt trên mảng tường trống bên phải ảnh (chữ chỉ nằm trên vùng nền sáng, trơn của ảnh), gồm tên cửa hàng nhỏ, tiêu đề viết tay kẹp giữa hai đường kẻ mảnh, mô tả, nút "Đặt lịch đo tại nhà" (mở `/dat-lich`) và link "Xem mẫu rèm" thẳng hàng. Điện thoại: ảnh trên, chữ dưới trên nền kem. Không glow, không pulse |
| Băng chuyền loại rèm | Trang chủ: khối 2 | Khối ghim lại khi cuộn. Ảnh lớn của loại đang xem (không có chữ đè); số thứ tự, tên, mô tả và nút xem mẫu nằm dưới tiêu đề khối (điện thoại: giữa tiêu đề và ảnh); dải ảnh nhỏ các loại tiếp theo nằm ngang. Cuộn thì dải trượt sang trái, ảnh nhỏ đầu dải vừa trượt vừa lớn dần tới đúng khung ảnh lớn rồi thành loại đang xem, chữ đổi theo. Mỗi bước ứng với 180svh cuộn, dải ảnh đuổi theo vị trí cuộn có độ trễ mềm. Có nút trước / sau (44px). Giảm chuyển động: không ghim, bấm nút để đổi |
| Trang danh sách mẫu | `/san-pham` | Ảnh phòng rộng bo góc, tiêu đề viết tay cỡ lớn chữ trắng ở đáy ảnh (nền tím than mờ dần từ đáy); thanh trắng đè lên mép dưới ảnh gồm câu dẫn và nút "Đặt lịch đo tại nhà". Máy tính: cột "Loại rèm" bên trái (số mẫu mỗi loại, đứng yên khi cuộn) + lưới thẻ 3 cột; điện thoại: thanh lọc cuộn ngang, lưới 2 cột. Mỗi trang tối đa 9 mẫu; nhiều hơn thì phân trang qua `?trang=` (giữ `?loai=`; đổi loại thì về trang 1): "Trang trước" trái, số trang giữa, "Trang sau" phải; chuyển trang thì cuộn về đầu danh sách. Ô "Chưa thấy mẫu ưng ý?" chỉ ở trang cuối. Không ô tìm kiếm |
| Thẻ mẫu rèm | `/san-pham`, mẫu liên quan ở trang chi tiết | Ô nền trắng bo 8px, không viền, không bóng; ảnh lùi vào trong; dưới ảnh là loại rèm (chữ nhỏ), tên mẫu, ứng dụng ở vị trí dòng giá (chưa có giá, Q5); nút tròn tím than có mũi tên ở góc dưới phải, cả thẻ bấm được |
| Header hòa vào hero | Trang chủ, khi hero còn nằm dưới header | Hero kéo lên nằm dưới header; ở đầu trang header trong suốt hẳn, ảnh hero liền từ mép trên; bắt đầu cuộn thì hiện nền kem trong mờ (làm nhòe phía sau để chữ menu luôn đọc rõ), không viền, ẩn nút "Đặt lịch đo" (hero đã có nút đặt lịch). Cuộn qua hết hero: chuyển dần (0,5 giây) về nền trắng có viền, nút "Đặt lịch đo" hiện lại. Menu luôn nằm giữa chiều ngang màn hình. Giảm chuyển động: đổi ngay |
| Micro-interactions | Bộ lọc, ảnh chi tiết, form, sao chép | 200–300ms, phản hồi khi nhấn, tắt khi người dùng giảm chuyển động |
| Accessible & Ethical | Toàn site | Lỗi dưới trường, giữ dữ liệu, focus rõ, nhãn cho nút nổi |

**Tránh kiểu mẫu sẵn (AI slop):** nút và nhãn bo tròn hết cỡ, thẻ đổ bóng nổi lên khi rê chuột, viền lượn sóng giữa các khối, ảnh nhỏ đè lên ảnh lớn, biểu tượng trong vòng tròn (trừ nút nổi F4, nút trước / sau ở khối 2 và nút mũi tên trên thẻ mẫu rèm do người dùng chọn), mọi khối cùng hiệu ứng trượt / mờ dần, một nhãn lặp lại dưới từng ảnh.

**Không dùng:** 3D Product Preview, Vintage Analog, Skeuomorphism, Sketch Hand-Drawn, Nature Distilled, Minimalist Monochrome.

**Yêu cầu trình bày:** không để một chữ đứng lẻ ở dòng cuối trên mọi cỡ màn hình; màn hình lớn không có khoảng trống thừa.

---

## 7. Thiết kế

### 7.1. Phong cách [P]

Nhẹ nhàng, tinh tế, hợp với tên "Love is You". Mềm mại, sang trọng. Nền trắng hoặc kem. Tiêu đề dùng font viết tay giống logo.

### 7.2. Màu

| Token [Đ] | HEX | Vai trò | Nguồn |
|---|---|---|---|
| `--brand-violet` | `#3B2A5C` | Tím than, **màu chính**: tiêu đề, chữ, mảng đậm, footer | [P] |
| `--brand-wine` | `#8E2A4F` | Đỏ rượu vang: **nút và điểm nhấn** | [P] |
| `--brand-amber` | `#E8A23A` | Vàng cam: chỉ **điểm xuyết** | [P] |
| `--brand-white` | `#FFFFFF` | Nền | [P] |
| `--brand-cream` | `#FBF7F0` | Nền kem (phiếu không ghi mã) | [Đ] |
| `--brand-wine-deep` | `#6F2040` | Nút khi hover / nhấn | [Đ] |
| `--brand-muted` | `#5E5470` | Chữ phụ | [Đ] |
| `--brand-field` | `#8A7F9C` | Viền ô nhập | [Đ] |
| `--brand-on-violet` | `#C9BFD9` | Chữ phụ trên nền tím than | [Đ] |
| `--brand-line` | `#E8E1EA` | Đường kẻ trang trí, không dùng cho viền ô nhập | [Đ] |

**Tương phản đã đo (WCAG AA: chữ thường ≥ 4.5, viền ô nhập và icon ≥ 3):**

| Cặp màu | Trên trắng | Trên kem | Kết luận |
|---|---|---|---|
| Tím than | 12.56 | 11.76 | Dùng cho mọi chữ |
| Đỏ rượu vang | 8.09 | 7.58 | Dùng cho chữ và nút chữ trắng |
| Chữ phụ | 7.05 | 6.60 | Đạt |
| Viền ô nhập | 3.75 | 3.51 | Đạt cho viền, không dùng làm chữ |
| Vàng cam | 2.17 | 2.04 | **Không** dùng làm chữ hoặc icon mang nghĩa trên nền sáng, **không** đặt chữ trắng lên |

**Quy tắc gọn:** nền sáng dùng chữ tím than hoặc đỏ rượu; nền tím than nhấn bằng vàng cam, kem, chữ phụ `#C9BFD9` (7.14); nền vàng cam chỉ dùng chữ tím than (5.78), **không** dùng chữ đỏ rượu (3.72). Kem và trắng gần trùng nhau (1.07) nên phân khối bằng khoảng cách, bóng thẻ và ảnh.

Trên nền tím than, vàng cam đạt 5.78 nên dùng được; đỏ rượu vang chỉ đạt 1.55 nên **không** đặt nút hay chữ đỏ lên nền tím than (dùng nút trắng hoặc kem).

> Màu đo trên file logo là khoảng `#1F1F4C`, `#8C2456`, `#EB8B2C`, lệch so với mã trong phiếu, rõ nhất ở màu tím than. Giao diện dùng **mã trong phiếu** cho tới khi có trả lời Q2. File logo giữ nguyên màu gốc.

### 7.3. Chữ

- Tiêu đề lớn: font viết tay, có đủ dấu tiếng Việt. [P] Đề xuất **Dancing Script** 700. [Đ]
- Nội dung, menu, nút, form, tiêu đề nhỏ: font không chân dễ đọc. Đề xuất **Be Vietnam Pro**. [Đ]
- Cả hai font đều có subset `vietnamese` trong `next/font/google` của Next 16.4.6 (đã kiểm tra). **Không** dùng Parisienne vì thiếu subset này.

---

## 8. Tư liệu

| Tư liệu | Link | Tình trạng ngày 28/12/2026 |
|---|---|---|
| Logo [P] | https://drive.google.com/file/d/1Vix_rVZQV7iOyCjt51A2QSVW50hJJqFZ/view?usp=drive_link | Tải được. JPEG 960×960, **nền trắng**, không trong suốt |
| Ảnh / tư liệu [P] | https://drive.google.com/drive/folders/15bPfF7maSUkhi-VMT62QDXoHP5g5PQ3W?usp=drive_link | Mở được. `photos`: 137 ảnh; `videos`: 107 tệp |

**File gốc trong repo:** `public/photos` (137 ảnh), `public/videos` (107 video, khoảng 570MB), `public/main-logo.jpg`. Web chỉ dùng bản đã xử lý trong `public/images`, `public/video`. Nguồn từng file: [IMAGE_CREDITS.md](IMAGE_CREDITS.md).

**Nhận xét sau khi xem hết ảnh và khung hình của mọi video [T]:**
- Ảnh: chủ yếu rèm vintage, voan, rèm vải hai lớp, một ít rèm sáo. **Không** có ảnh rèm cầu vồng, tự động, mái che.
- Video có đủ ba loại đó, nên ảnh của ba loại này là khung hình trích từ video. Video rèm mái che chỉ rộng 360px, cần xin bản nét hơn (Q7).
- Ảnh 1, 2, 3, 4, 5, 6, 8, 9, 10 in dòng "Được thiết kế và thi công bởi Rèm thiết kế Love is You": được gọi là "Công trình thực tế". Còn lại ghi "Mẫu tham khảo".
- Ảnh 71, 72, 73 có watermark Xiaohongshu kèm mã tài khoản của người khác: **không dùng**, kể cả khi đã cắt watermark, cho tới khi khách xác nhận quyền. Mẫu vải đó thay bằng ảnh chụp quyển mẫu số 89, 91.
- Nhiều video in giá, khuyến mãi, bảo hành cũ (ví dụ "350k/m2", "Bảo hành 2 năm"): không đưa lên web khi khách chưa xác nhận (Q5, Q6).

---

## 9. Câu hỏi cho sale

| Mã | Câu hỏi | Làm tạm cho demo |
|---|---|---|
| **Q1** | Hạn giao demo, mức ưu tiên, khách đã đồng ý xem demo chưa? | Làm F1–F5 trước, chỉnh chi tiết sau |
| **Q2** | Màu theo mã trong phiếu hay theo màu đo từ logo? Có file logo gốc (SVG) không? | Theo mã trong phiếu; logo tách nền từ file JPEG, giữ màu gốc, đặt trên nền trắng hoặc kem |
| **Q3** | Yêu cầu đặt lịch gửi về đâu: Zalo, email, Google Sheet hay hệ thống khác? | Soạn sẵn nội dung để khách gửi qua Zalo |
| **Q4** | Giờ mở cửa và khung giờ đi đo? | Không hiện giờ; form chỉ chọn Sáng / Chiều |
| **Q5** | Bảng giá, tên mẫu, chất liệu thật từng loại? | Không hiện giá; ghi "Liên hệ báo giá" |
| **Q6** | Khảo sát tại nhà có miễn phí không, phục vụ khu vực nào, bảo hành ra sao? | Không ghi "miễn phí", khu vực hay bảo hành |
| **Q7** | Có ảnh rèm cầu vồng, tự động, mái che nét hơn không? | Dùng khung hình trích từ video của khách |
| **Q8** | Ảnh nào là công trình thật của shop, được dùng ảnh nào? | Chỉ gọi là "công trình" với ảnh có dòng chữ thi công của shop; còn lại gọi là "mẫu tham khảo" |
| **Q9** | Mục tiêu "bán hàng" có cần giỏ hàng và đặt mua trực tuyến không? | Không làm giỏ hàng, vì phiếu không liệt kê |
| **Q10** | Ảnh phòng ăn rèm voan kem dùng ở hero (người dùng gửi 29/12/2026) có phải ảnh của khách, được phép dùng không? | Dùng làm ảnh hero, không gọi là "công trình"; nếu là ảnh ngoài kho thì thêm nhãn "Ảnh minh họa" và ghi nguồn |
| **Q11** | Những mẫu nào là "mẫu nổi bật" cho trang chủ? | Lấy mẫu của hai loại nổi bật theo phiếu (voan thêu, vintage), xếp xen kẽ; đủ 2 hàng |

---

## 10. Nghiệm thu

- [ ] F1–F5 đạt tiêu chí ở mục 5
- [ ] Đủ 5 loại rèm và dịch vụ tư vấn cho nhà mới / thay rèm cũ
- [ ] Màu, font, phong cách đúng mục 7
- [ ] Logo thật của khách, không còn logo tạm và nội dung mẫu
- [ ] SĐT, Zalo, Messenger, Facebook, bản đồ đều bấm thử đúng nơi
- [ ] Không có giá, cam kết, đánh giá hoặc số liệu ngoài tài liệu này
- [ ] Toàn bộ chữ là tiếng Việt có dấu, font hiển thị đủ dấu
- [ ] Dùng tốt trên điện thoại và máy tính
- [ ] Link demo mở được, sau đó mới điền phiếu

---

## 11. Nhật ký thay đổi

| Ngày | Người yêu cầu | Thay đổi |
|---|---|---|
| 28/12/2026 | Dev | Tạo tài liệu từ Phiếu DEV 123; bổ sung nhận xét về logo và kho ảnh |
| 28/12/2026 | Người dùng | Chốt định mức trang chủ (6.1), khoảng cách, font Dancing Script + Be Vietnam Pro. Logo tách nền trong suốt. Ảnh công trình số 3 (có dấu của shop) làm ảnh chính của hero, cắt phần chữ in |
| 28/12/2026 | Dev | Xem hết kho tư liệu, cập nhật mục 8; không dùng ảnh 71–73; loại rèm lọc bằng `/san-pham?loai=<slug>` |
| 28/12/2026 | Người dùng | Áp bộ style ở mục 6.2 cho mọi trang; thêm token chữ phụ trên nền tối và quy tắc chữ trên nền vàng cam (7.2); hiện "73K người theo dõi trên Facebook" ở khối cửa hàng và trang liên hệ. Hero ưu tiên ảnh sạch: ảnh số 3 cắt cả logo in sẵn |
| 28/12/2026 | Người dùng | Bỏ các chi tiết giống website AI làm sẵn trên toàn site. Dev đổi 6.1 và 6.2 theo hướng phẳng, ít khung: thay Soft UI và Bento, tiêu đề hero dùng khẩu hiệu, chỉ còn hai chuyển động (rèm mở ở hero, rèm buông ở khối 2). Nhãn "Mẫu tham khảo" ghi một lần đầu danh sách và ở trang chi tiết |
| 28/12/2026 | Người dùng | Làm lại bố cục hero theo ảnh mẫu người dùng gửi: cột chữ căn giữa bên trái, ảnh rèm tràn mép bên phải. Bỏ mép ảnh lượn theo dải lụa; giữ ảnh công trình số 3 và chuyển động rèm mở |
| 28/12/2026 | Người dùng | Làm lại bố cục khối 5 (nhà mới / thay rèm cũ) theo ảnh mẫu người dùng gửi: tiêu đề hai tầng, mục chữ có biểu tượng, nền ảnh in mờ, ảnh rèm dọc bên phải |
| 28/12/2026 | Người dùng | Làm lại bố cục hero theo ảnh mẫu thứ hai: ảnh lớn bên phải, thanh chọn loại rèm nổi đè đáy ảnh thay cho nút đặt lịch đơn, con dấu chữ vòng tròn. Bỏ logo, dải tím than và đường kẻ của bản hero trước |
| 28/12/2026 | Người dùng | Làm lại bố cục khối 6 (công trình) theo ảnh mẫu người dùng gửi: tiêu đề căn giữa, ảnh xếp đối xứng quanh ảnh dọc ở giữa. Bỏ phần trích dẫn, số liệu và hình dán của mẫu vì chưa có dữ liệu thật |
| 29/12/2026 | Người dùng | Làm lại bố cục hero theo ảnh mẫu thứ ba: ảnh phòng ăn rèm voan kem tràn cả khung, cột chữ căn giữa trên mảng tường trống bên phải, tiêu đề kẹp giữa hai đường kẻ mảnh. Thay ảnh công trình số 3 bằng ảnh người dùng gửi (Q10); bỏ con dấu chữ vòng tròn. Chữ được đặt trên vùng tường trơn của ảnh |
| 29/12/2026 | Người dùng | Làm lại khối 2 (năm loại rèm) thành băng chuyền theo ảnh mẫu người dùng gửi: ảnh lớn có chữ đè, dải ảnh nhỏ trượt sang trái và phóng to dần khi cuộn trong khối. Thay chuyển động "rèm buông" ở khối 2 bằng chuyển động này; khối được ghim nên không còn padding dọc 104 / 64px |
| 29/12/2026 | Người dùng | Làm lại thẻ mẫu rèm ở `/san-pham` theo ảnh mẫu người dùng gửi: ô nền trắng, ảnh lùi vào trong, loại rèm + tên + ứng dụng, nút tròn mũi tên góc dưới phải. Không hiện giá (Q5) |
| 29/12/2026 | Người dùng | Khối 2: dải ảnh trượt chậm hơn (mỗi bước 120svh cuộn thay vì 80svh); chữ của loại đang xem chuyển ra dưới tiêu đề khối, không đè lên ảnh |
| 29/12/2026 | Người dùng | Header trang chủ hòa vào hero: nền kem trong mờ, menu dồn sang cạnh logo khi còn ở hero; qua hết hero thì chuyển về header trắng, menu ở giữa, có chuyển động |
| 29/12/2026 | Người dùng | Header ở đầu trang chủ trong suốt hẳn để mép trên trùng mép trên của hero; nền kem trong mờ chỉ hiện khi bắt đầu cuộn |
| 29/12/2026 | Người dùng | Khối 2: giảm tiếp tốc độ trượt (mỗi bước 180svh cuộn) và thêm độ trễ mềm để lăn chuột nhanh vẫn trượt chậm |
| 29/12/2026 | Người dùng | Làm lại bố cục khối 5 theo ảnh mẫu người dùng gửi: ảnh dọc trái, chữ căn giữa có đường kẻ dọc, hai ảnh chồng bên phải. Bỏ biểu tượng và nền ảnh in mờ |
| 29/12/2026 | Người dùng | Khối 5: gộp hai mục "Nhà mới" / "Thay rèm cũ" thành một đoạn giới thiệu 3–4 dòng |
| 29/12/2026 | Người dùng | Làm lại bố cục trang `/san-pham` theo ảnh mẫu người dùng gửi: banner ảnh có tiêu đề lớn, thanh trắng đè mép dưới, cột loại rèm bên trái, lưới 3 cột; giữ nguyên thẻ mẫu. Bỏ ô tìm kiếm và phân trang của mẫu vì phiếu không có và chỉ có 20 mẫu |
| 29/12/2026 | Người dùng | Trang `/dat-lich` (máy tính): cột ảnh và liên hệ bên phải bám dưới header khi cuộn trong phạm vi form |
| 29/12/2026 | Người dùng | Trang `/san-pham`: mỗi trang tối đa 9 mẫu, thêm phân trang `?trang=` |
| 29/12/2026 | Người dùng | Thêm khối "Mẫu rèm nổi bật" dưới khối năm loại rèm, hiển thị 2 hàng thẻ mẫu (Q11) |
| 29/12/2026 | Người dùng | Hero: bỏ thanh chọn loại rèm; nút "Đặt lịch đo tại nhà" đứng cạnh link "Xem mẫu rèm" trên cùng một hàng |
| 29/12/2026 | Người dùng | Hero trên máy tính cao tối đa 46rem thay vì luôn bằng chiều cao màn hình, để màn hình lớn co theo bề ngang như các khối khác |
| 29/12/2026 | Người dùng | Header: ẩn nút "Đặt lịch đo" khi còn ở hero; menu luôn nằm giữa chiều ngang màn hình (bỏ kiểu dồn sang cạnh logo) |
| 29/12/2026 | Người dùng | Menu điện thoại: mở ra phủ từ dưới header tới hết màn hình, khóa cuộn trang khi đang mở; header nền trắng khi menu mở |
