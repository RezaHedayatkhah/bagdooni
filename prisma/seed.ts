import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL?.replace(/^file:/, "") || "prisma/dev.db",
});
const prisma = new PrismaClient({ adapter });

const categories = [
  ["کیف زنانه", "women-bags", "کیف‌های روزمره، اداری و مجلسی برای استایل‌های متفاوت"],
  ["کیف دستی", "handbags", "کیف‌های دستی ظریف و کاربردی"],
  ["کیف دوشی", "shoulder-bags", "کیف‌های سبک و راحت برای استفاده روزانه"],
  ["کیف مجلسی", "evening-bags", "انتخاب‌های شیک برای مراسم و مهمانی"],
  ["کیف اداری", "office-bags", "کیف‌های منظم و حرفه‌ای برای محل کار"],
  ["کوله پشتی", "backpacks", "کوله‌های شهری، لپ‌تاپی و روزمره"],
  ["کیف مدرسه", "school-bags", "کیف‌های مقاوم و کاربردی برای دانش‌آموزان"],
  ["کیف پول", "wallets", "کیف پول‌های ظریف و سازماندهی‌شده"],
  ["کیف مردانه", "men-bags", "کیف‌های کاربردی و مینیمال برای مردان"],
  ["کیف مسافرتی و چمدان", "travel-bags", "همراه مطمئن سفرهای کوتاه و طولانی"],
  ["کیف کمری و کراس‌بادی", "crossbody-bags", "انتخاب سبک و آزاد برای استفاده روزانه"],
  ["اکسسوری کیف", "bag-accessories", "زیپ، آویز، آرگانایزر و متعلقات کیف"],
] as const;

