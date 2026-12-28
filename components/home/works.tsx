import Link from "next/link";
import { vn } from "@/lib/text";
import { WorksGallery } from "./works-gallery";

export function Works() {
  return (
    <section className="sec bg-white">
      <div className="wrap">
        <h2 className="title text-center">{vn("Công trình chúng tôi đã làm")}</h2>
        <WorksGallery
          aside={
            <>
              <p className="text-muted">
                {vn("Rèm hai lớp, rèm voan và rèm sáo, thiết kế và thi công tại nhà khách.")}
              </p>
              <Link href="/dat-lich" className="link mt-2 lg:mt-4">Đặt lịch cho nhà bạn</Link>
            </>
          }
        />
      </div>
    </section>
  );
}
