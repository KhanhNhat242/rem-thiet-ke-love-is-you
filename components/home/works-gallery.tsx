"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Lightbox } from "@/components/ui/lightbox";
import { works } from "@/data/works";
import { vn } from "@/lib/text";

/**
 * Vị trí từng ảnh, cùng thứ tự với `works`.
 * Máy tính 5 cột đối xứng: 1 ảnh | 2 ảnh chồng | ảnh dọc ở giữa | 2 ảnh chồng | chữ.
 * Điện thoại 2 cột: ảnh giữa lên đầu, ảnh cuối rộng hết hàng để không đứng lẻ.
 */
const slots = [
  { place: "lg:col-start-1 lg:row-span-2 lg:self-center", frame: "aspect-[4/5]", sizes: "(min-width: 1024px) 16vw, 50vw" },
  { place: "lg:col-start-2 lg:row-start-1 lg:self-end", frame: "aspect-[4/5] lg:aspect-[4/3]", sizes: "(min-width: 1024px) 16vw, 50vw" },
  { place: "lg:col-start-2 lg:row-start-2 lg:self-start", frame: "aspect-[4/5] lg:aspect-square", sizes: "(min-width: 1024px) 16vw, 50vw" },
  { place: "col-span-2 -order-1 lg:order-none lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-center", frame: "aspect-[4/3] lg:aspect-[9/14]", sizes: "(min-width: 1024px) 24vw, 100vw" },
  { place: "lg:col-start-4 lg:row-start-1 lg:self-end", frame: "aspect-[4/5] lg:aspect-[4/3]", sizes: "(min-width: 1024px) 16vw, 50vw" },
  { place: "col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-2 lg:self-start", frame: "aspect-[4/3] lg:aspect-square", sizes: "(min-width: 1024px) 16vw, 100vw" },
];

export function WorksGallery({ aside }: { aside: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 lg:mt-12 lg:grid-cols-[1fr_1fr_1.5fr_1fr_1fr] lg:gap-x-7 lg:gap-y-7">
        <ul className="contents">
          {works.map((w, i) => (
            <li key={w.src} className={slots[i].place}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Xem lớn: ${w.alt}`}
                className={`relative block w-full cursor-zoom-in overflow-hidden rounded-card ${slots[i].frame}`}
              >
                <Image src={w.src} alt={w.alt} fill sizes={slots[i].sizes} className="object-cover" />
              </button>
              <p className="mt-2 text-sm text-muted lg:text-base">{vn(w.room)}</p>
            </li>
          ))}
        </ul>
        <div className="col-span-2 lg:col-span-1 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:self-center">{aside}</div>
      </div>
      <Lightbox items={works} index={index} onChange={setIndex} />
    </>
  );
}
