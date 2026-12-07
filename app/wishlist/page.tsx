"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useWishlist } from "@/lib/store/wishlist";
import { useCart } from "@/lib/store/cart";
import { formatToman } from "@/lib/format";

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const addItem = useCart((state) => state.addItem);
  return (
    <>
      <Header />
      <main className="container-shell py-12">
        <h1 className="text-4xl font-black text-[#183d32]">علاقه‌مندی‌ها</h1>
        {items.length === 0 ? (
          <div className="mt-8 rounded-[6px] border border-[#d8c8b2] bg-white py-20 text-center">
            <Heart className="mx-auto text-[#c47c5a]" />
            <p className="mt-4 text-sm text-[#292824]/60">لیست علاقه‌مندی‌های شما خالی است.</p>
            <Link href="/products" className="mt-6 inline-flex h-12 items-center rounded-full bg-[#183d32] px-6 text-sm font-bold text-white">کاوش محصولات</Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {items.map((item) => (
              <article key={item.productId}>
                <Link href={`/products/${item.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[5px] bg-[#e9e1d3]">
                  {item.image && <Image src={item.image} alt={item.name} fill unoptimized sizes="25vw" className="object-cover" />}
                </Link>
                <Link href={`/products/${item.slug}`} className="mt-3 block font-bold">{item.name}</Link>
                <p className="mt-2 text-sm font-bold text-[#183d32]">{formatToman(item.price)}</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => addItem({ productId: item.productId, name: item.name, image: item.image, price: item.price, quantity: 1 })} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#183d32] text-xs font-bold text-white"><ShoppingBag size={15} /> سبد خرید</button>
                  <button onClick={() => removeItem(item.productId)} className="grid size-10 place-items-center rounded-full border border-[#d8c8b2]" aria-label="حذف"><Trash2 size={16} /></button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
