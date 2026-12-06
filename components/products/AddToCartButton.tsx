"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart";
import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/store/wishlist";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  images: { url: string }[];
  variants: { id: string }[];
};

export function AddToCartButton({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart((state) => state.addItem);
  const { items, toggleItem } = useWishlist();
  const wishlisted = items.some((item) => item.productId === product.id);
  return (
    <div className="mt-8 flex gap-3">
      <div className="flex h-13 items-center rounded-full border border-[#d8c8b2]">
        <button className="grid size-12 place-items-center" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="کاهش تعداد"><Minus size={16} /></button>
        <span className="w-8 text-center text-sm">{quantity}</span>
        <button className="grid size-12 place-items-center" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} aria-label="افزایش تعداد"><Plus size={16} /></button>
      </div>
      <button
        disabled={product.stock < 1}
        onClick={() => addItem({
          productId: product.id,
          variantId: product.variants[0]?.id,
          name: product.name,
          image: product.images[0]?.url ?? "",
          price: product.price,
          quantity,
        })}
        className="flex h-13 flex-1 items-center justify-center gap-3 rounded-full bg-[#183d32] px-5 font-bold text-white disabled:opacity-40"
      >
        <ShoppingBag size={19} /> افزودن به سبد
      </button>
      <button
        onClick={() => toggleItem({
          productId: product.id,
          name: product.name,
          slug: product.slug,
          image: product.images[0]?.url ?? "",
          price: product.price,
        })}
        className={`grid size-13 shrink-0 place-items-center rounded-full border ${wishlisted ? "border-[#c47c5a] text-[#c47c5a]" : "border-[#d8c8b2]"}`}
        aria-label="علاقه‌مندی"
      >
        <Heart size={19} fill={wishlisted ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
