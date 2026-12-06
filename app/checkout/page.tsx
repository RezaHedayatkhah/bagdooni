"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/store/cart";
import { formatToman } from "@/lib/format";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCart((state) => state.items);
  const clear = useCart((state) => state.clear);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: form.get("customerName"),
        customerPhone: form.get("customerPhone"),
        postalCode: form.get("postalCode"),
        shippingAddress: form.get("shippingAddress"),
        notes: form.get("notes"),
        couponCode,
        items: items.map(({ productId, variantId, quantity }) => ({ productId, variantId, quantity })),
      }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error ?? "ثبت سفارش ناموفق بود");
      return;
    }
    clear();
    router.push(`/checkout/success?order=${encodeURIComponent(data.orderNumber)}`);
  }

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="container-shell py-20 text-center">
          <h1 className="text-3xl font-black text-[#183d32]">سبد خرید خالی است</h1>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container-shell py-12">
        <h1 className="text-4xl font-black text-[#183d32]">تکمیل سفارش</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <form id="checkout-form" onSubmit={submit} className="grid gap-5 rounded-[6px] border border-[#d8c8b2] bg-white p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold">نام و نام خانوادگی
                <input name="customerName" required minLength={2} className="mt-2 h-12 w-full rounded border border-[#d8c8b2] px-4 font-normal" />
              </label>
              <label className="text-sm font-bold">شماره موبایل
                <input name="customerPhone" required pattern="09[0-9]{9}" className="mt-2 h-12 w-full rounded border border-[#d8c8b2] px-4 font-normal" />
              </label>
              <label className="text-sm font-bold">کد پستی
                <input name="postalCode" required pattern="[0-9]{10}" className="mt-2 h-12 w-full rounded border border-[#d8c8b2] px-4 font-normal" />
              </label>
              <label className="text-sm font-bold">روش پرداخت
                <select className="mt-2 h-12 w-full rounded border border-[#d8c8b2] bg-white px-4 font-normal"><option>پرداخت آزمایشی (فعلاً فعال نیست)</option></select>
              </label>
            </div>
            <label className="text-sm font-bold">نشانی ارسال
              <textarea name="shippingAddress" required minLength={10} rows={3} className="mt-2 w-full rounded border border-[#d8c8b2] p-4 font-normal" />
            </label>
            <label className="text-sm font-bold">توضیحات سفارش
              <textarea name="notes" rows={3} className="mt-2 w-full rounded border border-[#d8c8b2] p-4 font-normal" />
            </label>
            {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          </form>
          <aside className="h-fit rounded-[6px] border border-[#d8c8b2] bg-white p-6">
            <h2 className="font-bold">خلاصه سفارش</h2>
            <label className="mt-5 block text-xs font-bold">کد تخفیف
              <input value={couponCode} onChange={(event) => setCouponCode(event.target.value)} placeholder="اختیاری" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3 font-normal" />
            </label>
            <div className="mt-5 space-y-3 text-sm">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId ?? ""}`} className="flex justify-between gap-4">
                  <span>{item.name} × {item.quantity}</span><span>{formatToman(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-between border-t border-[#d8c8b2] pt-5 font-bold text-[#183d32]">
              <span>جمع کل</span><strong>{formatToman(subtotal)}</strong>
            </div>
            <button form="checkout-form" type="submit" disabled={loading} className="mt-6 h-13 w-full rounded-full bg-[#183d32] font-bold text-white disabled:opacity-50">
              {loading ? "در حال ثبت..." : "ثبت سفارش آزمایشی"}
            </button>
            <p className="mt-3 text-xs leading-6 text-[#292824]/55">پرداخت واقعی هنوز فعال نیست و هیچ مبلغی دریافت نمی‌شود.</p>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
