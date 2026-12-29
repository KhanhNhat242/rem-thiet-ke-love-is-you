import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductBrowser, ProductList } from "@/components/product/product-browser";
import { ProductsBanner } from "@/components/product/products-banner";

export const metadata: Metadata = {
  title: "Các mẫu rèm",
  description: "Xem mẫu rèm cầu vồng, rèm tự động, rèm mái che, rèm voan thêu và rèm vintage theo từng loại.",
};

export default function ProductsPage() {
  return (
    <div className="bg-cream pb-16 lg:pb-26">
      <ProductsBanner
        title="Các mẫu rèm"
        lead="Chọn loại rèm bạn quan tâm, xem ảnh rồi đặt lịch để được đo và tư vấn tại nhà."
      />
      <div className="wrap mt-8 lg:mt-12">
        <Suspense fallback={<ProductList />}>
          <ProductBrowser />
        </Suspense>
      </div>
    </div>
  );
}
