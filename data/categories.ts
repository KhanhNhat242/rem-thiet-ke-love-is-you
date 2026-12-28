/** `featured`: 2 mục nổi bật trên Page theo phiếu. */
export const categories = [
  {
    slug: "rem-cau-vong",
    featured: false,
    name: "Rèm cầu vồng",
    summary: "Phong cách Hàn Quốc, lấy sáng theo ý bạn",
    image: "/images/rem-cau-vong-nau-01.webp",
    alt: "Rèm cầu vồng nâu kéo lưng chừng cửa sổ phòng khách sáng",
  },
  {
    slug: "rem-tu-dong",
    featured: false,
    name: "Rèm tự động",
    summary: "Đóng mở nhẹ nhàng chỉ bằng nút bấm",
    image: "/images/rem-tu-dong-thong-tang-02.webp",
    alt: "Rèm tự động hai lớp cho cửa kính thông tầng",
  },
  {
    slug: "rem-mai-che",
    featured: false,
    name: "Rèm mái che",
    summary: "Che nắng cho giếng trời và sân thượng",
    image: "/images/rem-mai-che-gieng-troi-01.webp",
    alt: "Rèm mái che màu xám xếp lớp dưới giếng trời",
  },
  {
    slug: "rem-voan-theu",
    featured: true,
    name: "Rèm voan thêu",
    summary: "Hoa lá thêu mềm trên nền voan mỏng",
    image: "/images/rem-voan-theu-chim-en-02.webp",
    alt: "Rèm voan thêu chim én bay trong nắng",
  },
  {
    slug: "rem-vintage",
    featured: true,
    name: "Rèm vintage",
    summary: "Vải họa tiết hoa nhí, nét đẹp hoài cổ",
    image: "/images/rem-vintage-hoa-nhi-xanh-01.webp",
    alt: "Rèm vintage hoa nhí xanh trong căn bếp gỗ",
  },
] as const;

export type Category = (typeof categories)[number];
export type CategorySlug = Category["slug"];
