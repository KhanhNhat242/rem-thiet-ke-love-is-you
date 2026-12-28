import type { ReactNode } from "react";

/** Khung ảnh có mép trái lượn theo dải lụa trong logo. Dùng một lần mỗi trang. */
export function DrapeFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id="drape" clipPathUnits="objectBoundingBox">
          <path d="M.2 0C.06 .2 .03 .36 .1 .56C.16 .74 .12 .88 0 1H1V0Z" />
        </clipPath>
      </svg>
      <div className="drape absolute inset-0 overflow-hidden">{children}</div>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <path d="M17 0C3 20 0 36 7 56C13 74 9 88 -3 100C7 88 10.5 74 5 56C-3 36 1 20 17 0Z" className="fill-wine" />
        <path d="M13.5 0C-1 20 -4 36 3 56C9 74 5 88 -7 100C2 88 6 74 1.5 56C-6 36 -3 20 13.5 0Z" className="fill-amber" />
      </svg>
    </div>
  );
}
