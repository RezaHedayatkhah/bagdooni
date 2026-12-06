import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { prisma } from "@/lib/db";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  return category ? { title: category.name, description: category.description ?? `${category.name} در بگ دونی` } : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        where: { isActive: true },
        include: { images: { orderBy: { position: "asc" }, take: 1 }, variants: { take: 1 } },
      },
    },
  });
  if (!category) notFound();

  return (
    <>
      <Header />
      <main className="container-shell py-12">
        <p className="text-sm text-[#c47c5a]">دسته‌بندی بگ دونی</p>
        <h1 className="mt-2 text-4xl font-black text-[#183d32]">{category.name}</h1>
        {category.description && <p className="mt-4 max-w-2xl leading-8 text-[#292824]/65">{category.description}</p>}
        <p className="mt-6 text-sm text-[#292824]/55">{category.products.length} محصول</p>
        {category.products.length ? (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {category.products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="mt-8 rounded-[6px] border border-[#d8c8b2] bg-white py-16 text-center">هنوز محصولی در این دسته‌بندی ثبت نشده است.</div>
        )}
      </main>
      <Footer />
    </>
  );
}
