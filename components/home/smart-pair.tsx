import Image from "next/image";
import Link from "next/link";
import { ClipVideo } from "@/components/ui/clip-video";
import type { CategorySlug } from "@/data/categories";
import { bookingHref } from "@/lib/catalog";
import { vn } from "@/lib/text";

type RowProps = {
  slug: CategorySlug;
  title: string;
  text: string;
  images: { src: string; alt: string; focus?: string }[];
};

const rows: RowProps[] = [
  {
    slug: "rem-tu-dong",
    title: "Rèm tự động",
    text: "Bấm nút trên điều khiển, hai lớp rèm tự khép và mở. Hợp với cửa thông tầng và cửa kính lớn.",
    images: [{ src: "/images/rem-tu-dong-phong-khach-02.webp", alt: "Bấm điều khiển để khép rèm trong phòng khách", focus: "object-[50%_88%]" }],
  },
  {
    // Tư liệu rèm mái che chỉ rộng 360px (Q7) nên đặt hai khung hẹp cạnh nhau để ảnh còn nét.
    slug: "rem-mai-che",
    title: "Rèm mái che",
    text: "Lớp vải chạy theo khung mái, che bớt nắng gắt cho giếng trời và sân thượng, kéo gọn khi cần sáng.",
    images: [
      { src: "/images/rem-mai-che-san-thuong-01.webp", alt: "Rèm mái che sẫm màu trên sân thượng có giàn hoa" },
      { src: "/images/rem-mai-che-gieng-troi-02.webp", alt: "Rèm mái che kéo nửa chừng dưới giếng trời, thấy trời xanh" },
    ],
  },
];

function Row({ slug, title, text, images }: RowProps) {
  return (
    <article className="grid gap-6 border-t border-cream/25 pt-7 sm:grid-cols-2 lg:gap-8">
      <div>
        <h3 className="text-2xl font-semibold">{vn(title)}</h3>
        <p className="mt-2 max-w-[34rem] text-cream">{vn(text)}</p>
        <Link href={bookingHref(slug)} className="link mt-2">
          {`Tư vấn ${title.toLowerCase()}`}
        </Link>
      </div>
      <div className="flex h-60 gap-3">
        {images.map((img) => (
          <div key={img.src} className="relative flex-1 overflow-hidden rounded-card">
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className={`object-cover ${img.focus ?? ""}`} />
          </div>
        ))}
      </div>
    </article>
  );
}

/** Video là phần chính, hai loại rèm đọc thành danh sách bên cạnh. */
export function SmartPair() {
  return (
    <section className="sec-violet on-violet">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <h2 className="title lg:hidden">{vn("Rèm tự động và rèm mái che")}</h2>
        <ClipVideo
          src="/video/rem-tu-dong-thong-tang.mp4"
          poster="/images/rem-tu-dong-thong-tang-02.webp"
          label="Rèm tự động khép và mở cửa kính thông tầng"
          className="aspect-[4/5] w-full rounded-card lg:aspect-auto lg:min-h-[40rem]"
        />
        <div className="flex flex-col gap-9">
          <h2 className="title max-lg:hidden">{vn("Rèm tự động và rèm mái che")}</h2>
          {rows.map((r) => (
            <Row key={r.slug} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
