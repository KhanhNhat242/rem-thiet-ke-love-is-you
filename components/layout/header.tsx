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
  // Trang chủ, khi hero còn nằm dưới header: nền trong suốt / kem mờ hòa vào ảnh, ẩn nút đặt lịch
  const [heroBelow, setHeroBelow] = useState(true);
  // Ở đầu trang: trong suốt hẳn để ảnh hero liền từ mép trên; bắt đầu cuộn mới hiện nền mờ giữ chữ menu rõ
  const [atTop, setAtTop] = useState(true);
  const overHero = segment === null && heroBelow;
  // Menu điện thoại đang mở thì header luôn nền trắng, liền với bảng menu bên dưới
  const solid = !overHero || open;
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const h = headerRef.current?.offsetHeight ?? 0;
      setHeroBelow(hero.getBoundingClientRect().bottom > h);
      setAtTop(window.scrollY < 8);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [segment]);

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

  // Menu điện thoại mở: khóa cuộn trang; màn hình rộng ra tới cỡ có menu ngang thì tự đóng
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = prev;
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-500 motion-reduce:transition-none ${
        solid ? "bg-white" : atTop ? "border-transparent bg-transparent" : "border-transparent bg-cream/75 backdrop-blur-md"
      }`}
    >
      <div className="wrap relative flex h-[calc(var(--header-h)-1px)] items-center gap-6">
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

        {/* Menu luôn nằm giữa chiều ngang màn hình */}
        <nav aria-label="Menu chính" className="hidden md:block">
          <ul className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 gap-7 lg:gap-10">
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

        <div className="ml-auto flex items-center gap-2">
          {/* Trên hero đã có nút đặt lịch lớn: ẩn nút này, cuộn qua hết hero thì hiện lại */}
          <Link
            href="/dat-lich"
            onClick={() => setOpen(false)}
            aria-hidden={overHero || undefined}
            tabIndex={overHero ? -1 : undefined}
            className={`btn btn-wine px-5 transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${
              overHero ? "invisible opacity-0" : "visible opacity-100"
            }`}
          >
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
          className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain bg-white md:hidden"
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
