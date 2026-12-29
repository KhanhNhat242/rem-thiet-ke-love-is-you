"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { categories, type CategorySlug } from "@/data/categories";
import { bookingHref, categoryHref, findCategory, PAGE_SIZE, pageCount, parsePage, productsIn } from "@/lib/catalog";
import { site } from "@/data/site";
import { vn } from "@/lib/text";
import { Pagination } from "./pagination";
import { ProductCard } from "./product-card";

/** Số cột còn trống ở hàng cuối; hàng đã đầy thì thẻ mời tư vấn chiếm trọn một hàng. */
const remaining = (count: number, cols: number) => cols - (count % cols);
const span2 = ["", "col-span-1", "col-span-2"];
const span3 = ["", "md:col-span-1", "md:col-span-2", "md:col-span-3"];

export function ProductBrowser() {
  const params = useSearchParams();
  const active = findCategory(params.get("loai"))?.slug;
  return <ProductList active={active} page={parsePage(params.get("trang"), productsIn(active).length)} />;
}

export function ProductList({ active, page = 1 }: { active?: CategorySlug; page?: number }) {
  const all = productsIn(active);
  const pages = pageCount(all.length);
  const list = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const isLast = page === pages;
  const activeName = findCategory(active)?.name;
  const n = list.length;
  const narrow = remaining(n, 2) === 1;
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const shownPage = useRef(page);

  // Chuyển trang: đưa đầu danh sách lên ngay dưới header thay vì về đầu trang
  useEffect(() => {
    if (shownPage.current === page) return;
    shownPage.current = page;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    listRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }, [page]);

  // Trên điện thoại thanh lọc cuộn ngang: đưa loại đang chọn vào giữa
  useEffect(() => {
    const nav = navRef.current;
    const chip = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && chip) nav.scrollLeft = chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2;
  }, [active]);

  const tabs = [{ slug: undefined, name: "Tất cả" }, ...categories];

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-12">
      {/* Điện thoại: thanh lọc cuộn ngang. Máy tính: cột loại rèm bên trái, đứng yên khi cuộn */}
      <nav
        ref={navRef}
        aria-label="Lọc theo loại rèm"
        className="relative -mx-5 mb-5 overflow-x-auto px-5 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:mx-0 lg:mb-0 lg:overflow-visible lg:px-0"
      >
        <h2 className="mb-3 hidden text-lg font-semibold lg:block">Loại rèm</h2>
        <ul className="flex w-max gap-6 py-1 md:gap-5 lg:w-auto lg:flex-col lg:gap-1 lg:py-0">
          {tabs.map((t) => (
            <li key={t.name}>
              <Link
                href={categoryHref(t.slug)}
                scroll={false}
                aria-current={t.slug === active ? "true" : undefined}
                className="chip lg:flex lg:w-full lg:justify-between lg:gap-3 lg:rounded-card lg:border-0 lg:px-4 lg:hover:bg-white/60 lg:aria-[current]:bg-white"
              >
                {t.name}
                <span className="hidden text-sm text-muted tabular-nums lg:inline">{productsIn(t.slug).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={listRef} className="scroll-mt-[calc(var(--header-h)+1.5rem)]">
        <p className="sr-only" role="status">
          {`${activeName ?? "Tất cả loại rèm"}: ${all.length} mẫu${pages > 1 ? `, trang ${page} trên ${pages}` : ""}`}
        </p>
        {/* key: đổi loại hoặc đổi trang thì lưới hiện lại nhẹ nhàng */}
        <ul key={`${active ?? "tat-ca"}-${page}`} className="lightbox-fade grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:gap-6">
          {list.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
        {pages > 1 && <Pagination active={active} page={page} pages={pages} />}
      </div>
    </div>
  );
}