const bagImages = [
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
  "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
  "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d",
  "https://images.unsplash.com/photo-1590874103328-eac38a683ce7",
];

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@bagdooni.ir" },
    update: {},
    create: {
      name: "مدیر فروشگاه",
      email: "admin@bagdooni.ir",
      phone: "09000000000",
      passwordHash: await bcrypt.hash("Bagdooni@123", 12),
      role: "ADMIN",
    },
  });

  const createdCategories = new Map<string, string>();
  for (const [name, slug, description] of categories) {
    const category = await prisma.category.upsert({
      where: { slug },
      update: { name, description },
      create: { name, slug, description },
    });
    createdCategories.set(slug, category.id);
  }

  const brands = [
    ["بگ دونی", "bagdooni"],
    ["آرمانا", "armana"],
    ["نوآ", "noa"],
    ["دیارا", "diara"],
  ] as const;
  const createdBrands = new Map<string, string>();
  for (const [name, slug] of brands) {
    const brand = await prisma.brand.upsert({
      where: { slug },
      update: { name },
      create: { name, slug },
    });
    createdBrands.set(slug, brand.id);
  }

  const attributes = await Promise.all([
    prisma.productAttribute.upsert({ where: { slug: "body-material" }, update: {}, create: { name: "جنس بدنه", slug: "body-material" } }),
    prisma.productAttribute.upsert({ where: { slug: "lining-material" }, update: {}, create: { name: "جنس آستر", slug: "lining-material" } }),
    prisma.productAttribute.upsert({ where: { slug: "closure-type" }, update: {}, create: { name: "نوع بسته شدن", slug: "closure-type" } }),
  ]);

  const products = [
    ["کیف دوشی زنانه مدل مینیمال", "minimal-shoulder-bag", "shoulder-bags", "armana", 2890000, 3290000, "سبز زیتونی", "چرم مصنوعی"],
    ["کیف دستی زنانه چرم طبیعی", "leather-handbag", "handbags", "bagdooni", 4650000, null, "قهوه‌ای", "چرم طبیعی"],
    ["کیف مجلسی زنانه زرشکی", "burgundy-evening-bag", "evening-bags", "diara", 2380000, 2690000, "زرشکی", "ساتن"],
    ["کیف اداری زنانه آراما", "women-office-bag", "office-bags", "armana", 3490000, null, "مشکی", "پلی‌استر"],
    ["کیف اداری مردانه کلاسیک", "men-office-bag", "men-bags", "noa", 3890000, null, "قهوه‌ای", "چرم مصنوعی"],
    ["کوله پشتی روزمره نیو", "daily-backpack", "backpacks", "noa", 1980000, 2290000, "طوسی", "پارچه"],
    ["کوله پشتی لپ‌تاپ", "laptop-backpack", "backpacks", "bagdooni", 3150000, null, "مشکی", "پلی‌استر"],
    ["کیف پول چرم طبیعی", "natural-leather-wallet", "wallets", "bagdooni", 980000, null, "عسلی", "چرم طبیعی"],
    ["کیف پول مردانه کلاسیک", "men-wallet", "wallets", "noa", 1250000, null, "مشکی", "چرم مصنوعی"],
    ["کیف کراس‌بادی اسپرت", "sport-crossbody", "crossbody-bags", "diara", 1750000, 2100000, "سبز زیتونی", "نایلون"],
    ["کیف کمری روزمره", "daily-waist-bag", "crossbody-bags", "armana", 1450000, null, "کرم", "پارچه"],
    ["کیف مسافرتی سبک", "light-travel-bag", "travel-bags", "bagdooni", 4200000, null, "طوسی", "پلی‌استر"],
    ["چمدان مسافرتی پلی‌کربنات", "polycarbonate-suitcase", "travel-bags", "noa", 6980000, 7490000, "مشکی", "پلی‌کربنات"],
    ["کیف مدرسه دانش‌آموزی", "school-bag", "school-bags", "armana", 1680000, null, "آبی", "پلی‌استر"],
    ["کیف دوشی اسپرت", "sport-shoulder-bag", "shoulder-bags", "diara", 1890000, null, "کرم", "پارچه"],
  ] as const;

  for (const [index, product] of products.entries()) {
    const [name, slug, categorySlug, brandSlug, price, compareAtPrice, color, material] = product;
    const categoryId = createdCategories.get(categorySlug)!;
    const brandId = createdBrands.get(brandSlug);
    await prisma.product.upsert({
      where: { slug },
      update: { name, price, compareAtPrice, stock: 18, isActive: true, isFeatured: index < 8 },
      create: {
        name,
        slug,
        description: `${name}؛ انتخابی کاربردی و هماهنگ با استایل روزانه. محصول دمو با مشخصات نمونه برای بررسی تجربه فروشگاه.`,
        shortDescription: "طراحی مدرن، جزئیات ظریف و کاربرد روزانه",
        price,
        compareAtPrice,
        sku: `BG-${String(index + 1).padStart(4, "0")}`,
        stock: 18,
        isActive: true,
        isFeatured: index < 8,
        categoryId,
        brandId,
        images: {
          create: [
            { url: `${bagImages[index % bagImages.length]}?auto=format&fit=crop&w=1200&q=85`, alt: name, position: 0 },
          ],
        },
        variants: {
          create: [
            { name: color, sku: `BG-${String(index + 1).padStart(4, "0")}-${index}-A`, color, stock: 18 },
          ],
        },
        attributeValues: {
          create: [
            { attributeId: attributes[0].id, value: material },
            { attributeId: attributes[1].id, value: "آستر پارچه‌ای نرم" },
            { attributeId: attributes[2].id, value: "زیپ مخفی" },
          ],
        },
      },
    });
  }

  const pageContent = (paragraph: string) => ({
    type: "doc",
    content: [
      { type: "heading", attrs: { level: 2, textAlign: "right" }, content: [{ type: "text", text: "اطلاعات کامل" }] },
      { type: "paragraph", attrs: { textAlign: "right" }, content: [{ type: "text", text: paragraph }] },
    ],
  });

  for (const [title, slug, excerpt] of [
    ["درباره بگ دونی", "about-us", "با داستان و نگاه بگ دونی به کیف و اکسسوری آشنا شوید."],
    ["تماس با ما", "contact-us", "راه‌های ارتباط و پشتیبانی از مشتریان."],
    ["راهنمای خرید", "shopping-guide", "راهنمای انتخاب و ثبت سفارش در بگ دونی."],
    ["شرایط و قوانین", "terms", "شرایط استفاده از وب‌سایت بگ دونی."],
    ["سیاست حفظ حریم خصوصی", "privacy", "روش نگهداری و استفاده از اطلاعات کاربران."],
  ] as const) {
    await prisma.page.upsert({
      where: { slug },
      update: { title, excerpt, status: "PUBLISHED", publishedAt: new Date() },
      create: { title, slug, excerpt, content: pageContent(excerpt), status: "PUBLISHED", publishedAt: new Date(), featuredImage: bagImages[0] },
    });
  }

  const newsCategory = await prisma.blogCategory.upsert({
    where: { slug: "style-guide" },
    update: { name: "راهنمای استایل" },
    create: { name: "راهنمای استایل", slug: "style-guide", description: "راهنماهایی برای انتخاب کیف متناسب با استایل و کاربرد" },
  });
  await prisma.blogPost.upsert({
    where: { slug: "choosing-the-right-bag" },
    update: { title: "چطور کیف مناسب استایل خود را انتخاب کنیم؟", status: "PUBLISHED", publishedAt: new Date() },
    create: {
      title: "چطور کیف مناسب استایل خود را انتخاب کنیم؟",
      slug: "choosing-the-right-bag",
      excerpt: "چند نکته ساده برای هماهنگ‌کردن کیف روزانه، مجلسی یا اداری با استایل شخصی.",
      content: pageContent("انتخاب کیف مناسب به کاربرد روزانه، تناسب ابعاد و هماهنگی با لباس‌ها بستگی دارد. برای محل کار مدل‌های منظم و برای روزهای آزاد طرح‌های سبک را انتخاب کنید."),
      featuredImage: bagImages[1],
      status: "PUBLISHED",
      publishedAt: new Date(),
      isFeatured: true,
      categoryId: newsCategory.id,
      readingMinutes: 3,
    },
  });

  for (const [location, name] of [["HEADER", "منوی اصلی"], ["FOOTER", "منوی پایین"], ["MOBILE", "منوی موبایل"]] as const) {
    const menu = await prisma.menu.upsert({
      where: { location },
      update: { name },
      create: { location, name },
    });
    await prisma.menuItem.deleteMany({ where: { menuId: menu.id } });
    await prisma.menuItem.createMany({
      data: location === "HEADER"
        ? [
            { menuId: menu.id, label: "صفحه اصلی", url: "/", position: 0 },
            { menuId: menu.id, label: "فروشگاه", url: "/products", position: 1 },
            { menuId: menu.id, label: "کیف زنانه", url: "/categories/women-bags", position: 2 },
            { menuId: menu.id, label: "کیف مردانه", url: "/categories/men-bags", position: 3 },
            { menuId: menu.id, label: "مجله", url: "/blog", position: 4 },
          ]
        : [
            { menuId: menu.id, label: "درباره ما", url: "/pages/about-us", position: 0 },
            { menuId: menu.id, label: "تماس با ما", url: "/pages/contact-us", position: 1 },
            { menuId: menu.id, label: "راهنمای خرید", url: "/pages/shopping-guide", position: 2 },
          ],
    });
  }

  const configuration = await prisma.homepageConfiguration.findFirst();
  if (!configuration) {
    const created = await prisma.homepageConfiguration.create({ data: { isActive: true } });
    await prisma.homepageSection.createMany({
      data: [
        { configurationId: created.id, type: "HERO", title: "استایل تو، امضای تو", description: "از کیف‌های روزمره تا انتخاب‌های خاص، کیف مورد علاقه‌ات را در بگ دونی پیدا کن.", image: bagImages[1], ctaText: "مشاهده محصولات", ctaUrl: "/products", layout: "EDITORIAL", position: 0 },
        { configurationId: created.id, type: "FEATURED_PRODUCTS", title: "پیشنهادهای منتخب", layout: "GRID", position: 1 },
        { configurationId: created.id, type: "PROMOTION", title: "برای استایل‌های خاص، انتخاب‌های خاص داریم.", ctaText: "مشاهده پیشنهادها", ctaUrl: "/products?discount=true", image: bagImages[3], layout: "FULL", position: 2 },
        { configurationId: created.id, type: "NEW_ARRIVALS", title: "تازه‌ها", layout: "GRID", position: 3 },
        { configurationId: created.id, type: "NEWSLETTER", title: "خبرنامه بگ دونی", layout: "GRID", position: 4 },
      ],
    });
  }

  await prisma.storeSetting.upsert({ where: { key: "storeName" }, update: { value: "بگ دونی" }, create: { key: "storeName", value: "بگ دونی" } });
  await prisma.seoSetting.upsert({
    where: { key: "global" },
    update: { title: "بگ دونی | فروشگاه کیف و اکسسوری", description: "فروشگاه تخصصی کیف و اکسسوری بگ دونی", robots: "index, follow", canonicalUrl: "https://bagdooni.ir", organizationName: "بگ دونی" },
    create: { key: "global", title: "بگ دونی | فروشگاه کیف و اکسسوری", description: "فروشگاه تخصصی کیف و اکسسوری بگ دونی", robots: "index, follow", canonicalUrl: "https://bagdooni.ir", organizationName: "بگ دونی" },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
