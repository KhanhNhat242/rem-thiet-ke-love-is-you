import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { findCategory, usesText } from "@/lib/catalog";
import { vn } from "@/lib/text";

/** Ô nền trắng: ảnh lùi vào trong, dưới là loại rèm, tên mẫu, ứng dụng; nút tròn ở góc dưới phải. */
type Props = {
  product: Product;
  /** Nền của ô: trắng trên trang nền kem (mặc định), kem khi đặt trên nền trắng. */
  surface?: "white" | "cream";
};

export function ProductCard({ product, surface = "white" }: Props) {
  // Video có ảnh chờ riêng; thẻ dùng ảnh tĩnh đầu tiên
  const cover = product.media.find((m) => !m.video) ?? product.media[0];
  const category = findCategory(product.category)?.name;
  // Tên mẫu đều bắt đầu bằng tên loại: loại thành nhãn nhỏ, tiêu đề chỉ giữ phần riêng của mẫu
  const own = category && product.name.startsWith(category) ? product.name.slice(category.length).trim() : "";
  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className={`group flex h-full flex-col rounded-card p-2 transition-colors md:p-3 ${surface === "cream" ? "bg-cream hover:bg-line/60" : "bg-white hover:bg-white/70"}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-line">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col px-1 pt-3 pb-0.5 md:px-1.5 md:pt-4 md:pb-1">
        {own ? (
          <>
            <p aria-hidden className="text-xs text-muted md:text-sm">{category}</p>
            <h3 className="mt-0.5 font-semibold text-balance underline-offset-4 group-hover:text-wine group-hover:underline lg:text-lg">
              <span className="sr-only">{category} </span>
              {vn(own.charAt(0).toUpperCase() + own.slice(1))}
            </h3>
          </>
        ) : (
          <h3 className="font-semibold text-balance underline-offset-4 group-hover:text-wine group-hover:underline lg:text-lg">
            {vn(product.name)}
          </h3>
        )}
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          {/* Vị trí dòng giá của mẫu thiết kế; chưa có bảng giá (Q5) nên ghi ứng dụng của mẫu */}
          <p className="text-xs text-muted md:text-sm">{vn(usesText(product))}</p>
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-full bg-violet text-white transition-colors group-hover:bg-wine md:size-11"
          >
            <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2 md:size-5">
              <path d="M5 12h14m-5-5 5 5-5 5" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
