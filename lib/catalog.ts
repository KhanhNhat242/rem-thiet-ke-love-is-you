import { categories, type Category, type CategorySlug } from "@/data/categories";
import { products, type Product } from "@/data/products";

export function findCategory(slug: string | null | undefined): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function findProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsIn(slug?: CategorySlug): Product[] {
  return slug ? products.filter((p) => p.category === slug) : products;
}

/** Ưu tiên mẫu cùng loại, thiếu thì bù bằng loại khác cho đủ hàng. */
export function relatedProducts(product: Product, count = 4): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  const same = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, count);
}

/** "Phòng khách, phòng ngủ": chỉ viết hoa chữ đầu câu. */
export const usesText = ({ uses }: Product) =>
  uses.map((u, i) => (i ? u.charAt(0).toLowerCase() + u.slice(1) : u)).join(", ");

export const bookingHref = (slug?: CategorySlug) =>
  slug ? `/dat-lich?loai=${slug}` : "/dat-lich";

export const categoryHref = (slug?: CategorySlug) =>
  slug ? `/san-pham?loai=${slug}` : "/san-pham";
