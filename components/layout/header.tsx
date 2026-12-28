"use client";

import Image from "next/image";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { navItems, site } from "@/data/site";

export function Header() {
  const segment = useSelectedLayoutSegment();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => href === `/${segment ?? ""}`;

  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b bg-white">
      <div className="wrap flex h-[calc(var(--header-h)-1px)] items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="shrink-0">
          <Image
            src="/images/logo-love-is-you.webp"
            alt={`${site.name}, trang chủ`}
            width={852}
            height={883}
            sizes="(min-width: 1600px) 5vw, 80px"
            loading="eager"
            className="h-[3.6rem] w-auto lg:h-[4.6rem]"
          />
        </Link>

        <nav aria-label="Menu chính" className="hidden md:block">
          <ul className="flex gap-7 lg:gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center border-b-2 border-transparent font-medium whitespace-nowrap transition-colors hover:text-wine aria-[current]:border-wine aria-[current]:text-wine"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/dat-lich" onClick={() => setOpen(false)} className="btn btn-wine px-5">
            Đặt lịch đo
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-di-dong"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            className="grid size-11 place-items-center md:hidden"
          >
            {open ? <CloseIcon className="size-7" /> : <MenuIcon className="size-7" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-di-dong"
          aria-label="Menu chính"
          className="absolute inset-x-0 top-full border-b bg-white md:hidden"
        >
          <ul className="wrap py-3">
            {navItems.map((item) => (
              <li key={item.href} className="border-b last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-13 items-center text-lg font-medium aria-[current]:text-wine"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
