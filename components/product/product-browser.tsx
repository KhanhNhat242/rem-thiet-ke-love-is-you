"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { categories, type CategorySlug } from "@/data/categories";
import { bookingHref, categoryHref, findCategory, productsIn } from "@/lib/catalog";
import { site } from "@/data/site";
import { vn } from "@/lib/text";
import { ProductCard } from "./product-card";

/** Số cột còn trống ở hàng cuối; hàng đã đầy thì thẻ mời tư vấn chiếm trọn một hàng. */
const remaining = (count: number, cols: number) => cols - (count % cols);
const span2 = ["", "col-span-1", "col-span-2"];
const span3 = ["", "md:col-span-1", "md:col-span-2", "md:col-span-3"];
const span4 = ["", "xl:col-span-1", "xl:col-span-2", "xl:col-span-3", "xl:col-span-4"];

export function ProductBrowser() {
  const slug = useSearchParams().get("loai");
  return <ProductList active={findCategory(slug)?.slug} />;
}

export function ProductList({ active }: { active?: CategorySlug }) {
  const list = productsIn(active);
  const activeName = findCategory(active)?.name;
  const n = list.length;
  const narrow = remaining(n, 2) === 1;
  const navRef = useRef<HTMLElement>(null);

  // Trên điện thoại thanh lọc cuộn ngang: đưa loại đang chọn vào giữa
  useEffect(() => {
    const nav = navRef.current;
    const chip = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && chip) nav.scrollLeft = chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2;
  }, [active]);

  const tabs = [{ slug: undefined, name: "Tất cả" }, ...categories];

  return (
    <>
      <nav ref={navRef} aria-label="Lọc theo loại rèm" className="relative -mx-5 mb-5 overflow-x-auto px-5">
        <ul className="flex w-max gap-6 py-1 md:w-auto md:flex-wrap lg:gap-8">
          {tabs.map((t) => (
            <li key={t.name}>
              <Link
                href={categoryHref(t.slug)}
                scroll={false}
                aria-current={t.slug === active ? "true" : undefined}
                className="chip"
              >
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="sr-only" role="status">
        {`${activeName ?? "Tất cả loại rèm"}: ${n} mẫu`}
      </p>
      <p className="mb-6 text-sm text-muted lg:mb-8">{vn("Ảnh dưới đây là mẫu tham khảo.")}</p>
      {/* key: đổi loại thì lưới hiện lại nhẹ nhàng */}
      <ul key={active ?? "tat-ca"} className="lightbox-fade grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:gap-y-11 xl:grid-cols-4 xl:gap-x-7">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
        <li className={`@container ${span2[remaining(n, 2)]} ${span3[remaining(n, 3)]} ${span4[remaining(n, 4)]}`}>
          <div className="card flex h-full flex-col items-start justify-center gap-5 p-4 md:p-8 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:p-10">
            <div>
            <h3 className="text-xl font-semibold text-balance lg:text-2xl">{vn("Chưa thấy mẫu ưng ý?")}</h3>
            <p className={`mt-2 max-w-[36rem] text-muted ${narrow ? "max-md:hidden" : ""}`}>
              {vn(`Kể cho chúng tôi về căn phòng, bạn sẽ được gợi ý ${activeName ? activeName.toLowerCase() : "loại rèm"} phù hợp.`)}
            </p>
            </div>
            <div className="flex flex-wrap gap-2.5 max-md:w-full">
              <Link href={bookingHref(active)} className="btn btn-wine max-md:flex-1 max-md:px-2">Đặt lịch tư vấn</Link>
              <a href={site.links.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-line max-md:flex-1 max-md:px-2">Nhắn Zalo</a>
            </div>
          </div>
        </li>
      </ul>
    </>
  );
}
