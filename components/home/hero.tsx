import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

const stamp = `${site.slogan} · Rèm thiết kế · `;

/** Vừa đúng một màn hình: chữ bên trái, ảnh lớn bên phải, thanh chọn loại rèm nổi đè đáy ảnh. */
export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--header-h))] flex-col bg-white lg:block lg:h-[calc(100svh-var(--header-h))] lg:min-h-[36rem]">
      <div className="wrap relative pt-[min(32px,4svh)] lg:flex lg:h-full lg:items-center lg:pt-0 lg:pb-[min(9rem,16svh)]">
        <div className="lg:w-[34%]">
          <h1 className="font-script text-[clamp(2.4rem,min(12vw,7svh),4rem)] leading-[1.15] font-bold lg:text-[clamp(3rem,min(4.6vw,9.5svh),5.5rem)]">
            {vn(`${site.slogan}, chuyện rèm để chúng tôi lo`)}
          </h1>
          <p className="mt-[min(1rem,2svh)] max-w-[30rem] text-muted md:text-lg lg:mt-[min(1.5rem,3svh)]">
            {vn("Love is You đến tận nhà đo và tư vấn, từ rèm cầu vồng kiểu Hàn Quốc tới voan thêu và vintage.")}
          </p>
          <Link href="/san-pham" className="link mt-1 lg:mt-3">Xem mẫu rèm</Link>
        </div>
      </div>

      <div className="relative mt-[min(1rem,2svh)] min-h-40 flex-1 lg:absolute lg:inset-y-[min(40px,5svh)] lg:right-0 lg:left-[40%] lg:mt-0 lg:min-h-0">
        <svg
          viewBox="0 0 120 120"
          aria-hidden
          className="absolute top-0 -left-[clamp(7.5rem,9vw,10rem)] hidden size-[clamp(6.5rem,8vw,9rem)] fill-violet lg:block"
        >
          <path id="stamp-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" fill="none" />
          <text className="text-[0.70rem] font-medium tracking-[0.14em] uppercase">
            <textPath href="#stamp-ring" textLength="285">{stamp}</textPath>
          </text>
          <path d="M60 52c-3-6-12-5-12 2 0 6 12 13 12 13s12-7 12-13c0-7-9-8-12-2Z" className="fill-wine" />
        </svg>

        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero-phong-an-rem-hai-lop.webp"
            alt="Rèm hai lớp màu xám trong phòng ăn trần cao, công trình của Love is You"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-[45%_55%]"
          />
          <span className="curtain curtain-l" aria-hidden />
          <span className="curtain curtain-r" aria-hidden />
        </div>
      </div>

      <Form
        action="/dat-lich"
        className="card relative z-10 mx-5 -mt-24 mb-[min(20px,3svh)] max-sm:mr-[4.75rem] flex flex-col gap-3 p-4 md:mx-10 sm:flex-row sm:items-end lg:absolute lg:bottom-0 lg:left-[max(40px,calc((100%-86rem)/2))] lg:m-0 lg:w-[min(48rem,58%)] lg:gap-6 lg:px-8 lg:py-6"
      >
        <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-muted">
          Bạn quan tâm loại rèm nào?
          <select
            name="loai"
            defaultValue=""
            className="min-h-11 border-b border-field bg-transparent pr-2 text-base font-medium text-violet"
          >
            <option value="">Chưa rõ, cần tư vấn</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-wine">Đặt lịch đo tại nhà</button>
      </Form>
    </section>
  );
}
