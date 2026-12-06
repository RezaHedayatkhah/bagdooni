import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";
import { Prisma } from "@prisma/client";

const sectionSchema = z.object({
  id: z.string().optional(),
  type: z.enum(["HERO", "FEATURED_CATEGORIES", "FEATURED_PRODUCTS", "NEW_ARRIVALS", "BEST_SELLERS", "PROMOTION", "CURATED_COLLECTION", "BRAND_SHOWCASE", "BLOG", "NEWSLETTER", "CUSTOM"]),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
  mobileImage: z.string().optional(),
  ctaText: z.string().optional(),
  ctaUrl: z.string().optional(),
  background: z.string().optional(),
  layout: z.string(),
  position: z.number().int(),
  isEnabled: z.boolean(),
  settings: z.record(z.string(), z.unknown()).optional(),
});

export async function PUT(request: Request) {
  if (!(await requirePermission("manage_homepage"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = z.object({ sections: z.array(sectionSchema) }).safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "پیکربندی صفحه اصلی معتبر نیست" }, { status: 400 });
  const configuration = await prisma.homepageConfiguration.upsert({
    where: { id: "default" },
    update: { isActive: true },
    create: { id: "default", isActive: true },
  }).catch(async () => {
    const existing = await prisma.homepageConfiguration.findFirst();
    if (existing) return existing;
    return prisma.homepageConfiguration.create({ data: { isActive: true } });
  });
  await prisma.homepageSection.deleteMany({ where: { configurationId: configuration.id } });
  await prisma.homepageSection.createMany({
    data: parsed.data.sections.map((section) => ({
      configurationId: configuration.id,
      type: section.type,
      title: section.title || null,
      subtitle: section.subtitle || null,
      description: section.description || null,
      image: section.image || null,
      mobileImage: section.mobileImage || null,
      ctaText: section.ctaText || null,
      ctaUrl: section.ctaUrl || null,
      background: section.background || null,
      layout: section.layout,
      position: section.position,
      isEnabled: section.isEnabled,
      settings: section.settings as Prisma.InputJsonValue | undefined,
    })),
  });
  return NextResponse.json({ ok: true });
}
