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

/**
 * Mẫu nổi bật ở trang chủ: mẫu của các loại `featured` (voan thêu, vintage theo phiếu), xếp xen kẽ từng loại.
 * TẠM Q11: khách chưa chọn mẫu nổi bật cụ thể.
 */
export function featuredProducts(count = 8): Product[] {
  const groups = categories.filter((c) => c.featured).map((c) => productsIn(c.slug));
  const longest = Math.max(0, ...groups.map((g) => g.length));
  const mixed = Array.from({ length: longest }, (_, i) => groups.flatMap((g) => (g[i] ? [g[i]] : []))).flat();
  return mixed.slice(0, count);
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

/** Số mẫu tối đa mỗi trang ở `/san-pham`. */
export const PAGE_SIZE = 9;

export const pageCount = (total: number) => Math.max(1, Math.ceil(total / PAGE_SIZE));

/** Đọc `?trang=` thành số trang hợp lệ (1 → số trang); sai thì về trang 1. */
export function parsePage(raw: string | null | undefined, total: number): number {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 ? Math.min(n, pageCount(total)) : 1;
}

export const listHref = (slug: CategorySlug | undefined, page: number) => {
  const params = new URLSearchParams();
  if (slug) params.set("loai", slug);
  if (page > 1) params.set("trang", String(page));
  const q = params.toString();
  return q ? `/san-pham?${q}` : "/san-pham";
};
