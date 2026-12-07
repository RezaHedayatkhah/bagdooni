"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { formatToman } from "@/lib/format";
import { useCart } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";

export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  images: { url: string; alt: string }[];
  variants: { id: string }[];
};

export function ProductCard({ product }: { product: ProductCardData }) {
  const addItem = useCart((state) => state.addItem);
  const { items, toggleItem } = useWishlist();
  const wishlisted = items.some((item) => item.productId === product.id);
  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-[#e9e1d3]">
        <Link href={`/products/${product.slug}`} aria-label={`مشاهده ${product.name}`} className="absolute inset-0 cursor-pointer">
          {product.images[0] ? (
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt}
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid h-full place-items-center text-sm text-[#183d32]/50">تصویر محصول</div>
          )}
          {discount > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-[#c47c5a] px-3 py-1 text-xs text-white">
              {discount}٪ تخفیف
            </span>
          )}
        </Link>
        <button
          onClick={() =>
            toggleItem({
              productId: product.id,
              name: product.name,
              slug: product.slug,
              image: product.images[0]?.url ?? "",
              price: product.price,
            })
          }
          className={`absolute left-3 top-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-white/90 transition-colors hover:text-[#c47c5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183d32] ${wishlisted ? "text-[#c47c5a]" : "text-[#183d32]"}`}
          aria-label={`افزودن ${product.name} به علاقه‌مندی‌ها`}
        >
          <Heart size={17} />
        </button>
      </div>
      <div className="pt-4">
        <Link href={`/products/${product.slug}`} className="font-medium leading-7 transition hover:text-[#c47c5a]">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center justify-between gap-2">
          <div>
            <p className="font-bold text-[#183d32]">{formatToman(product.price)}</p>
            {product.compareAtPrice && (
              <p className="mt-1 text-xs text-[#292824]/45 line-through">{formatToman(product.compareAtPrice)}</p>
            )}
          </div>
          <button
            disabled={product.stock < 1}
            onClick={() =>
              addItem({
                productId: product.id,
                variantId: product.variants[0]?.id,
                name: product.name,
                image: product.images[0]?.url ?? "",
                price: product.price,
                quantity: 1,
              })
            }
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#183d32] text-white transition-colors hover:bg-[#245543] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183d32] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={`افزودن ${product.name} به سبد`}
          >
            <ShoppingBag size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}
