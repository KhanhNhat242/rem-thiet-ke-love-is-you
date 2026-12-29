<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


# Quy tắc dự án: Website Rèm thiết kế Love is You (Phiếu DEV 123)

Áp dụng cho **mọi** thay đổi trong repo, dù người hay AI làm. Không sửa nội dung giữa các cặp marker `BEGIN:` / `END:`, `next dev` tự quản lý chúng.

## 1. Nguồn sự thật

- **Đọc [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) trước khi làm bất kỳ việc gì.** Mã `F…` là chức năng, `Q…` là câu hỏi chưa chốt.
- Thứ tự ưu tiên khi mâu thuẫn: chỉ đạo mới nhất của người dùng → mục **[P]** (phiếu) → **[T]** (tư liệu khách) → **[Đ]** (dev đề xuất) → suy đoán.
- Chỉ đạo mới trái với mục [P]: nêu rõ điểm trái và chốt với người dùng trước khi làm.
- Yêu cầu thêm hoặc đổi: sửa REQUIREMENTS.md (kèm mục 11 – Nhật ký thay đổi) trước, rồi mới code.
- Chỉ làm đúng phạm vi được giao. Không tự thêm thứ thuộc mục 5.2 (Ngoài phạm vi); thấy cần thì đề xuất.
- Phần làm tạm vì câu hỏi chưa chốt phải có comment `// TẠM Qx: ...`. Gặp điểm chưa rõ mới thì thêm `Qx` tiếp theo vào mục 9.

## 2. Nội dung

- Toàn bộ giao diện bằng tiếng Việt có dấu, gọi khách là "bạn". Giọng nhẹ nhàng, ấm áp, không hô hào, không tạo cảm giác khẩn cấp.
- **Không bịa:** giá, khuyến mãi, chất liệu, thông số, bảo hành, giờ mở cửa, khu vực phục vụ, số năm kinh nghiệm, số công trình, đánh giá khách. Chưa có thì dùng cách ghi tạm ở REQUIREMENTS mục 9.
- Không ghi "miễn phí khảo sát" khi chưa có trả lời Q6.
- Không đưa thông tin nội bộ lên web: tên sale, mã DN, lịch đăng bài, việc chạy quảng cáo.
- Dùng thống nhất: "Rèm thiết kế Love is You", "Đặt lịch đo tại nhà", "Rèm cầu vồng", "Rèm tự động", "Rèm mái che", "Rèm voan thêu", "Rèm vintage".

## 3. Dữ liệu một nơi duy nhất

| Dữ liệu | File |
|---|---|
| Tên, SĐT, địa chỉ, link Zalo / Messenger / Facebook / Maps | `data/site.ts` |
| 5 loại rèm: tên, slug, mô tả | `data/categories.ts` |
| Mẫu rèm: ảnh, chất liệu, ứng dụng | `data/products.ts` |

- Component không viết cứng các dữ liệu này. Menu, bộ lọc, form, footer cùng đọc một nguồn.
- Mỗi mẫu rèm bắt buộc có: tên, slug, loại, ít nhất 1 ảnh có `alt`, chất liệu (hoặc trạng thái chưa có), ứng dụng.

## 4. Giao diện

- **Màu:** chỉ dùng token ở REQUIREMENTS 7.2, khai báo một lần trong `app/globals.css`. Không viết mã HEX trong component. antd không đọc được biến CSS nên có bản sao duy nhất ở `lib/antd-theme.ts`; đổi màu thì sửa cả hai. Tím than là màu chính, đỏ rượu vang cho nút và điểm nhấn, vàng cam chỉ điểm xuyết.
- **Tương phản:** không dùng vàng cam làm chữ trên nền sáng, không đặt chữ trắng lên vàng cam, không đặt đỏ rượu vang lên tím than hoặc vàng cam. Chữ trên nền vàng cam luôn là tím than. Thêm cặp màu mới thì đo, chữ thường phải ≥ 4.5.
- **Style từng khối** theo REQUIREMENTS 6.2. Khung dùng class `card` (viền mảnh, không bóng), chỉ cho form, bản đồ, ô mời tư vấn; ảnh và chữ khác đặt thẳng trên nền. Tránh các kiểu liệt kê ở mục "AI slop" trong 6.2. Tên loại rèm và tên mẫu trên thẻ dùng Be Vietnam Pro.
- **Nền** trắng hoặc kem. Không làm dark mode.
- **Font viết tay** chỉ cho tiêu đề lớn (từ 28px), không viết hoa toàn bộ, không dùng cho nút, menu, form, giá trị số, đoạn văn. Mọi font lấy qua `next/font`, phải có subset `vietnamese`.
- **Logo:** dùng file khách gửi, không đổi màu, không bóp méo, không vẽ lại. Dùng `public/images/logo-love-is-you.webp` (nền trong suốt), chỉ đặt trên nền trắng hoặc kem.
- **Phong cách** mềm mại, sang trọng: nhiều khoảng trắng, ảnh rèm là trọng tâm, bo góc nhẹ. Tránh gradient sặc sỡ, bóng đổ nặng, trái tim rải khắp trang.
- **Chuyển động** chậm và nhẹ, chỉ có rèm mở ở hero, header đổi kiểu khi cuộn qua hero (`components/layout/header.tsx`) và băng chuyền loại rèm khi cuộn ở khối 2 (`components/home/category-carousel.tsx`). Không thêm hiệu ứng hiện dần cho các khối khác. Luôn tôn trọng `prefers-reduced-motion`.
- **Không để một chữ đứng lẻ ở dòng cuối.** Mọi câu chữ hiển thị đi qua hàm `vn()` trong `lib/text.ts`.
- **Khoảng cách** theo REQUIREMENTS 6.1, dùng class `wrap`, `sec`, `sec-violet`, `sec-store` trong `globals.css`. Cỡ chữ và khung tự lớn theo màn hình từ 1600px: dùng `rem`, không đặt `max-width` bằng px.
- **Responsive** từ 360px, làm điện thoại trước. Vùng chạm tối thiểu 44px. Nút nổi không che nội dung.
- **Tiếp cận:** mọi ô nhập có label, dùng được bằng bàn phím, focus nhìn thấy rõ, đúng một `h1` mỗi trang.

