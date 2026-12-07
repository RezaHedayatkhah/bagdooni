import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, PackageCheck, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { prisma } from "@/lib/db";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { connection } from "next/server";

export const instant = false;

export default async function Home() {
  await connection();
  const [featured, categories, newArrivals, homepage, banners] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, isFeatured: true },
      include: { images: { orderBy: { position: "asc" }, take: 1 }, variants: { take: 1 } },
      take: 8,
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ where: { isActive: true, parentId: null }, take: 6 }),
    prisma.product.findMany({
      where: { isActive: true },
      include: { images: { orderBy: { position: "asc" }, take: 1 }, variants: { take: 1 } },
      take: 4,
      orderBy: { createdAt: "desc" },
    }),
    prisma.homepageConfiguration.findFirst({
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      include: { sections: { where: { isEnabled: true }, orderBy: { position: "asc" } } },
    }),
    prisma.banner.findMany({
      where: {
        isActive: true,
        placement: { in: ["HOMEPAGE_HERO", "HOMEPAGE_PROMOTION"] },
        AND: [
          { OR: [{ startAt: null }, { startAt: { lte: new Date() } }] },
          { OR: [{ endAt: null }, { endAt: { gte: new Date() } }] },
        ],
      },
      orderBy: { priority: "desc" },
      take: 4,
    }),
  ]);
  const hero = homepage?.sections.find((section) => section.type === "HERO");
  const promotion = homepage?.sections.find((section) => section.type === "PROMOTION");
  const campaignBanner = banners.find((banner) => banner.placement === "HOMEPAGE_PROMOTION");

  return (
    <>
      <Header />
      <main>
        <section className="container-shell grid min-h-[620px] items-center gap-8 py-10 md:grid-cols-[0.92fr_1.08fr]">
          <div className="relative z-10 py-10">
            <span className="mb-6 inline-flex rounded-full border border-[#c47c5a]/30 px-4 py-2 text-xs text-[#c47c5a]">مجموعه پاییز و زمستان</span>
            <h1 className="max-w-xl text-5xl font-black leading-[1.25] text-[#183d32] md:text-7xl">
              {hero?.title ?? <>استایل تو،<br />امضای تو</>}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-9 text-[#292824]/70">
              {hero?.description ?? "از کیف‌های روزمره تا انتخاب‌های خاص برای استایل‌های متفاوت، کیف مورد علاقه‌ات را در بگ دونی پیدا کن."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={hero?.ctaUrl ?? "/products"} className="inline-flex h-13 cursor-pointer items-center gap-3 rounded-full bg-[#183d32] px-7 font-bold text-white transition-colors hover:bg-[#245543] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183d32]">
                {hero?.ctaText ?? "مشاهده محصولات"} <ArrowLeft size={18} />
              </Link>
              <Link href="/#categories" className="inline-flex h-13 cursor-pointer items-center rounded-full border border-[#183d32]/20 px-7 font-bold text-[#183d32] transition-colors hover:border-[#183d32] hover:bg-[#183d32]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183d32]">دسته‌بندی‌ها</Link>
            </div>
          </div>
          <div className="relative h-[500px] overflow-hidden rounded-[10px] bg-[#d8c8b2] md:h-[560px]">
            <Image
              src={hero?.image ?? "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1400&q=90"}
              alt="کیف زنانه مد روز"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
            <div className="absolute bottom-5 right-5 rounded-[6px] bg-[#f6f1e8]/95 px-5 py-4 text-sm">
              <span className="block text-xs text-[#292824]/55">انتخاب‌های فصل</span>
              <strong className="mt-1 block text-[#183d32]">طرح‌های مینیمال</strong>
            </div>
          </div>
        </section>

        <section id="categories" className="py-20">
          <div className="container-shell">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="mb-2 text-sm text-[#c47c5a]">برای هر لحظه و استایل</p>
                <h2 className="text-3xl font-black text-[#183d32] md:text-4xl">دسته‌بندی‌های محبوب</h2>
              </div>
              <Link href="/products" className="hidden cursor-pointer text-sm underline underline-offset-8 transition-colors hover:text-[#c47c5a] md:block">همه محصولات</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {categories.map((category, index) => (
                <Link key={category.id} href={`/categories/${category.slug}`} className="group">
                  <div className={`relative overflow-hidden rounded-[5px] bg-[#d8c8b2] ${index % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
                    <Image
                      src={category.image || ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62","https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d","https://images.unsplash.com/photo-1590874103328-eac38a683ce7","https://images.unsplash.com/photo-1584917865442-de89df76afd3","https://images.unsplash.com/photo-1548036328-c9fa89d128fa","https://images.unsplash.com/photo-1554342872-034a06541bad"][index]}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 16vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 text-sm font-bold md:text-base">{category.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="container-shell">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="text-3xl font-black text-[#183d32]">پیشنهادهای منتخب</h2>
              <Link href="/products" className="cursor-pointer text-sm underline underline-offset-8 transition-colors hover:text-[#c47c5a]">مشاهده همه</Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
              {featured.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </section>

        <section className="container-shell py-20">
          <div className="grid overflow-hidden rounded-[8px] bg-[#183d32] md:grid-cols-2">
            <div className="flex min-h-[380px] flex-col justify-center p-8 text-white md:p-14">
              <p className="mb-4 text-sm text-[#d8c8b2]">انتخاب‌های کوتاه و هوشمندانه</p>
              <h2 className="text-4xl font-black leading-[1.35]">{promotion?.title ?? campaignBanner?.title ?? "برای استایل‌های خاص، انتخاب‌های خاص داریم."}</h2>
              <Link href={promotion?.ctaUrl ?? campaignBanner?.ctaUrl ?? "/products?discount=true"} className="mt-8 inline-flex h-12 w-fit cursor-pointer items-center rounded-full bg-[#c47c5a] px-6 text-sm font-bold text-white transition-colors hover:bg-[#a85f42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{promotion?.ctaText ?? campaignBanner?.ctaText ?? "مشاهده پیشنهادها"}</Link>
            </div>
            <div className="relative min-h-[380px]">
              <Image src={promotion?.image ?? campaignBanner?.desktopImage ?? "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85"} alt="کلکسیون مجلسی بگ دونی" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>

        <section className="bg-[#eae1d2] py-16">
          <div className="container-shell">
            <h2 className="mb-10 text-center text-3xl font-black text-[#183d32]">چرا بگ دونی؟</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [ShieldCheck, "انتخاب مطمئن", "مشاهده مشخصات و تنوع محصولات"],
                [PackageCheck, "تنوع مدل‌ها", "گزینه‌های مختلف برای همه استایل‌ها"],
                [Truck, "پیگیری ارسال", "اطلاع‌رسانی وضعیت سفارش"],
                [RefreshCw, "خرید ساده", "فرآیند کوتاه و شفاف سفارش"],
              ].map(([Icon, title, text]) => {
                const TrustIcon = Icon as typeof ShieldCheck;
                return (
                  <div key={String(title)} className="rounded-[6px] border border-[#183d32]/10 bg-[#f6f1e8] p-6">
                    <TrustIcon className="text-[#c47c5a]" size={28} />
                    <h3 className="mt-5 font-bold">{String(title)}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#292824]/60">{String(text)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="container-shell py-20">
          <div className="mb-8">
            <p className="mb-2 text-sm text-[#c47c5a]">جدید وارد شده‌اند</p>
            <h2 className="text-3xl font-black text-[#183d32]">تازه‌ها</h2>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
        <section className="border-y border-[#d8c8b2] bg-[#f6f1e8] py-14">
          <div className="container-shell flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm text-[#c47c5a]">خبرنامه بگ دونی</p>
              <h2 className="mt-2 text-2xl font-black text-[#183d32]">از مجموعه‌ها و پیشنهادهای تازه باخبر شوید</h2>
            </div>
            <NewsletterForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
