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
  canonicalUrl: z.string().optional(),
  ogImage: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
  scheduledAt: z.string().optional(),
  isFeatured: z.boolean(),
  categoryId: z.string().optional(),
  tagNames: z.string().optional(),
  relatedProductIds: z.array(z.string()).optional(),
});

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requirePermission("manage_blog");
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات مقاله معتبر نیست" }, { status: 400 });
  const { id } = await context.params;
  const scheduledAt = parsed.data.status === "SCHEDULED" && parsed.data.scheduledAt ? new Date(parsed.data.scheduledAt) : null;
  const status = scheduledAt && scheduledAt <= new Date() ? "PUBLISHED" : parsed.data.status;
  const post = await prisma.blogPost.update({
    where: { id },
    data: {
      title: parsed.data.title,
      slug: parsed.data.slug,
      excerpt: parsed.data.excerpt || null,
      content: parsed.data.content as Prisma.InputJsonValue,
      featuredImage: parsed.data.featuredImage || null,
      seoTitle: parsed.data.seoTitle || null,
      seoDescription: parsed.data.seoDescription || null,
      canonicalUrl: parsed.data.canonicalUrl || null,
      ogImage: parsed.data.ogImage || null,
      status,
      scheduledAt,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
      isFeatured: parsed.data.isFeatured,
      categoryId: parsed.data.categoryId || null,
      editorId: session.userId,
      readingMinutes: Math.max(1, Math.ceil(JSON.stringify(parsed.data.content).length / 1500)),
      relatedProductIds: parsed.data.relatedProductIds ?? [],
    },
  });
  await prisma.blogPostTag.deleteMany({ where: { postId: id } });
  for (const rawTag of (parsed.data.tagNames ?? "").split(",").map((tag) => tag.trim()).filter(Boolean)) {
    const slug = rawTag.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9\u0600-\u06ff-]/g, "");
    const tag = await prisma.blogTag.upsert({ where: { slug }, update: { name: rawTag }, create: { name: rawTag, slug } });
    await prisma.blogPostTag.create({ data: { postId: id, tagId: tag.id } });
  }
  await prisma.contentRevision.create({ data: { postId: id, editorId: session.userId, content: parsed.data.content as Prisma.InputJsonValue } });
  return NextResponse.json(post);
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requirePermission("manage_blog"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const { id } = await context.params;
  await prisma.blogPost.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
