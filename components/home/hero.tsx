import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

/**
 * Cao tối đa một màn hình (máy tính: không quá 46rem, nên màn hình lớn co theo bề ngang như các khối khác), kéo lên nằm dưới header (header trong mờ khi còn ở hero). Máy tính: ảnh tràn cả khung, cột chữ căn giữa nằm trên mảng tường trống bên phải ảnh,
 * tiêu đề kẹp giữa hai đường kẻ mảnh. Điện thoại: ảnh trên, chữ dưới trên nền kem.
 */
export function Hero() {
  return (
    <section data-hero className="relative -mt-[var(--header-h)] flex min-h-svh flex-col bg-cream lg:block lg:h-[min(100svh,46rem)] lg:min-h-[38rem]">
      <div className="relative h-[calc(75vw+var(--header-h))] w-full overflow-hidden sm:h-[calc(56.25vw+var(--header-h))] lg:absolute lg:inset-0 lg:h-auto">
        <Image
          // TẠM Q10: ảnh người dùng gửi, chưa rõ có thuộc kho của khách không nên không gọi là "công trình".
          src="/images/hero-phong-an-rem-voan-kem.webp"
          alt="Phòng ăn với rèm voan trắng và rèm vải màu be buông sát trần, đèn chùm pha lê phía trên bàn đá"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[30%_center] lg:object-right"
        />
        <span className="curtain curtain-l" aria-hidden />
        <span className="curtain curtain-r" aria-hidden />
      </div>

      <div className="wrap relative z-10 flex flex-1 items-center py-[min(28px,4svh)] lg:h-full lg:justify-end lg:pt-[calc(var(--header-h)+min(40px,5svh))] lg:pb-[min(40px,5svh)]">
        <div className="mx-auto flex w-full max-w-[34rem] flex-col items-center text-center lg:mx-0 lg:w-[40%] lg:mr-[3%] lg:max-w-none">
          <h1 className="py-[min(1.25rem,2.5svh)] font-script leading-[1.1] font-bold">
            <span className="block text-[clamp(3rem,min(15vw,9svh),4.5rem)] lg:text-[clamp(4rem,min(6.4vw,13svh),7.5rem)]">
              {vn(`${site.slogan},`)}
            </span>
            <span className="mt-[min(0.5rem,1svh)] block text-[clamp(1.75rem,min(7vw,4.5svh),2.5rem)] lg:text-[clamp(2rem,min(2.8vw,6svh),3.25rem)]">
              {vn("chuyện rèm để chúng tôi lo")}
            </span>
          </h1>

          <span aria-hidden className="h-px w-full bg-violet/25" />

          <p className="mt-[min(1rem,2svh)] max-w-[30rem] text-muted md:text-lg">
            {vn("Love is You đến tận nhà đo và tư vấn, từ rèm cầu vồng kiểu Hàn Quốc tới voan thêu và vintage.")}
          </p>

          {/* Dưới 640px xếp dọc để link không nằm dưới nút liên hệ nổi ở góc phải */}
          <div className="mt-[min(1.5rem,3svh)] flex flex-col items-center gap-x-7 gap-y-1 sm:flex-row sm:flex-wrap sm:justify-center">
            <Link href="/dat-lich" className="btn btn-wine">Đặt lịch đo tại nhà</Link>
            <Link href="/san-pham" className="link">Xem mẫu rèm</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
