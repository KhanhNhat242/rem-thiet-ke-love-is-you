import Link from "next/link";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import type { CategorySlug } from "@/data/categories";
import { listHref } from "@/lib/catalog";

type Props = { active?: CategorySlug; page: number; pages: number };

/** Ít trang thì hiện hết; nhiều trang thì giữ trang đầu, cuối và hai trang quanh trang đang xem. */
function pageItems(page: number, pages: number): (number | "gap")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const keep = new Set([1, pages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= pages));
  const sorted = [...keep].sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ["gap" as const, p] : [p]));
}

const side = "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 font-medium";

/** Trang trước bên trái, số trang ở giữa, trang sau bên phải. Cuộn về đầu danh sách do ProductList lo. */
export function Pagination({ active, page, pages }: Props) {
  return (
    <nav aria-label="Phân trang" className="mt-10 flex items-center justify-between gap-3 lg:mt-12">
      {page > 1 ? (
        <Link href={listHref(active, page - 1)} scroll={false} className={`${side} hover:text-wine`}>
          <ChevronLeft className="size-5" aria-hidden />
          <span className="max-sm:sr-only">Trang trước</span>
        </Link>
      ) : (
        <span aria-disabled="true" className={`${side} text-field`}>
          <ChevronLeft className="size-5" aria-hidden />
          <span className="max-sm:sr-only">Trang trước</span>
        </span>
      )}

      <ul className="flex items-center gap-1">
        {pageItems(page, pages).map((p, i) =>
          p === "gap" ? (
            <li key={`gap-${i}`} aria-hidden className="grid size-11 place-items-center text-muted">…</li>
          ) : (
            <li key={p}>
              <Link
                href={listHref(active, p)}
                scroll={false}
                aria-label={`Trang ${p}`}
                aria-current={p === page ? "page" : undefined}
                className="grid size-11 place-items-center rounded-card font-medium tabular-nums transition-colors hover:bg-white/60 aria-[current]:bg-white aria-[current]:text-wine"
              >
                {p}
              </Link>
            </li>
          ),
        )}
      </ul>

      {page < pages ? (
        <Link href={listHref(active, page + 1)} scroll={false} className={`${side} hover:text-wine`}>
          <span className="max-sm:sr-only">Trang sau</span>
          <ChevronRight className="size-5" aria-hidden />
        </Link>
      ) : (
        <span aria-disabled="true" className={`${side} text-field`}>
          <span className="max-sm:sr-only">Trang sau</span>
          <ChevronRight className="size-5" aria-hidden />
        </span>
      )}
    </nav>
  );
}
