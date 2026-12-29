import Link from "next/link";
import { CategoryCarousel } from "@/components/home/category-carousel";
import { SectionHead } from "@/components/ui/section-head";
import { categories } from "@/data/categories";

// Hai loại nổi bật trên Page đứng đầu.
const panels = [...categories].sort((a, b) => Number(b.featured) - Number(a.featured));

/** Năm loại rèm: ảnh lớn kèm chữ, dải ảnh nhỏ trượt dần vào khi cuộn. */
export function CategoryShowcase() {
  return (
    <section className="overflow-x-clip bg-cream">
      <CategoryCarousel
        items={panels}
        head={
          <SectionHead
            title="Chọn rèm theo loại"
            action={<Link href="/san-pham" className="link">Xem tất cả mẫu</Link>}
          />
        }
      />
    </section>
  );
}
