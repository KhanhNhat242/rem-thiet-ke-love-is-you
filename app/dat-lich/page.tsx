import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { BookingForm } from "@/components/booking/booking-form";
import { PageHead } from "@/components/ui/page-head";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

export const metadata: Metadata = {
  title: "Đặt lịch đo tại nhà",
  description: "Để lại địa chỉ và ngày bạn rảnh để được khảo sát, đo đạc và tư vấn rèm tại nhà.",
};

function FormSkeleton() {
  return (
    <div role="status" aria-label="Đang tải biểu mẫu" className="grid gap-6 md:grid-cols-2">
      {["", "", "md:col-span-2", "md:col-span-2", "md:col-span-2", "", "", "md:col-span-2"].map((c, i) => (
        <div key={i} className={c}>
          <div className="mb-2 h-6 w-32 rounded bg-line" />
          <div className="h-12 rounded-[10px] bg-cream" />
        </div>
      ))}
    </div>
  );
}

export default function BookingPage() {
  return (
    <>
      <PageHead
        centerBelowLg
        title="Đặt lịch đo tại nhà"
        lead="Để lại vài thông tin về căn nhà. Lịch chỉ được chốt khi cửa hàng liên hệ xác nhận với bạn."
      />
      <div className="bg-cream pb-16 lg:pb-26">
      <div className="wrap grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-7">
        <div className="card p-5 md:p-8 lg:p-10">
        <Suspense fallback={<FormSkeleton />}>
          <BookingForm />
        </Suspense>
        </div>
        <aside className="lg:pl-5">
          {/* Máy tính: bám dưới header khi cuộn trong phạm vi form, hết form thì trôi theo trang */}
          <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card">
              <Image
                src="/images/phong-khach-rem-hai-lop-nang-som.webp"
                alt="Phòng khách sáng nắng với rèm voan trắng và rèm vải xám"
                fill
                loading="eager"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="pt-6">
              <h2 className="text-xl font-semibold lg:text-2xl">{vn("Muốn hỏi nhanh trước khi đặt?")}</h2>
              <p className="mt-2 text-muted">{vn("Bạn gửi ảnh cửa sổ qua Zalo hoặc gọi cho cửa hàng để được tư vấn.")}</p>
              <div className="mt-2 flex flex-wrap gap-x-7">
                <a href={site.links.zalo} target="_blank" rel="noopener noreferrer" className="link">Nhắn Zalo</a>
                <a href={site.links.call} className="link">Gọi {site.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </aside>
      </div>
      </div>
    </>
  );
}
