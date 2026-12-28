import Image from "next/image";
import Link from "next/link";
import { vn } from "@/lib/text";

export default function NotFound() {
  return (
    <div className="bg-cream py-12 lg:py-20">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col items-start justify-center">
            <h1 className="title">{vn("Không tìm thấy trang này")}</h1>
            <p className="mt-3 text-muted">{vn("Đường dẫn có thể đã thay đổi. Bạn xem các mẫu rèm nhé.")}</p>
            <Link href="/san-pham" className="btn btn-wine mt-7">Xem mẫu rèm</Link>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-card lg:min-h-[28rem]">
            <Image src="/images/rem-song-anh-den.webp" alt="Rèm vải nâu xám dưới ánh đèn trần" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
