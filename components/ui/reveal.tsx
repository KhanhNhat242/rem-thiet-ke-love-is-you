"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = { children: ReactNode; delay?: number; className?: string };

/** Thả ảnh xuống như buông rèm khi cuộn tới. Chạy một lần rồi giữ nguyên. */
export function Reveal({ children, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShown(true);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={`${className} ${shown ? "is-revealed" : ""}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
