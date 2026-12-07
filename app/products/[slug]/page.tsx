import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { formatToman } from "@/lib/format";
import { prisma } from "@/lib/db";
import { AddToCartButton } from "@/components/products/AddToCartButton";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription ?? product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      brand: true,
      category: true,
      images: { orderBy: { position: "asc" } },
      variants: true,
      attributeValues: { include: { attribute: true } },
    },
  });
  if (!product || !product.isActive) notFound();
  const related = await prisma.product.findMany({
    where: { isActive: true, categoryId: product.categoryId, id: { not: product.id } },
    include: { images: { take: 1 }, variants: { take: 1 } },
    take: 4,
  });
  const discount = product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            sku: product.sku,
            brand: product.brand ? { "@type": "Brand", name: product.brand.name } : undefined,
            image: product.images.map((image) => image.url),
            offers: {
              "@type": "Offer",
              priceCurrency: "IRR",
              price: product.price,
              availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              url: `https://bagdooni.ir/products/${product.slug}`,
            },
          }),
        }}
      />
      <Header />
      <main className="container-shell py-10">
        <nav className="mb-6 text-sm text-[#292824]/55">
          خانه / فروشگاه / {product.category.name} / <span className="text-[#292824]">{product.name}</span>
        </nav>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="grid gap-3">
            {product.images.length ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[#e9e1d3]">
                <Image src={product.images[0].url} alt={product.images[0].alt} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            ) : (
              <div className="grid aspect-[4/5] place-items-center rounded-[6px] bg-[#e9e1d3]">تصویر محصول</div>
            )}
          </div>
          <div className="md:py-6">
            {product.brand && <p className="text-sm text-[#c47c5a]">{product.brand.name}</p>}
            <h1 className="mt-3 text-3xl font-black leading-[1.45] text-[#183d32] md:text-4xl">{product.name}</h1>
            <div className="mt-6 flex items-center gap-4">
              <strong className="text-2xl text-[#183d32]">{formatToman(product.price)}</strong>
              {product.compareAtPrice && <span className="text-[#292824]/40 line-through">{formatToman(product.compareAtPrice)}</span>}
              {discount > 0 && <span className="rounded-full bg-[#c47c5a] px-3 py-1 text-xs text-white">{discount}٪ تخفیف</span>}
            </div>
            <p className={`mt-5 text-sm ${product.stock > 0 ? "text-[#183d32]" : "text-red-700"}`}>
              {product.stock > 0 ? `موجود در انبار · ${product.stock} عدد` : "ناموجود"}
            </p>
            {product.variants.length > 0 && (
              <div className="mt-6">
                <p className="mb-3 text-sm font-bold">رنگ</p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <span key={variant.id} className="rounded-full border border-[#d8c8b2] px-4 py-2 text-sm">{variant.color ?? variant.name}</span>
                  ))}
                </div>
              </div>
            )}
            <AddToCartButton product={product} />
            <div className="mt-8 border-t border-[#d8c8b2] pt-7">
              <h2 className="font-bold">توضیحات محصول</h2>
              <p className="mt-3 leading-8 text-[#292824]/70">{product.description}</p>
            </div>
            {product.attributeValues.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-3 font-bold">مشخصات</h2>
                <dl className="divide-y divide-[#d8c8b2] border-y border-[#d8c8b2]">
                  {product.attributeValues.map(({ id, attribute, value }) => (
                    <div key={id} className="grid grid-cols-2 py-3 text-sm">
                      <dt className="text-[#292824]/55">{attribute.name}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-8 text-3xl font-black text-[#183d32]">محصولات مرتبط</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {related.map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