## 5. Ảnh và video

- Ưu tiên ảnh trong Drive của khách (REQUIREMENTS mục 8). Tải về, nén, lưu ở `public/images/`; không nhúng link Drive hoặc Facebook.
- Tên file mô tả nội dung, không dấu: `rem-vintage-phong-an-01.webp`.
- Ảnh phải **đúng loại rèm** đang giới thiệu. Không lấy rèm vải thay cho rèm cầu vồng hay rèm mái che.
- Ảnh in sẵn logo, số điện thoại, chữ: không dùng cho thẻ sản phẩm. Riêng hero dùng ảnh công trình số 3 đã cắt phần chữ (người dùng chốt).
- Không dùng ảnh có watermark của bên thứ ba, kể cả khi đã cắt watermark.
- Ảnh ngoài kho của khách chỉ dùng khi kho không có, phải có giấy phép rõ ràng, ghi nguồn vào `docs/IMAGE_CREDITS.md` và ghi "Ảnh minh họa" trên web.
- Chỉ gọi ảnh là "công trình" theo điều kiện ở Q8.
- Dùng `next/image` với `alt` tiếng Việt và `sizes` đúng; chỉ ảnh chính đầu trang được ưu tiên tải. Chỉ đưa vào repo video thật sự dùng, đã nén.

## 6. Form đặt lịch

- Trường và quy tắc theo REQUIREMENTS 5.1. Không tự thêm trường bắt buộc.
- Không báo thành công khi dữ liệu chưa thật sự tới cửa hàng.
- Không ghi thông tin khách vào log, URL, analytics hay `localStorage`.
- Khi có nơi nhận dữ liệu (Q3): kiểm tra lại đầu vào ở server, có chống spam, khóa bí mật chỉ nằm trong `.env*` và không dùng tiền tố `NEXT_PUBLIC_`.

## 7. Kỹ thuật

Stack: Next.js 16.4.6 (App Router, Turbopack), React 19.3, antd 6, Tailwind CSS 4, TypeScript strict, npm. **Hỏi trước khi thêm dependency.**

- Đọc guide tương ứng trong `node_modules/next/dist/docs/01-app/` trước khi dùng API của Next. Không viết theo trí nhớ.
- `cacheComponents` và `partialPrefetching` đang bật: không tắt để né lỗi. Phần đọc `searchParams` hoặc dữ liệu theo request phải tách nhỏ và bọc `<Suspense>` với fallback có hình dạng tương ứng.
- Mặc định là Server Component. `"use client"` đặt ở component nhỏ nhất cần tương tác, không đặt ở `page.tsx`.
- `params` và `searchParams` là bất đồng bộ, phải `await`.
- Dùng `next/link`, `next/image`, `next/font`. Mỗi trang có `metadata` tiếng Việt riêng.
- antd cho thành phần tương tác (form, chọn ngày, modal); Tailwind cho bố cục. Đổi giao diện antd qua theme token, dùng locale `vi_VN`, hạn chế đè class `.ant-*`.
- Không dùng `any`, không tắt lỗi TypeScript / ESLint cho qua.
- Cấu trúc: `app/` chứa route, page chỉ ghép khối; `components/<tính-năng>/`; `components/ui/` cho phần dùng chung; `lib/` cho hàm; `data/` cho nội dung. Tìm component có sẵn trước khi tạo mới.
- Tên file `kebab-case.tsx`, component `PascalCase`, tên trong code bằng tiếng Anh, URL tiếng Việt không dấu.

## 8. Điều kiện hoàn thành

Chỉ báo "xong" khi đã:

1. Đối chiếu từng tiêu chí của mã `F…` liên quan.
2. Chạy và sửa hết lỗi: `npx next typegen`, rồi `npx tsc --noEmit`, `npm run lint`, `npm run build`.
3. Mở thử ở 375px và 1280px, bấm hết luồng vừa làm, console không có lỗi, chữ có dấu hiển thị đúng font.
4. Cập nhật REQUIREMENTS.md nếu yêu cầu có thay đổi.
5. Báo cáo: phần đã xong, phần làm tạm theo `Q…`, bước kiểm tra nào chưa chạy được.

Việc chỉ sửa tài liệu thì bỏ qua bước 2 và 3.
