"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/store/cart";
import { formatToman } from "@/lib/format";

export default function CartPage() {
  const { items, setQuantity, removeItem } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Header />
      <main className="container-shell py-12">
        <h1 className="text-4xl font-black text-[#183d32]">سبد خرید</h1>
        {items.length === 0 ? (
          <div className="mt-10 rounded-[6px] border border-[#d8c8b2] bg-white py-20 text-center">
            <h2 className="text-xl font-bold">سبد خرید شما خالی است</h2>
            <Link href="/products" className="mt-6 inline-flex h-12 items-center rounded-full bg-[#183d32] px-6 text-sm font-bold text-white">مشاهده محصولات</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="divide-y divide-[#d8c8b2] border-y border-[#d8c8b2]">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId ?? ""}`} className="grid grid-cols-[88px_1fr] gap-4 py-5 sm:grid-cols-[120px_1fr_auto]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-[#e9e1d3]">
                    {item.image && <Image src={item.image} alt={item.name} fill unoptimized sizes="120px" className="object-cover" />}
                  </div>
                  <div>
                    <Link href={`/products/${item.productId}`} className="font-bold">{item.name}</Link>
                    <p className="mt-3 font-bold text-[#183d32]">{formatToman(item.price)}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <button onClick={() => setQuantity(item.productId, item.quantity - 1, item.variantId)} className="grid size-8 place-items-center rounded-full border border-[#d8c8b2]" aria-label="کاهش تعداد"><Minus size={14} /></button>
                      <span className="w-7 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => setQuantity(item.productId, item.quantity + 1, item.variantId)} className="grid size-8 place-items-center rounded-full border border-[#d8c8b2]" aria-label="افزایش تعداد"><Plus size={14} /></button>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.productId, item.variantId)} className="grid size-10 place-items-center justify-self-end text-[#292824]/50" aria-label="حذف از سبد"><Trash2 size={18} /></button>
                </div>
              ))}
            </div>
            <aside className="h-fit rounded-[6px] border border-[#d8c8b2] bg-white p-6">
              <h2 className="font-bold">خلاصه سفارش</h2>
              <div className="mt-5 flex justify-between border-b border-[#d8c8b2] pb-5 text-sm">
                <span>جمع جزء</span><strong>{formatToman(subtotal)}</strong>
              </div>
              <div className="mt-5 flex justify-between text-lg font-bold text-[#183d32]">
                <span>مبلغ قابل پرداخت</span><strong>{formatToman(subtotal)}</strong>
              </div>
              <Link href="/checkout" className="mt-6 flex h-13 items-center justify-center rounded-full bg-[#183d32] font-bold text-white">ادامه فرایند خرید</Link>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
