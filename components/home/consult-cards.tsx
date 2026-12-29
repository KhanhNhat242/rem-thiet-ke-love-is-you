import Image from "next/image";
import Link from "next/link";
import { vn } from "@/lib/text";

const intro =
  "Dù nhà mới đang hoàn thiện hay bạn muốn đổi không khí cho căn phòng cũ, chỉ cần gửi ảnh cửa sổ, chúng tôi sẽ đến đo cửa và gợi ý mẫu rèm hợp với nội thất.";

/**
 * Ba cột: ảnh dọc lớn bên trái, chữ căn giữa (tiêu đề, đường kẻ dọc mảnh, một đoạn giới thiệu, nút), hai ảnh phòng xếp chồng bên phải.
 * Điện thoại: chữ trên, dưới là ảnh dọc cạnh hai ảnh chồng.
 */
export function ConsultCards() {
  return (
    <section className="bg-cream py-16 lg:py-26">
      <div className="wrap grid grid-cols-2 gap-3 md:gap-4 lg:min-h-[40rem] lg:grid-cols-[0.85fr_1.15fr_1.2fr] lg:gap-10">
        <div className="col-span-2 flex flex-col items-center pb-7 text-center lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:justify-center lg:pb-0">
          <h2>
            <span className="title mt-2 block lg:text-[clamp(3rem,3.6vw,4.25rem)] lg:leading-[1.15]">
              {vn("Nhà mới hay thay rèm cũ?")}
            </span>
          </h2>

          <span aria-hidden className="my-6 h-12 w-px bg-violet/30 lg:my-8 lg:h-16" />

          <p className="max-w-[30rem] text-muted lg:text-lg">{vn(intro)}</p>

          <Link href="/dat-lich" className="btn btn-wine mt-7 lg:mt-9">Đặt lịch tư vấn</Link>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden rounded-card sm:min-h-[30rem] lg:col-start-1 lg:row-start-1 lg:min-h-0">
          <Image
            src="/images/nha-moi-mat-tien.webp"
            alt="Mặt tiền ngôi nhà mới nhiều tầng với các ô cửa sổ lớn"
            fill
            sizes="(min-width: 1024px) 26vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-3 md:gap-4 lg:col-start-3 lg:row-start-1 lg:gap-5">
          <div className="relative flex-1 overflow-hidden rounded-card">
            <Image
              src="/images/phong-khach-can-ho-rem-hai-lop.webp"
              alt="Phòng khách căn hộ với rèm voan trắng và rèm vải xám buông sát trần"
              fill
              sizes="(min-width: 1024px) 36vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative flex-1 overflow-hidden rounded-card">
            <Image
              src="/images/phong-khach-rem-hai-lop-nang-som.webp"
              alt="Phòng khách sáng nắng với rèm voan trắng và rèm vải xám vén gọn"
              fill
              sizes="(min-width: 1024px) 36vw, 50vw"
              className="object-cover object-[86%_50%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
