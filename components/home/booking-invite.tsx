import Link from "next/link";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

export function BookingInvite() {
  return (
    <section className="sec-violet on-violet">
      <div className="wrap grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-20">
        <div>
          <h2 className="title lg:text-[4.5rem] lg:leading-[1.12]">{vn("Để chúng tôi đến đo tận nhà")}</h2>
          <p className="mt-5 max-w-[36rem] text-cream lg:text-lg">
            {vn("Chọn ngày bạn rảnh, để lại địa chỉ. Cửa hàng sẽ liên hệ xác nhận lịch trước khi đến đo.")}
          </p>
          <Link href="/dat-lich" className="btn btn-white mt-7">Đặt lịch đo tại nhà</Link>
        </div>
        <div className="border-t border-cream/25 pt-6">
          <p className="text-on-violet">{vn("Hoặc gọi cho cửa hàng")}</p>
          <a
            href={site.links.call}
            className="mt-1 inline-block text-[2.25rem] leading-tight font-semibold whitespace-nowrap underline-offset-8 hover:underline lg:text-5xl"
          >
            {vn(site.phoneDisplay)}
          </a>
          <p className="mt-3">
            <a href={site.links.zalo} target="_blank" rel="noopener noreferrer" className="link">
              Nhắn Zalo số này
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
