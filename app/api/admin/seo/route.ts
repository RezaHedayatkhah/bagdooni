import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";
import { Prisma } from "@prisma/client";

const schema = z.object({
  key: z.string().default("global"),
  title: z.string().optional(),
  description: z.string().optional(),
  robots: z.string().optional(),
  ogImage: z.string().optional(),
  canonicalUrl: z.string().optional(),
  organizationName: z.string().optional(),
  socialLinks: z.record(z.string(), z.unknown()).optional(),
});

export async function PUT(request: Request) {
  if (!(await requirePermission("manage_settings"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "تنظیمات سئو معتبر نیست" }, { status: 400 });
  await prisma.seoSetting.upsert({
    where: { key: parsed.data.key },
    update: { key: parsed.data.key, title: parsed.data.title || null, description: parsed.data.description || null, robots: parsed.data.robots || null, ogImage: parsed.data.ogImage || null, canonicalUrl: parsed.data.canonicalUrl || null, organizationName: parsed.data.organizationName || null, socialLinks: parsed.data.socialLinks as Prisma.InputJsonValue | undefined },
    create: { key: parsed.data.key, title: parsed.data.title || null, description: parsed.data.description || null, robots: parsed.data.robots || null, ogImage: parsed.data.ogImage || null, canonicalUrl: parsed.data.canonicalUrl || null, organizationName: parsed.data.organizationName || null, socialLinks: parsed.data.socialLinks as Prisma.InputJsonValue | undefined },
  });
  return NextResponse.json({ ok: true });
}
