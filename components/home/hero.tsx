import Image from "next/image";
import Link from "next/link";
import { DrapeFrame } from "@/components/ui/drape-frame";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

/** Vừa đúng một màn hình: phần chữ giữ cỡ, phần ảnh lấp chỗ còn lại. */
export function Hero() {
  return (
    <section className="relative flex min-h-[34rem] flex-col overflow-hidden bg-white h-[calc(100svh-var(--header-h))] lg:min-h-[32rem] lg:flex-row lg:items-center">
      <div className="wrap relative z-10 shrink-0 pt-[min(52px,5svh)] lg:py-[min(88px,8svh)]">
        <div className="lg:w-[42%]">
          <h1 className="font-script text-[clamp(2.6rem,1.2rem+min(6vw,5svh),5rem)] leading-[1.12] font-bold lg:text-[clamp(3rem,min(5.4vw,10svh),5.75rem)]">
            {vn(`${site.slogan}, chuyện rèm để chúng tôi lo`)}
          </h1>
          <p className="mt-4 max-w-[32rem] text-muted md:text-lg lg:mt-6">
            {vn("Love is You đến tận nhà đo và tư vấn, từ rèm cầu vồng kiểu Hàn Quốc tới voan thêu và vintage.")}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 lg:mt-9">
            <Link href="/dat-lich" className="btn btn-wine">Đặt lịch đo tại nhà</Link>
            <Link href="/san-pham" className="link">Xem mẫu rèm</Link>
          </div>
        </div>
      </div>

      <div className="relative mt-7 min-h-0 flex-1 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[53%]">
        <DrapeFrame className="absolute inset-0 max-lg:left-3">
          <Image
            src="/images/hero-phong-an-rem-hai-lop.webp"
            alt="Rèm hai lớp màu xám trong phòng ăn trần cao, công trình của Love is You"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 53vw, 100vw"
            className="object-cover object-[45%_70%] lg:object-[38%_50%]"
          />
          <span className="curtain curtain-l" aria-hidden />
          <span className="curtain curtain-r" aria-hidden />
        </DrapeFrame>
      </div>
    </section>
  );
}
