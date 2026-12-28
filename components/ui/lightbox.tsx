"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, CloseIcon } from "./icons";

export type LightboxItem = { src: string; alt: string };

type Props = {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
};

const ctrl =
  "grid size-12 place-items-center rounded-lg bg-white text-violet hover:bg-cream focus-visible:outline-amber";

export function Lightbox({ items, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog.close();
    };
  }, [open]);

  const go = (step: number) => {
    if (index !== null) onChange((index + step + items.length) % items.length);
  };
  const item = index === null ? null : items[index];

  return (
    <dialog
      ref={ref}
      aria-label="Xem ảnh lớn"
      onCancel={() => onChange(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-violet/95 p-0 backdrop:bg-violet"
    >
      {item && (
        <>
          <div className="pointer-events-none absolute inset-x-4 inset-y-20 md:inset-x-24 md:inset-y-10">
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              fill
              sizes="100vw"
              className="lightbox-fade object-contain"
            />
          </div>
          <button type="button" onClick={() => onChange(null)} aria-label="Đóng" className={`${ctrl} absolute top-4 right-4`}>
            <CloseIcon className="size-6" />
          </button>
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label="Ảnh trước" className={`${ctrl} absolute bottom-4 left-4 md:top-1/2 md:bottom-auto`}>
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Ảnh sau" className={`${ctrl} absolute right-4 bottom-4 md:top-1/2 md:bottom-auto`}>
                <ChevronRight className="size-6" />
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
