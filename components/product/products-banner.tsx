import Image from "next/image";
import Link from "next/link";
import { vn } from "@/lib/text";

type Props = { title: string; lead: string };

/** Ảnh phòng rộng với tiêu đề viết tay cỡ lớn ở đáy; thanh trắng đè lên mép dưới ảnh gồm câu dẫn và nút đặt lịch. */
export function ProductsBanner({ title, lead }: Props) {
  return (
    <header className="wrap pt-5 lg:pt-8">
      <div className="relative h-[clamp(13rem,34svh,24rem)] overflow-hidden rounded-card">
        <Image
          src="/images/phong-khach-can-ho-rem-hai-lop.webp"
          alt="Phòng khách căn hộ với rèm voan trắng và rèm vải xám buông sát trần"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1600px) 86rem, 100vw"
          className="object-cover object-[50%_40%]"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-violet/70 via-violet/15 via-55% to-transparent" />
        <h1 className="absolute inset-x-0 bottom-12 text-center font-script text-[clamp(3.25rem,13vw,9.5rem)] leading-none font-bold text-white md:bottom-14 lg:bottom-16">
          {vn(title)}
        </h1>
      </div>

      <div className="relative z-10 mx-3 -mt-8 flex flex-col gap-4 rounded-card bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:mx-8 md:px-7 lg:mx-12 lg:-mt-10 lg:py-5">
        <p className="max-w-[36rem] font-medium md:text-lg">{vn(lead)}</p>
        <Link href="/dat-lich" className="btn btn-wine shrink-0">Đặt lịch đo tại nhà</Link>
      </div>
    </header>
  );
}
