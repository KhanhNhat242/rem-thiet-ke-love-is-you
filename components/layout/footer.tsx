import Link from "next/link";
import { categories } from "@/data/categories";
import { navItems, site } from "@/data/site";
import { categoryHref } from "@/lib/catalog";
import { vn } from "@/lib/text";

const linkClass =
  "inline-flex min-h-11 items-center underline-offset-4 hover:underline md:min-h-9";

export function Footer() {
  return (
    <footer className="on-violet bg-violet text-cream">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-9 pt-12 pb-20 md:grid-cols-[1.6fr_1fr_1fr_1.5fr] lg:py-16">
        <div className="col-span-2 md:col-span-1">
          <p className="title text-white">Love is You</p>
          <p className="mt-2 text-on-violet">{vn(site.name)}</p>
        </div>
        <nav aria-label="Các trang">
          <h2 className="mb-2 font-semibold text-white">Các trang</h2>
          <ul>
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkClass}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Loại rèm">
          <h2 className="mb-2 font-semibold text-white">Loại rèm</h2>
          <ul>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={categoryHref(c.slug)} className={linkClass}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-2 md:col-span-1">
          <h2 className="mb-2 font-semibold text-white">Liên hệ</h2>
          <address className="not-italic">
            <p className="py-1.5">{vn(site.address)}</p>
            <a href={site.links.call} className={linkClass}>{vn(site.phoneDisplay)}</a>
            <br />
            <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Facebook
            </a>
          </address>
        </div>
      </div>
    </footer>
  );
}
