import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { categories } from "@/data/categories";
import { categoryHref } from "@/lib/catalog";
import { vn } from "@/lib/text";

// Hai loại nổi bật trên Page đứng đầu và rộng hơn.
const panels = [...categories].sort((a, b) => Number(b.featured) - Number(a.featured));

/** Năm tấm rèm treo dưới một thanh ray. */
export function CategoryShowcase() {
  return (
    <section className="sec bg-cream">
      <div className="wrap">
        <SectionHead
          title="Chọn rèm theo loại"
          action={<Link href="/san-pham" className="link">Xem tất cả mẫu</Link>}
        />
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 border-t-[5px] border-violet md:grid-cols-6 lg:grid-cols-[1.45fr_1.45fr_1fr_1fr_1fr]">
          {panels.map((c, i) => (
            <li
              key={c.slug}
              className={`lg:col-span-1 ${i === 0 ? "col-span-2" : ""} ${c.featured ? "md:col-span-3" : "md:col-span-2"}`}
            >
              <Link href={categoryHref(c.slug)} className="group block">
                <Reveal
                  delay={i * 110}
                  className={`relative overflow-hidden rounded-b-card md:aspect-auto md:h-96 lg:h-[31rem] ${i === 0 ? "aspect-[4/3]" : "aspect-[3/4]"}`}
                >
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes={
                      c.featured
                        ? `(min-width: 1024px) 26vw, (min-width: 768px) 50vw, ${i === 0 ? "100vw" : "50vw"}`
                        : "(min-width: 1024px) 40vw, (min-width: 768px) 60vw, 80vw"
                    }
                    className="object-cover"
                  />
                </Reveal>
                <h3 className="mt-4 text-lg font-semibold underline-offset-4 group-hover:text-wine group-hover:underline lg:text-xl">
                  {vn(c.name)}
                </h3>
                <p className="mt-1 pr-2 text-muted">{vn(c.summary)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
