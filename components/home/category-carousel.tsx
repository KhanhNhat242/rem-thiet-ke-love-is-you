"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Category } from "@/data/categories";
import { categoryHref } from "@/lib/catalog";
import { vn } from "@/lib/text";

type Props = { items: readonly Category[]; head: ReactNode };

/** Phần giữ yên ở đầu mỗi bước trước khi ảnh kế tiếp bắt đầu lớn lên. */
const HOLD = 0.2;
/** Phần giữ yên ở cuối khối (tính theo bước) để loại cuối chắc chắn được kích hoạt trước khi khối nhả ghim. */
const TAIL = 0.35;
/** Mỗi khung hình đi thêm bao nhiêu phần khoảng cách còn lại tới vị trí cuộn: nhỏ thì trượt chậm, mềm. */
const FOLLOW = 0.06;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Cuộn trong khối thì khối đứng yên: dải ảnh nhỏ trượt sang trái, ảnh nhỏ đầu dải vừa trượt vừa lớn dần
 * tới đúng khung ảnh lớn, lớn hết thì thành loại đang xem và chữ dưới tiêu đề đổi theo.
 * Người dùng giảm chuyển động: không ghim, bấm nút để đổi loại.
 */
export function CategoryCarousel({ items, head }: Props) {
  const steps = items.length - 1;
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const thumbRefs = useRef<(HTMLLIElement | null)[]>([]);

  /** Vẽ trạng thái tại vị trí `pos` (0 → số bước), chỉ đổi style trực tiếp, không render lại. */
  const paint = useCallback(
    (pos: number) => {
      const stage = stageRef.current;
      const slot = slotRef.current;
      const strip = stripRef.current;
      // Phần tử 0 là loại đầu tiên, không có ảnh nhỏ: dải bắt đầu từ loại thứ hai.
      const thumbs = thumbRefs.current;
      if (!stage || !slot || !strip || !thumbs[1]) return;

      const i = Math.min(Math.floor(pos), steps);
      const t = i >= steps ? 0 : ease(clamp01((pos - i - HOLD) / (1 - HOLD)));
      const pitch = thumbs[2] ? thumbs[2].offsetLeft - thumbs[1].offsetLeft : 0;
      strip.style.transform = `translate3d(${-(i + t) * pitch}px,0,0)`;

      const g = stage.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      layerRefs.current.forEach((layer, k) => {
        if (!layer) return;
        if (k <= i) {
          layer.style.cssText = "";
        } else if (k === i + 1) {
          layer.style.cssText =
            `visibility:visible;inset:auto;left:${lerp(s.left - g.left, 0, t)}px;top:${lerp(s.top - g.top, 0, t)}px;` +
            `width:${lerp(s.width, g.width, t)}px;height:${lerp(s.height, g.height, t)}px`;
        } else {
          layer.style.cssText = "visibility:hidden";
        }
      });

      thumbs.forEach((thumb, j) => {
        if (!thumb) return;
        thumb.style.visibility = j <= i ? "hidden" : "";
        const img = thumb.firstElementChild?.firstElementChild as HTMLElement | null;
        const label = thumb.firstElementChild?.lastElementChild as HTMLElement | null;
        if (img) img.style.opacity = j === i + 1 ? "0" : "";
        if (label) label.style.opacity = j === i + 1 ? String(1 - t) : "";
      });

      if (textRef.current) textRef.current.style.opacity = String(1 - clamp01(t * 2.5));
      if (activeRef.current !== i) {
        activeRef.current = i;
        setActive(i);
      }
    },
    [steps],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    /** Vị trí đang vẽ: đuổi theo vị trí cuộn từ từ, lăn chuột nhanh dải ảnh vẫn trượt chậm. */
    let shown = -1;
    let target = 0;

    const readTarget = () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return;
      const travel = track.offsetHeight - pin.offsetHeight;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const progress = travel > 0 ? clamp01((top - track.getBoundingClientRect().top) / travel) : 0;
      target = Math.min(steps, progress * (steps + TAIL));
    };

    const tick = () => {
      frame = 0;
      if (reduce.matches) {
        paint(activeRef.current);
        return;
      }
      readTarget();
      // Lần đầu (hoặc đang ở xa khối) thì nhảy thẳng tới vị trí, không trượt
      const far = shown < 0 || Math.abs(target - shown) > 1.5;
      shown = far ? target : shown + (target - shown) * FOLLOW;
      if (Math.abs(target - shown) < 0.001) shown = target;
      paint(shown);
      if (shown !== target) frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, [paint, steps]);

  /** Nút trước / sau: cuộn tới đúng bước; nếu giảm chuyển động thì đổi ngay. */
  const go = (k: number) => {
    const target = Math.min(steps, Math.max(0, k));
    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(target);
      return;
    }
    const travel = track.offsetHeight - pin.offsetHeight;
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    const start = window.scrollY + track.getBoundingClientRect().top - top;
    window.scrollTo({ top: start + (target / (steps + TAIL)) * travel + 1, behavior: "smooth" });
  };

  const current = items[active];

  return (
    <div ref={trackRef} className="cat-track" style={{ "--steps": steps } as CSSProperties}>
      <div
        ref={pinRef}
        className="cat-pin wrap flex flex-col gap-5 py-[min(40px,5svh)] lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-12 lg:gap-y-0"
      >
        <div className="text-center lg:col-start-2 lg:pt-[min(2rem,4svh)] lg:text-left [&>div]:mb-0 max-lg:[&>div]:justify-center">{head}</div>

        <div ref={textRef} className="lg:col-start-2 lg:row-start-2 lg:pt-[min(2.5rem,4svh)]">
          <div key={current.slug} className="cat-text-in flex flex-col items-center text-center lg:items-start lg:text-left">
            <p aria-hidden className="hidden text-[clamp(3.5rem,min(6vw,11svh),6.5rem)] leading-none font-semibold text-violet/15 lg:block">
              {pad(active + 1)}
            </p>
            <h3 className="text-xl leading-tight font-semibold lg:mt-1 lg:text-[clamp(1.75rem,min(2.6vw,5svh),2.5rem)]">
              {vn(current.name)}
            </h3>
            <p className="mt-1 max-w-[28rem] text-muted lg:mt-2 lg:text-lg">{vn(current.summary)}</p>
          </div>
        </div>

        <div ref={stageRef} className="relative min-h-0 flex-1 lg:col-start-1 lg:row-span-3 lg:row-start-1">
          {items.map((c, k) => (
            <div
              key={c.slug}
              ref={(el) => {
                layerRefs.current[k] = el;
              }}
              aria-hidden={k !== active}
              className="absolute inset-0 overflow-hidden rounded-card"
              style={k === 0 ? undefined : { visibility: "hidden" }}
            >
              <Image
                src={c.image}
                alt={k === active ? c.alt : ""}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}

          <div className="absolute top-4 right-4 z-20 flex items-center gap-2 md:top-6 md:right-6">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Loại rèm trước"
              className="grid size-11 place-items-center rounded-full bg-white text-violet transition-opacity disabled:cursor-default disabled:text-field"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-2"><path d="m15 6-6 6 6 6" /></svg>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === steps}
              aria-label="Loại rèm sau"
              className="grid size-11 place-items-center rounded-full bg-white text-violet transition-opacity disabled:cursor-default disabled:text-field"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-2"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </div>
        </div>

        <div className="relative min-w-0 overflow-x-clip lg:col-start-2 lg:row-start-3 lg:self-end lg:pb-1">
          <div ref={slotRef} aria-hidden className="cat-thumb invisible absolute top-0 left-0" />
          <ul ref={stripRef} aria-label="Các loại rèm khác" className="flex gap-3 will-change-transform lg:gap-5">
            {items.slice(1).map((c, n) => (
              <li
                key={c.slug}
                ref={(el) => {
                  thumbRefs.current[n + 1] = el;
                }}
                className="shrink-0"
              >
                <Link href={categoryHref(c.slug)} className="group block">
                  <span className="cat-thumb relative block overflow-hidden rounded-card">
                    <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 16vw, 40vw" className="object-cover" />
                  </span>
                  <span className="mt-2 block text-sm font-semibold underline-offset-4 group-hover:text-wine group-hover:underline md:text-base">
                    {vn(c.name)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
