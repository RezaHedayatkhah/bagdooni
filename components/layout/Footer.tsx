import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 bg-[#183d32] text-[#f6f1e8]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="text-3xl font-black">بگ دونی</div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/70">فروشگاه تخصصی کیف و اکسسوری برای روزهای پرتکرار و لحظه‌های خاص.</p>
        </div>
        <div>
          <h3 className="mb-4 font-bold">دسترسی سریع</h3>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <Link href="/products">فروشگاه</Link>
            <Link href="/cart">سبد خرید</Link>
            <Link href="/account">حساب کاربری</Link>
            <Link href="/project-overview">معرفی پروژه</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-bold">دسته‌بندی‌ها</h3>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <Link href="/categories/women-bags">کیف زنانه</Link>
            <Link href="/categories/backpacks">کوله پشتی</Link>
            <Link href="/categories/wallets">کیف پول</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-bold">پشتیبانی</h3>
          <p className="text-sm leading-7 text-white/70">پست الکترونیک و تلفن با راه‌اندازی اطلاعات فروشگاه قابل تنظیم است.</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">© بگ دونی؛ همه حقوق محفوظ است</div>
    </footer>
  );
}
