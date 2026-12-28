import Image from "next/image";
import Link from "next/link";
import type { CategorySlug } from "@/data/categories";
import { categoryHref } from "@/lib/catalog";
import { vn } from "@/lib/text";

function Copy({ title, text, slug, link }: { title: string; text: string; slug: CategorySlug; link: string }) {
  return (
    <div className="mt-5 lg:mt-6">
      <h3 className="text-2xl font-semibold lg:text-3xl">{vn(title)}</h3>
      <p className="mt-2 max-w-[34rem] text-muted lg:text-lg">{vn(text)}</p>
      <Link href={categoryHref(slug)} className="link mt-2">{link}</Link>
    </div>
  );
}

/** Trang tạp chí: voan thêu chiếm trọn cột trái, tiêu đề và vintage chia nhau cột phải. */
export function SignaturePair() {
  return (
    <section className="sec bg-white">
      <div className="wrap grid gap-x-10 gap-y-12 md:grid-cols-[1.35fr_1fr] md:grid-rows-[auto_1fr] lg:gap-x-20">
        <h2 className="title md:col-start-2 md:row-start-1 max-md:-mb-5">
          {vn("Voan thêu mềm mại, vintage hoài niệm")}
        </h2>
        <article className="md:col-start-1 md:row-span-2 md:row-start-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Image
              src="/images/rem-voan-theu-chim-en-01.webp"
              alt="Rèm voan trắng thêu cành lá và chim én"
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <Copy
            slug="rem-voan-theu"
            title="Rèm voan thêu"
            text="Những cành lá, cánh chim thêu trên nền voan mỏng giữ lại ánh sáng dịu, hợp phòng khách và phòng ngủ."
            link="Xem mẫu voan thêu"
          />
        </article>
        <article className="md:col-start-2 md:row-start-2 md:self-end">
          <div className="relative aspect-[5/6] overflow-hidden rounded-card">
            <Image
              src="/images/rem-vintage-chim-hoa-01.webp"
              alt="Rèm vintage họa tiết chim và hoa vàng trong phòng khách"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <Copy
            slug="rem-vintage"
            title="Rèm vintage"
            text="Họa tiết hoa nhí, chim và lá trên nền vải sáng màu mang nét hoài cổ ấm áp cho phòng ngủ và bếp."
            link="Xem mẫu vintage"
          />
        </article>
      </div>
    </section>
  );
}
