import type { Metadata } from "next";
import { Be_Vietnam_Pro, Dancing_Script } from "next/font/google";
import { FloatingContacts } from "@/components/layout/floating-contacts";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { site } from "@/data/site";
import "./globals.css";

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

const heading = Dancing_Script({
  variable: "--font-heading",
  subsets: ["latin", "vietnamese"],
  weight: "700",
});

export const metadata: Metadata = {
  title: { default: `${site.name} | Đặt lịch đo tại nhà`, template: `%s | ${site.name}` },
  description:
    "Rèm cầu vồng, rèm tự động, rèm mái che, rèm voan thêu và rèm vintage. Đặt lịch đo tại nhà, cửa hàng tại số 5 Phùng Khắc Khoan, Hai Bà Trưng, Hà Nội.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${body.variable} ${heading.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#noi-dung"
          className="btn btn-wine fixed top-2 left-2 z-50 -translate-y-20 focus:translate-y-0"
        >
          Tới nội dung chính
        </a>
        <Header />
        <main id="noi-dung" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingContacts />
      </body>
    </html>
  );
}
