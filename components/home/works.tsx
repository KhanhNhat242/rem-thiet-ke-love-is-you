import Link from "next/link";
import { SectionHead } from "@/components/ui/section-head";
import { WorksGallery } from "./works-gallery";

export function Works() {
  return (
    <section className="sec bg-white">
      <div className="wrap">
        <SectionHead
          title="Công trình chúng tôi đã làm"
          action={<Link href="/dat-lich" className="link">Đặt lịch cho nhà bạn</Link>}
        />
        <WorksGallery />
      </div>
    </section>
  );
}
