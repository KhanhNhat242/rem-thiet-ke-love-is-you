export const site = {
  name: "Rèm thiết kế Love is You",
  slogan: "Về nhà thôi",
  phone: "0937887866",
  phoneDisplay: "093 788 7866",
  address: "Số 5 Phùng Khắc Khoan, Hai Bà Trưng, Hà Nội",
  // Theo phiếu DEV 123. Kiểm tra lại số trước khi go-live.
  followers: "73K người theo dõi trên Facebook",
  links: {
    call: "tel:0937887866",
    zalo: "https://zalo.me/0937887866",
    messenger: "https://m.me/remloveisyou",
    facebook: "https://www.facebook.com/remloveisyou",
    maps: "https://www.google.com/maps?cid=6755907975647910606",
    mapsEmbed:
      "https://www.google.com/maps?cid=6755907975647910606&hl=vi&z=17&output=embed",
  },
} as const;

export const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/dat-lich", label: "Đặt lịch" },
  { href: "/lien-he", label: "Liên hệ" },
] as const;
