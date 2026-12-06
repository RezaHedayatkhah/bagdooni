import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; discount?: string; sort?: string; availability?: string; min?: string; max?: string; page?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? "1") || 1);
  const pageSize = 12;
  const minPrice = params.min ? Number(params.min) : undefined;
  const maxPrice = params.max ? Number(params.max) : undefined;
  const orderBy =
    params.sort === "price-asc" ? { price: "asc" as const }
      : params.sort === "price-desc" ? { price: "desc" as const }
      : params.sort === "name" ? { name: "asc" as const }
      : { createdAt: "desc" as const };
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(params.q ? { OR: [{ name: { contains: params.q } }, { description: { contains: params.q } }] } : {}),
      ...(params.category ? { category: { slug: params.category } } : {}),
      ...(params.discount ? { compareAtPrice: { not: null } } : {}),
      ...(params.availability === "in-stock" ? { stock: { gt: 0 } } : {}),
      ...((minPrice !== undefined || maxPrice !== undefined) ? { price: { ...(minPrice !== undefined ? { gte: minPrice } : {}), ...(maxPrice !== undefined ? { lte: maxPrice } : {}) } } : {}),
    },
    include: { images: { orderBy: { position: "asc" }, take: 1 }, variants: { take: 1 } },
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize,
  });
  const total = await prisma.product.count({
    where: {
      isActive: true,
      ...(params.q ? { OR: [{ name: { contains: params.q } }, { description: { contains: params.q } }] } : {}),
      ...(params.category ? { category: { slug: params.category } } : {}),
      ...(params.discount ? { compareAtPrice: { not: null } } : {}),
      ...(params.availability === "in-stock" ? { stock: { gt: 0 } } : {}),
      ...((minPrice !== undefined || maxPrice !== undefined) ? { price: { ...(minPrice !== undefined ? { gte: minPrice } : {}), ...(maxPrice !== undefined ? { lte: maxPrice } : {}) } } : {}),
    },
  });
  const totalPages = Math.ceil(total / pageSize);
  const categories = await prisma.category.findMany({ where: { isActive: true, parentId: null }, orderBy: { name: "asc" } });

  return (
    <>
      <Header />
      <main className="container-shell py-12">
        <div className="mb-8">
          <p className="text-sm text-[#c47c5a]">کلکسیون بگ دونی</p>
          <h1 className="mt-2 text-4xl font-black text-[#183d32]">فروشگاه</h1>
        </div>
        <form className="mb-8 flex flex-wrap gap-3 rounded-[6px] border border-[#d8c8b2] bg-white p-4">
          <input name="q" defaultValue={params.q} placeholder="جستجوی محصول" className="h-11 min-w-52 flex-1 rounded border border-[#d8c8b2] px-4" />
          <select name="category" defaultValue={params.category} className="h-11 rounded border border-[#d8c8b2] bg-white px-4">
            <option value="">همه دسته‌ها</option>
            {categories.map((category) => <option key={category.id} value={category.slug}>{category.name}</option>)}
          </select>
          <select name="sort" defaultValue={params.sort} className="h-11 rounded border border-[#d8c8b2] bg-white px-4">
            <option value="">جدیدترین</option>
            <option value="price-asc">ارزان‌ترین</option>
            <option value="price-desc">گران‌ترین</option>
            <option value="name">نام محصول</option>
          </select>
          <select name="availability" defaultValue={params.availability} className="h-11 rounded border border-[#d8c8b2] bg-white px-4">
            <option value="">همه موجودی‌ها</option>
            <option value="in-stock">فقط موجود</option>
          </select>
          <input name="min" type="number" min="0" defaultValue={params.min} placeholder="حداقل قیمت" className="h-11 w-36 rounded border border-[#d8c8b2] px-4" />
          <input name="max" type="number" min="0" defaultValue={params.max} placeholder="حداکثر قیمت" className="h-11 w-36 rounded border border-[#d8c8b2] px-4" />
          <button className="h-11 rounded bg-[#183d32] px-6 font-bold text-white">جستجو</button>
        </form>
        {products.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="rounded-[6px] border border-[#d8c8b2] bg-white py-20 text-center">
            <h2 className="text-xl font-bold">محصولی پیدا نشد</h2>
            <p className="mt-3 text-sm text-[#292824]/60">فیلترهای جستجو را تغییر دهید.</p>
          </div>
        )}
        {totalPages > 1 && (
          <nav className="mt-10 flex justify-center gap-2" aria-label="صفحه‌بندی">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
              <a
                key={pageNumber}
                href={`/products?${new URLSearchParams({ ...params, page: String(pageNumber) }).toString()}`}
                className={`grid size-10 place-items-center rounded-full text-sm ${pageNumber === page ? "bg-[#183d32] text-white" : "border border-[#d8c8b2] bg-white"}`}
              >
                {new Intl.NumberFormat("fa-IR").format(pageNumber)}
              </a>
            ))}
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
