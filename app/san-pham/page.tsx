import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductBrowser, ProductList } from "@/components/product/product-browser";
import { PageHead } from "@/components/ui/page-head";

export const metadata: Metadata = {
  title: "Các mẫu rèm",
  description: "Xem mẫu rèm cầu vồng, rèm tự động, rèm mái che, rèm voan thêu và rèm vintage theo từng loại.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHead
        title="Các mẫu rèm"
        lead="Chọn loại rèm bạn quan tâm, xem ảnh rồi đặt lịch để được đo và tư vấn tại nhà."
      />
      <div className="bg-cream pb-16 lg:pb-26">
        <div className="wrap">
          <Suspense fallback={<ProductList />}>
            <ProductBrowser />
          </Suspense>
        </div>
      </div>
    </>
  );
}
