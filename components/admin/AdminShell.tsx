"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";

const groups = [
  { title: "داشبورد", links: [["نمای کلی", "/admin"]] },
  { title: "فروشگاه", links: [["محصولات", "/admin/products"], ["دسته‌ها", "/admin/categories"], ["برندها", "/admin/brands"], ["سفارش‌ها", "/admin/orders"], ["مشتریان", "/admin/customers"], ["موجودی", "/admin/inventory"]] },
  { title: "محتوا", links: [["صفحات", "/admin/pages"], ["وبلاگ", "/admin/blog"], ["کتابخانه رسانه", "/admin/media"]] },
  { title: "نمایش سایت", links: [["ساخت صفحه اصلی", "/admin/homepage"], ["منوها", "/admin/menus"], ["بنرها و تبلیغات", "/admin/banners"]] },
  { title: "تنظیمات", links: [["کوپن‌ها", "/admin/coupons"], ["سئو", "/admin/seo"], ["فروشگاه", "/admin/settings"], ["کاربران", "/admin/users"]] },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f6f1e8]">
      <aside className="fixed right-0 top-0 z-40 hidden h-screen w-64 overflow-y-auto border-l border-[#d8c8b2] bg-[#183d32] px-4 py-6 text-white lg:block">
        <Link href="/admin" className="block px-3 text-2xl font-black">پنل بگ دونی</Link>
        <nav className="mt-8 space-y-6">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="px-3 text-xs text-white/45">{group.title}</p>
              <div className="mt-2 space-y-1">
                {group.links.map(([label, href]) => (
                  <Link key={href} href={href} className="block rounded px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
      <main className="lg:mr-64">
        <div className="flex items-center justify-between border-b border-[#d8c8b2] bg-white px-5 py-3 lg:hidden">
          <Link href="/admin" className="font-black text-[#183d32]">پنل بگ دونی</Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded border border-[#d8c8b2] text-[#183d32]"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={mobileMenuOpen ? "بستن منوی مدیریت" : "باز کردن منوی مدیریت"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav className="max-h-[calc(100vh-64px)] overflow-y-auto bg-[#183d32] px-4 py-5 text-white lg:hidden">
            {groups.map((group) => (
              <div key={group.title} className="mb-5 last:mb-0">
                <p className="px-3 text-xs text-white/55">{group.title}</p>
                <div className="mt-2 space-y-1">
                  {group.links.map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded px-3 py-2 text-sm text-white/85 hover:bg-white/10 hover:text-white"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        )}
        {children}
      </main>
    </div>
  );
}
