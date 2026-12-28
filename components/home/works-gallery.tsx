"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/ui/lightbox";
import { works } from "@/data/works";
import { vn } from "@/lib/text";

const rows = [works.slice(0, 2), works.slice(2)];

/** Editorial: một cặp ảnh lớn mở đầu, hàng dưới bốn ảnh nhỏ. Bề ngang chia theo tỉ lệ ảnh nên mỗi hàng cao bằng nhau. */
export function WorksGallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:flex md:flex-col md:gap-8">
        {rows.map((row, r) => (
          <ul key={r} className="contents md:flex md:gap-x-6 lg:gap-x-7">
            {row.map((w) => {
              const i = works.indexOf(w);
              const wide = w.width > w.height;
              return (
                <li key={w.src} className={wide ? "col-span-2" : ""} style={{ flex: `${w.width / w.height} 1 0%` }}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Xem lớn: ${w.alt}`}
                    className={`relative block w-full cursor-zoom-in overflow-hidden rounded-card ${wide ? "aspect-[4/3]" : "aspect-[3/4]"}`}
                  >
                    <Image
                      src={w.src}
                      alt={w.alt}
                      fill
                      sizes={r === 0 ? (wide ? "(min-width: 768px) 62vw, 100vw" : "(min-width: 768px) 35vw, 50vw") : wide ? "(min-width: 768px) 37vw, 100vw" : "(min-width: 768px) 21vw, 50vw"}
                      className="object-cover"
                    />
                  </button>
                  <p className="mt-2.5 text-muted">{vn(w.room)}</p>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <Lightbox items={works} index={index} onChange={setIndex} />
    </>
  );
}
