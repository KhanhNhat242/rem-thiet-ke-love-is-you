"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { site } from "@/data/site";
import { bookingMessage, bookingRows, type BookingValues } from "@/lib/booking";
import { vn } from "@/lib/text";

// TẠM Q3: chưa có nơi nhận dữ liệu nên khách tự gửi nội dung qua Zalo hoặc gọi.
export function BookingSummary({ values, onEdit }: { values: BookingValues; onEdit: () => void }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(bookingMessage(values));
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div>
      <h2 ref={ref} tabIndex={-1} className="text-2xl font-semibold outline-none lg:text-3xl">
        {vn("Còn một bước để gửi yêu cầu")}
      </h2>
      <p className="mt-2 max-w-[36rem] text-muted">
        {vn("Yêu cầu chưa được gửi tới cửa hàng. Bạn sao chép nội dung dưới đây rồi dán vào Zalo, hoặc gọi trực tiếp.")}
      </p>
      <dl className="mt-6 rounded-card bg-cream px-5 py-2 md:px-7">
        {bookingRows(values).map(([label, value]) => (
          <div key={label} className="grid gap-x-6 border-b py-3 last:border-0 sm:grid-cols-[11rem_1fr]">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium break-words whitespace-pre-line">{vn(value)}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={copy} className="btn btn-wine max-sm:w-full">
          {copied === "ok" && <CheckIcon className="lightbox-fade size-5" />}
          {copied === "ok" ? "Đã sao chép" : "Sao chép nội dung"}
        </button>
        <a href={site.links.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-line max-sm:w-full">Mở Zalo</a>
        <a href={site.links.call} className="btn btn-line max-sm:w-full">Gọi ngay</a>
      </div>
      <p role="status" className="mt-3 min-h-7 text-muted">
        {copied === "ok" && vn("Bạn mở Zalo và dán nội dung vào khung chat nhé.")}
        {copied === "fail" && vn("Trình duyệt không cho sao chép. Bạn bôi đen nội dung phía trên giúp nhé.")}
      </p>
      <button type="button" onClick={onEdit} className="link">Sửa lại thông tin</button>
    </div>
  );
}
