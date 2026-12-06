import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { connection } from "next/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [products, categories] = await Promise.all([
    prisma.product.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
    prisma.category.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
  ]);
  const [pages, posts] = await Promise.all([
    prisma.page.findMany({ where: { OR: [{ status: "PUBLISHED", publishedAt: { lte: new Date() } }, { status: "SCHEDULED", scheduledAt: { lte: new Date() } }] }, select: { slug: true, updatedAt: true } }),
    prisma.blogPost.findMany({ where: { OR: [{ status: "PUBLISHED", publishedAt: { lte: new Date() } }, { status: "SCHEDULED", scheduledAt: { lte: new Date() } }] }, select: { slug: true, updatedAt: true } }),
  ]);
  return [
    { url: "https://bagdooni.ir", lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: "https://bagdooni.ir/products", changeFrequency: "daily", priority: 0.9 },
    ...pages.map((item) => ({ url: `https://bagdooni.ir/pages/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...posts.map((item) => ({ url: `https://bagdooni.ir/blog/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...categories.map((item) => ({ url: `https://bagdooni.ir/categories/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((item) => ({ url: `https://bagdooni.ir/products/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
