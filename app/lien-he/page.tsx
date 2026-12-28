import type { Metadata } from "next";
import Link from "next/link";
import { StoreMap } from "@/components/contact/store-map";
import { FollowerBadge } from "@/components/ui/follower-badge";
import { PageHead } from "@/components/ui/page-head";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

export const metadata: Metadata = {
  title: "Liên hệ và bản đồ",
  description: `${site.name}, ${site.address}. Điện thoại, Zalo ${site.phoneDisplay}.`,
};

const channels = [
  { label: "Gọi điện", text: site.phoneDisplay, href: site.links.call },
  { label: "Zalo", text: site.phoneDisplay, href: site.links.zalo, external: true },
  { label: "Messenger", text: "Nhắn cho Page", href: site.links.messenger, external: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHead title="Ghé cửa hàng" lead="Đến xem mẫu vải tận tay, hoặc nhắn cho chúng tôi trước khi bạn qua." />
      <div className="bg-cream pb-16 lg:pb-26">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <section aria-labelledby="dia-chi">
            <h2 id="dia-chi" className="text-muted">Địa chỉ</h2>
            <address className="mt-1 text-xl font-semibold text-balance not-italic lg:text-2xl">{vn(site.address)}</address>
            <a href={site.links.maps} target="_blank" rel="noopener noreferrer" className="btn btn-wine mt-5">Chỉ đường</a>
            <dl className="mt-8 border-t border-field/40">
              {channels.map((c) => (
                <div key={c.label} className="grid min-h-14 grid-cols-[7rem_1fr] items-center border-b border-field/40">
                  <dt className="text-muted">{c.label}</dt>
                  <dd>
                    <a
                      href={c.href}
                      {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}
                      className="link"
                    >
                      {vn(c.text)}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <FollowerBadge className="mt-4" />
            <Link href="/dat-lich" className="link flex w-fit">Đặt lịch đo tại nhà</Link>
          </section>
          <StoreMap className="h-96 lg:h-auto lg:min-h-[30rem]" />
        </div>
      </div>
    </>
  );
}
