import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { SectionHead } from "@/components/ui/section-head";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { bookingHref, categoryHref, findCategory, findProduct, relatedProducts, usesText } from "@/lib/catalog";
import { vn } from "@/lib/text";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/san-pham/[slug]">): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return { title: "Không tìm thấy mẫu rèm" };
  return {
    title: product.name,
    description: `${product.name}, gợi ý cho ${product.uses.join(", ").toLowerCase()}. Đặt lịch đo tại nhà cùng ${site.name}.`,
  };
}

export default async function ProductPage({ params }: PageProps<"/san-pham/[slug]">) {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  const category = findCategory(product.category);

  return (
    <>
      <div className="bg-cream pt-5 pb-16 lg:pt-8 lg:pb-26">
        <div className="wrap">
        <nav aria-label="Đường dẫn" className="mb-5 text-muted lg:mb-7">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/san-pham" className="inline-flex min-h-11 items-center hover:text-wine">Sản phẩm</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={categoryHref(product.category)} className="inline-flex min-h-11 items-center hover:text-wine">
                {category?.name}
              </Link>
            </li>
          </ol>
        </nav>
        <div className="grid gap-9 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-12">
          <ProductGallery key={product.slug} media={product.media} />
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <h1 className="title">{vn(product.name)}</h1>
            <p className="mt-2 text-muted">{vn("Mẫu tham khảo")}</p>
            <dl className="mt-6 border-t border-field/40">
              <div className="grid gap-x-6 gap-y-1 border-b border-field/40 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold">Chất liệu</dt>
                {/* TẠM Q5: khách chưa cung cấp chất liệu */}
                <dd className="text-muted">{vn(product.material ?? "Liên hệ để được tư vấn chất liệu")}</dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 border-b border-field/40 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold">Ứng dụng</dt>
                <dd className="text-muted">{vn(usesText(product))}</dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 border-b border-field/40 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold">Giá</dt>
                {/* TẠM Q5: chưa có bảng giá */}
                <dd className="text-muted">{vn("Liên hệ báo giá")}</dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={bookingHref(product.category)} className="btn btn-wine max-sm:w-full">Đặt lịch đo tại nhà</Link>
              <a href={site.links.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-line max-sm:w-full">
                Nhắn Zalo
              </a>
            </div>
            <p className="mt-5 text-muted">
              {vn("Bạn để lại địa chỉ và ngày rảnh, cửa hàng liên hệ xác nhận lịch rồi mới đến đo.")}
            </p>
          </div>
        </div>
        </div>
      </div>
      <section className="sec bg-cream">
        <div className="wrap">
          <SectionHead title="Mẫu tham khảo khác" action={<Link href="/san-pham" className="link">Xem tất cả mẫu</Link>} />
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-7 md:gap-6">
            {relatedProducts(product).map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
