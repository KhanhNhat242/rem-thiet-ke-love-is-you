import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { usesText } from "@/lib/catalog";
import { vn } from "@/lib/text";

export function ProductCard({ product }: { product: Product }) {
  // Video có ảnh chờ riêng; thẻ dùng ảnh tĩnh đầu tiên
  const cover = product.media.find((m) => !m.video) ?? product.media[0];
  return (
    <Link href={`/san-pham/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-line">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-3 font-semibold text-balance underline-offset-4 group-hover:text-wine group-hover:underline lg:text-lg">
        {vn(product.name)}
      </h3>
      <p className="mt-0.5 text-sm text-muted">{vn(usesText(product))}</p>
    </Link>
  );
}
