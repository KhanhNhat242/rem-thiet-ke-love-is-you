import Image from "next/image";
import { StoreMap } from "@/components/contact/store-map";
import { FollowerBadge } from "@/components/ui/follower-badge";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

export function Store() {
  return (
    <section aria-labelledby="cua-hang" className="sec-store bg-cream">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-5">
            <Image
              src="/images/logo-love-is-you.webp"
              alt=""
              width={852}
              height={883}
              sizes="120px"
              className="h-24 w-auto"
            />
            <h2 id="cua-hang" className="text-xl font-semibold lg:text-2xl">{vn(site.name)}</h2>
          </div>
          <address className="mt-6 w-full border-t border-field/40 pt-5 text-lg not-italic">
            <p>{vn(site.address)}</p>
            <a href={site.links.call} className="link">{vn(site.phoneDisplay)}</a>
          </address>
          <FollowerBadge />
          <a href={site.links.maps} target="_blank" rel="noopener noreferrer" className="btn btn-wine mt-5">
            Chỉ đường
          </a>
        </div>
        <StoreMap className="h-72 md:h-96 lg:h-[26rem]" />
      </div>
    </section>
  );
}
