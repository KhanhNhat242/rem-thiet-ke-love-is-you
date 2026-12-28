import Image from "next/image";
import Link from "next/link";
import { HouseIcon, RenewIcon } from "@/components/ui/icons";
import { vn } from "@/lib/text";

const needs = [
  {
    title: "Nhà mới",
    text: "Nhà đang hoàn thiện? Bạn gửi ảnh cửa sổ, chúng tôi gợi ý loại rèm hợp với nội thất.",
    Icon: HouseIcon,
  },
  {
    title: "Thay rèm cũ",
    text: "Muốn đổi không khí cho căn phòng? Chúng tôi đo lại cửa và tư vấn mẫu rèm mới.",
    Icon: RenewIcon,
  },
];

/** Chữ bên trái trên nền ảnh phòng in mờ, ảnh rèm dọc tràn mép phải. */
export function ConsultCards() {
  return (
    <section className="relative overflow-hidden bg-cream lg:grid lg:grid-cols-[57fr_43fr]">
      <div className="absolute inset-0 lg:right-[43%]" aria-hidden>
        <Image
          src="/images/phong-khach-can-ho-rem-hai-lop.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 57vw, 100vw"
          className="object-cover opacity-[0.09] grayscale"
        />
      </div>

      <div className="relative mx-auto w-[min(100%-40px,86rem)] py-16 md:w-[min(100%-80px,86rem)] lg:mx-0 lg:w-auto lg:max-w-[46rem] lg:justify-self-end lg:py-26 lg:pr-16 lg:pl-10">
        <h2>
          <span className="block text-lg font-semibold lg:text-2xl">Tư vấn tại nhà</span>
          <span className="title mt-1 block lg:text-[clamp(3.5rem,4.4vw,4.75rem)] lg:leading-[1.15]">
            {vn("Nhà mới hay thay rèm cũ?")}
          </span>
        </h2>

        <dl className="mt-8 lg:mt-12">
          {needs.map(({ title, text, Icon }) => (
            <div key={title} className="flex gap-5 border-t border-field/40 py-6 lg:gap-7 lg:py-7">
              <Icon className="mt-0.5 size-9 shrink-0 lg:size-11" />
              <div>
                <dt className="text-xl font-semibold lg:text-2xl">{vn(title)}</dt>
                <dd className="mt-1.5 max-w-[34rem] text-muted lg:text-lg">{vn(text)}</dd>
              </div>
            </div>
          ))}
        </dl>

        <Link href="/dat-lich" className="btn btn-wine mt-4">Đặt lịch tư vấn</Link>
      </div>

      <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[44rem]">
        <Image
          src="/images/phong-khach-rem-hai-lop-nang-som.webp"
          alt="Phòng khách sáng nắng với rèm voan trắng và rèm vải xám vén gọn"
          fill
          sizes="(min-width: 1024px) 43vw, 100vw"
          className="object-cover object-[86%_50%]"
        />
      </div>
    </section>
  );
}
