"use client";

import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/store/cart";

export function Header() {
  const [open, setOpen] = useState(false);
  const [dynamicLinks, setDynamicLinks] = useState<Array<[string, string]>>([]);
  const count = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  const links = [
    ["صفحه اصلی", "/"],
    ["فروشگاه", "/products"],
    ["کیف زنانه", "/categories/women-bags"],
    ["کیف مردانه", "/categories/men-bags"],
    ["کوله پشتی", "/categories/backpacks"],
    ["تخفیف‌ها", "/products?discount=true"],
  ];
  useEffect(() => {
    fetch("/api/menus/HEADER")
      .then((response) => response.ok ? response.json() : [])
      .then((items: Array<{ label: string; url: string }>) => setDynamicLinks(items.map((item) => [item.label, item.url])))
      .catch(() => setDynamicLinks([]));
  }, []);
  const renderedLinks = dynamicLinks.length ? dynamicLinks : links;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#d8c8b2]/60 bg-[#f6f1e8]/95 backdrop-blur">
        <div className="container-shell flex h-20 items-center gap-5">
          <button className="md:hidden" onClick={() => setOpen(true)} aria-label="باز کردن منو" aria-expanded={open}>
            <Menu size={24} />
          </button>
          <Link href="/" className="text-2xl font-black text-[#183d32]" aria-label="بگ دونی">
            بگ دونی
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {renderedLinks.map(([label, href]) => (
              <Link key={href} href={href} className="transition hover:text-[#c47c5a]">{label}</Link>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-1">
            <Link href="/products" className="grid size-10 place-items-center" aria-label="جستجو"><Search size={20} /></Link>
            <Link href="/account" className="grid size-10 place-items-center" aria-label="حساب کاربری"><UserRound size={20} /></Link>
            <Link href="/wishlist" className="hidden size-10 place-items-center sm:grid" aria-label="علاقه‌مندی‌ها"><Heart size={20} /></Link>
            <Link href="/cart" className="relative grid size-10 place-items-center" aria-label="سبد خرید">
              <ShoppingBag size={20} />
              {count > 0 && <span className="absolute -left-0 -top-0 grid size-5 place-items-center rounded-full bg-[#c47c5a] text-[10px] text-white">{count}</span>}
            </Link>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-[60] p-6 text-white md:hidden" style={{ backgroundColor: "#183d32" }}>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-black">بگ دونی</span>
            <button onClick={() => setOpen(false)} aria-label="بستن منو"><X /></button>
          </div>
          <nav className="mt-10 flex flex-col gap-5 text-lg">
            {renderedLinks.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
