import type { CategorySlug } from "./categories";

export type ProductMedia = {
  src: string;
  alt: string;
  /** Có video thì `src` là ảnh chờ. */
  video?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  media: [ProductMedia, ...ProductMedia[]];
  /** null: khách chưa cung cấp. TẠM Q5. */
  material: string | null;
  uses: string[];
};

// Ảnh sản phẩm chưa có dấu thi công của shop nên đều là "Mẫu tham khảo". TẠM Q8.
export const products: Product[] = [
  {
    slug: "rem-cau-vong-nau",
    name: "Rèm cầu vồng nâu kẻ ngang",
    category: "rem-cau-vong",
    media: [
      { src: "/images/rem-cau-vong-nau-01.webp", alt: "Rèm cầu vồng nâu kéo lưng chừng, phía dưới nhìn ra khóm trúc" },
      { src: "/images/rem-cau-vong-nau-02.webp", alt: "Cận cảnh các lớp vải nâu xen lớp xuyên sáng" },
    ],
    material: null,
    uses: ["Phòng khách", "Phòng làm việc"],
  },
  {
    slug: "rem-cau-vong-cua-vom",
    name: "Rèm cầu vồng cho cửa vòm",
    category: "rem-cau-vong",
    media: [
      { src: "/images/rem-cau-vong-cua-vom-01.webp", alt: "Rèm cầu vồng sẫm màu trên ba ô cửa vòm trong phòng làm việc" },
    ],
    material: null,
    uses: ["Phòng làm việc", "Cửa sổ vòm"],
  },
  {
    slug: "rem-cau-vong-cua-kinh",
    name: "Rèm cầu vồng cho vách kính",
    category: "rem-cau-vong",
    media: [
      { src: "/images/rem-cau-vong-cua-kinh-02.webp", alt: "Rèm cầu vồng màu đất phủ kín vách kính nhà cao tầng" },
      { src: "/images/rem-cau-vong-cua-kinh-01.webp", alt: "Rèm cầu vồng kéo lên, nhìn ra thành phố" },
    ],
    material: null,
    uses: ["Căn hộ cao tầng", "Phòng khách"],
  },
  {
    slug: "rem-cau-vong-goc-phong",
    name: "Rèm cầu vồng cho góc phòng",
    category: "rem-cau-vong",
    media: [
      { src: "/images/rem-cau-vong-goc-phong-02.webp", alt: "Rèm cầu vồng nâu đậm kéo lửng trên ba ô cửa gỗ" },
      { src: "/images/rem-cau-vong-goc-phong-01.webp", alt: "Rèm cầu vồng nâu đậm hạ xuống hết ba ô cửa" },
    ],
    material: null,
    uses: ["Phòng ngủ", "Phòng làm việc"],
  },
  {
    slug: "rem-tu-dong-thong-tang",
    name: "Rèm tự động cho cửa thông tầng",
    category: "rem-tu-dong",
    media: [
      {
        src: "/images/rem-tu-dong-thong-tang-02.webp",
        alt: "Video rèm tự động khép và mở cửa kính thông tầng",
        video: "/video/rem-tu-dong-thong-tang.mp4",
      },
      { src: "/images/rem-tu-dong-thong-tang-01.webp", alt: "Rèm tự động màu be khép kín cửa kính thông tầng" },
      { src: "/images/rem-tu-dong-thong-tang-02.webp", alt: "Hai lớp rèm tự động đang mở trong phòng khách cao" },
    ],
    material: null,
    uses: ["Cửa thông tầng", "Phòng khách"],
  },
  {
    slug: "rem-tu-dong-phong-khach",
    name: "Rèm tự động cho phòng khách",
    category: "rem-tu-dong",
    media: [
      { src: "/images/rem-tu-dong-phong-khach-01.webp", alt: "Rèm tự động hai lớp màu vàng ấm đang khép lại" },
      { src: "/images/rem-tu-dong-phong-khach-02.webp", alt: "Bấm điều khiển để khép rèm trong phòng khách" },
    ],
    material: null,
    uses: ["Phòng khách", "Phòng tiếp khách"],
  },
  {
    slug: "rem-tu-dong-vach-kinh",
    name: "Rèm tự động cho vách kính lớn",
    category: "rem-tu-dong",
    media: [
      { src: "/images/rem-tu-dong-vach-kinh-01.webp", alt: "Rèm nâu hai lớp đang mở trước vách kính lớn" },
      { src: "/images/rem-tu-dong-vach-kinh-02.webp", alt: "Rèm nâu khép kín vách kính cao" },
    ],
    material: null,
    uses: ["Vách kính lớn", "Phòng khách"],
  },
  {
    slug: "rem-mai-che-gieng-troi",
    name: "Rèm mái che cho giếng trời",
    category: "rem-mai-che",
    media: [
      { src: "/images/rem-mai-che-gieng-troi-01.webp", alt: "Rèm mái che xám xếp lớp phủ kín giếng trời" },
      { src: "/images/rem-mai-che-gieng-troi-02.webp", alt: "Rèm mái che kéo nửa chừng, thấy trời xanh" },
    ],
    material: null,
    uses: ["Giếng trời", "Sân trong"],
  },
  {
    slug: "rem-mai-che-san-thuong",
    name: "Rèm mái che cho sân thượng",
    category: "rem-mai-che",
    media: [
      { src: "/images/rem-mai-che-san-thuong-01.webp", alt: "Rèm mái che sẫm màu trên sân thượng có giàn hoa" },
      { src: "/images/rem-mai-che-san-thuong-02.webp", alt: "Rèm mái che đang kéo dưới mái kính sân thượng" },
    ],
    material: null,
    uses: ["Sân thượng", "Ban công mái kính"],
  },
  {
    slug: "rem-mai-che-vai-kem",
    name: "Rèm mái che vải màu kem",
    category: "rem-mai-che",
    media: [
      { src: "/images/rem-mai-che-vai-kem-01.webp", alt: "Hai tấm rèm mái che màu kem dưới mái kính" },
      { src: "/images/rem-mai-che-vai-kem-02.webp", alt: "Rèm mái che màu kem nhìn từ bên dưới" },
    ],
    material: null,
    uses: ["Mái kính", "Giếng trời"],
  },
  {
    slug: "rem-voan-theu-chim-en",
    name: "Rèm voan thêu chim én",
    category: "rem-voan-theu",
    media: [
      { src: "/images/rem-voan-theu-chim-en-02.webp", alt: "Rèm voan thêu chim én bay trong nắng" },
      { src: "/images/rem-voan-theu-chim-en-01.webp", alt: "Rèm voan trắng thêu cành lá và chim én" },
    ],
    material: null,
    uses: ["Phòng khách", "Phòng ngủ"],
  },
  {
    slug: "rem-voan-theu-hoa",
    name: "Rèm voan thêu cành hoa",
    category: "rem-voan-theu",
    media: [
      { src: "/images/rem-voan-theu-hoa-02.webp", alt: "Rèm thêu cành hoa hồng nhạt trong phòng khách" },
    ],
    material: null,
    uses: ["Phòng khách", "Phòng ngủ"],
  },
  {
    slug: "rem-voan-theu-canh-la",
    name: "Rèm voan thêu cành lá",
    category: "rem-voan-theu",
    media: [
      { src: "/images/rem-voan-theu-canh-la-01.webp", alt: "Rèm thêu cành lá màu nâu nhạt bên cửa sổ" },
      { src: "/images/rem-voan-theu-canh-la-04.webp", alt: "Cận cảnh cành lá thêu trên nền vải mỏng" },
      { src: "/images/rem-voan-theu-canh-la-03.webp", alt: "Chân rèm thêu cành lá trên sàn gỗ" },
    ],
    material: null,
    uses: ["Phòng ngủ", "Phòng trà"],
  },
  {
    slug: "rem-vintage-chim-hoa",
    name: "Rèm vintage chim và hoa",
    category: "rem-vintage",
    media: [
      { src: "/images/rem-vintage-chim-hoa-01.webp", alt: "Rèm họa tiết chim và hoa vàng trong phòng khách" },
      { src: "/images/rem-vintage-chim-hoa-02.webp", alt: "Rèm chim và hoa vàng đón nắng cạnh cửa sổ" },
      { src: "/images/rem-vintage-chim-hoa-03.webp", alt: "Cận cảnh họa tiết chim và hoa trên vải" },
    ],
    material: null,
    uses: ["Phòng khách", "Phòng ngủ"],
  },
  {
    slug: "rem-vintage-hoa-nhi-xanh",
    name: "Rèm vintage hoa nhí xanh",
    category: "rem-vintage",
    media: [
      { src: "/images/rem-vintage-hoa-nhi-xanh-01.webp", alt: "Rèm hoa nhí xanh trong căn bếp gỗ" },
      { src: "/images/rem-vintage-hoa-nhi-xanh-02.webp", alt: "Rèm hoa nhí xanh bên bàn ăn" },
      { src: "/images/rem-vintage-hoa-nhi-xanh-03.webp", alt: "Chân rèm hoa nhí xanh trên sàn gỗ" },
    ],
    material: null,
    uses: ["Phòng bếp", "Phòng ăn"],
  },
  {
    slug: "rem-vintage-xanh-ngoc",
    name: "Rèm vintage hoa nền xanh ngọc",
    category: "rem-vintage",
    media: [
      { src: "/images/rem-vintage-xanh-ngoc-01.webp", alt: "Rèm hoa nền xanh ngọc bên ghế bành" },
      { src: "/images/rem-vintage-xanh-ngoc-02.webp", alt: "Rèm hoa nền xanh ngọc cạnh ghế mây" },
      { src: "/images/rem-vintage-xanh-ngoc-03.webp", alt: "Rèm hoa nền xanh ngọc bên bệ cửa sổ" },
    ],
    material: null,
    uses: ["Phòng khách", "Góc đọc sách"],
  },
  {
    slug: "rem-vintage-hoa-nau",
    name: "Rèm vintage hoa màu nâu ấm",
    category: "rem-vintage",
    media: [
      { src: "/images/rem-vintage-hoa-nau-01.webp", alt: "Rèm hoa nâu ấm buộc gọn trong phòng ngủ" },
      { src: "/images/rem-vintage-hoa-nau-02.webp", alt: "Rèm hoa nâu ấm trong phòng khách cổ điển" },
    ],
    material: null,
    uses: ["Phòng ngủ", "Phòng khách"],
  },
  {
    slug: "rem-vintage-la-xam",
    name: "Rèm vintage cành hoa xám xanh",
    category: "rem-vintage",
    media: [
      { src: "/images/rem-vintage-la-xam-01.webp", alt: "Rèm cành hoa xám xanh sau ghế sofa" },
      { src: "/images/rem-vintage-la-xam-02.webp", alt: "Rèm cành hoa xám xanh trong phòng ăn" },
    ],
    material: null,
    uses: ["Phòng khách", "Phòng ăn"],
  },
  {
    slug: "rem-vintage-xanh-la",
    name: "Rèm vintage hoa nhí xanh rêu",
    category: "rem-vintage",
    media: [
      { src: "/images/rem-vintage-xanh-la-01.webp", alt: "Rèm hoa nhí xanh rêu trong phòng ngủ" },
      { src: "/images/rem-vintage-xanh-la-02.webp", alt: "Rèm hoa nhí xanh rêu bên ghế mây" },
      { src: "/images/rem-vintage-xanh-la-03.webp", alt: "Rèm hoa nhí xanh rêu trong phòng ăn" },
    ],
    material: null,
    uses: ["Phòng ngủ", "Phòng ăn"],
  },
  {
    slug: "rem-vintage-ke-soc",
    name: "Rèm vintage kẻ sọc phối hoa",
    category: "rem-vintage",
    media: [
      { src: "/images/rem-vintage-ke-soc-01.webp", alt: "Mẫu vải kẻ sọc nâu phối vải hoa nhí" },
      { src: "/images/rem-vintage-ke-soc-02.webp", alt: "Mẫu vải hoa nhí trên nền sáng" },
    ],
    material: null,
    uses: ["Phòng ngủ", "Phòng trẻ em"],
  },
];
