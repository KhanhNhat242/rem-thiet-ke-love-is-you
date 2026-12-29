import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { SectionHead } from "@/components/ui/section-head";
import { featuredProducts } from "@/lib/catalog";
import { vn } from "@/lib/text";

/** Luôn đúng 2 hàng: điện thoại 2 cột (4 mẫu), máy tính bảng 3 cột (6 mẫu), máy tính 4 cột (8 mẫu). */
const visibility = (i: number) => (i >= 6 ? "hidden lg:block" : i >= 4 ? "hidden md:block" : "");

/** Mẫu nổi bật: hai hàng thẻ mẫu rèm ngay dưới khối năm loại rèm. */
export function FeaturedProducts() {
  const list = featuredProducts(8);
  return (
    <section className="sec bg-white">
      <div className="wrap">
        <SectionHead
          title="Mẫu rèm nổi bật"
          action={<Link href="/san-pham" className="link">Xem tất cả mẫu</Link>}
        />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:gap-6">
          {list.map((p, i) => (
            <li key={p.slug} className={visibility(i)}>
              <ProductCard product={p} surface="cream" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
