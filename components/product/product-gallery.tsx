"use client";

import Image from "next/image";
import { useState } from "react";
import { ClipVideo } from "@/components/ui/clip-video";
import { ChevronLeft, ChevronRight, ExpandIcon, PlayIcon } from "@/components/ui/icons";
import { Lightbox } from "@/components/ui/lightbox";
import type { ProductMedia } from "@/data/products";

const ctrl = "grid size-11 place-items-center rounded-lg bg-white/90 text-violet hover:bg-white";

export function ProductGallery({ media }: { media: ProductMedia[] }) {
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const item = media[current];
  const images = media.filter((m) => !m.video);
  const go = (step: number) => setCurrent((c) => (c + step + media.length) % media.length);

  return (
    <div role="group" aria-label="Bộ ảnh sản phẩm">
      <div className="relative aspect-[4/5] card lg:aspect-square">
        {item.video ? (
          <ClipVideo key={item.video} src={item.video} poster={item.src} label={item.alt} className="size-full" />
        ) : (
          <button type="button" onClick={() => setZoom(images.indexOf(item))} aria-label={`Phóng lớn: ${item.alt}`} className="absolute inset-0 cursor-zoom-in">
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="lightbox-fade object-cover"
            />
            <span aria-hidden className={`${ctrl} absolute right-3 top-3`}>
              <ExpandIcon className="size-5" />
            </span>
          </button>
        )}
        {media.length > 1 && (
          <div className="absolute right-3 bottom-3 flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Ảnh trước" className={ctrl}>
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Ảnh sau" className={ctrl}>
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </div>
      {media.length > 1 && (
        <ul className="mt-3 flex gap-3">
          {media.map((m, i) => (
            <li key={m.alt} className="w-20 md:w-24">
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Xem: ${m.alt}`}
                aria-current={i === current ? "true" : undefined}
                className="relative isolate block aspect-square w-full overflow-hidden rounded-card outline-2 transition-[outline-color] duration-200 -outline-offset-2 outline-transparent aria-[current]:outline-wine"
              >
                <Image src={m.src} alt="" fill sizes="96px" className="-z-10 object-cover" />
                {m.video && (
                  <span className="absolute inset-0 grid place-items-center">
                    <PlayIcon className="size-8 rounded-md bg-white/90 p-1.5 text-violet" />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
      <Lightbox items={images} index={zoom} onChange={setZoom} />
    </div>
  );
}
