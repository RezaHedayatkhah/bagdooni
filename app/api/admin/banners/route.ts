import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const schema = z.object({
  title: z.string().trim().min(2),
  description: z.string().optional(),
  desktopImage: z.string().optional(),
  mobileImage: z.string().optional(),
  ctaText: z.string().optional(),
  ctaUrl: z.string().optional(),
  placement: z.enum(["HOMEPAGE_HERO", "HOMEPAGE_PROMOTION", "CATEGORY", "PRODUCT", "CAMPAIGN"]),
  priority: z.number().int(),
  startAt: z.string().optional(),
  endAt: z.string().optional(),
  isActive: z.boolean(),
});

export async function POST(request: Request) {
  if (!(await requirePermission("manage_homepage"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات بنر معتبر نیست" }, { status: 400 });
  const banner = await prisma.banner.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      desktopImage: parsed.data.desktopImage || null,
      mobileImage: parsed.data.mobileImage || null,
      ctaText: parsed.data.ctaText || null,
      ctaUrl: parsed.data.ctaUrl || null,
      placement: parsed.data.placement,
      priority: parsed.data.priority,
      startAt: parsed.data.startAt ? new Date(parsed.data.startAt) : null,
      endAt: parsed.data.endAt ? new Date(parsed.data.endAt) : null,
      isActive: parsed.data.isActive,
    },
  });
  return NextResponse.json(banner, { status: 201 });
}
