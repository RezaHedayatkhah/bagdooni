import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";
import { Prisma } from "@prisma/client";

const schema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  excerpt: z.string().optional(),
  content: z.record(z.string(), z.unknown()),
  featuredImage: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  ogImage: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
  scheduledAt: z.string().optional(),
});

export async function POST(request: Request) {
  const session = await requirePermission("manage_pages");
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات صفحه معتبر نیست" }, { status: 400 });
  const scheduledAt = parsed.data.status === "SCHEDULED" && parsed.data.scheduledAt ? new Date(parsed.data.scheduledAt) : null;
  const status = scheduledAt && scheduledAt <= new Date() ? "PUBLISHED" : parsed.data.status;
  const page = await prisma.page.create({
    data: {
      title: parsed.data.title,
      slug: parsed.data.slug,
      excerpt: parsed.data.excerpt || null,
      content: parsed.data.content as Prisma.InputJsonValue,
      featuredImage: parsed.data.featuredImage || null,
      seoTitle: parsed.data.seoTitle || null,
      seoDescription: parsed.data.seoDescription || null,
      ogImage: parsed.data.ogImage || null,
      status,
      scheduledAt,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
      authorId: session.userId,
      editorId: session.userId,
    },
  });
  await prisma.contentRevision.create({ data: { pageId: page.id, editorId: session.userId, content: parsed.data.content as Prisma.InputJsonValue } });
  return NextResponse.json(page, { status: 201 });
}
