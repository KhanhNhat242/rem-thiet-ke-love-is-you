import Image from "next/image";
import Link from "next/link";
import { vn } from "@/lib/text";

const needs = [
  {
    title: "Nhà mới",
    text: "Nhà đang hoàn thiện? Bạn gửi ảnh cửa sổ, chúng tôi gợi ý loại rèm hợp với nội thất.",
  },
  {
    title: "Thay rèm cũ",
    text: "Muốn đổi không khí cho căn phòng? Chúng tôi đo lại cửa và tư vấn mẫu rèm mới.",
  },
];

export function ConsultCards() {
  return (
    <section className="bg-cream lg:grid lg:grid-cols-2">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[38rem]">
        <Image
          src="/images/phong-khach-rem-hai-lop-nang-som.webp"
          alt="Phòng khách sáng nắng với rèm voan trắng và rèm vải xám"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="mx-auto w-[min(100%-40px,86rem)] py-12 md:w-[min(100%-80px,86rem)] lg:mx-0 lg:w-auto lg:max-w-[43rem] lg:self-center lg:py-20 lg:pr-10 lg:pl-20">
        <h2 className="title">{vn("Nhà mới hay thay rèm cũ?")}</h2>
        <dl className="mt-7 lg:mt-10">
          {needs.map((n) => (
            <div key={n.title} className="border-t border-field/40 py-5 lg:py-6">
              <dt className="text-xl font-semibold lg:text-2xl">{vn(n.title)}</dt>
              <dd className="mt-1.5 max-w-[34rem] text-muted lg:text-lg">{vn(n.text)}</dd>
            </div>
          ))}
        </dl>
        <Link href="/dat-lich" className="btn btn-wine mt-3">Đặt lịch tư vấn</Link>
      </div>
    </section>
  );
}
