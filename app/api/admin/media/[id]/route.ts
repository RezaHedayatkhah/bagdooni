import { NextResponse } from "next/server";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requirePermission("manage_media"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const { alt } = await request.json() as { alt?: string };
  const { id } = await context.params;
  const media = await prisma.media.update({ where: { id }, data: { alt: typeof alt === "string" ? alt : undefined } });
  return NextResponse.json(media);
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requirePermission("manage_media"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const { id } = await context.params;
  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) return NextResponse.json({ error: "رسانه پیدا نشد" }, { status: 404 });
  const [product, category, page, post, banner, setting] = await Promise.all([
    prisma.productImage.count({ where: { url: media.url } }),
    prisma.category.count({ where: { image: media.url } }),
    prisma.page.count({ where: { OR: [{ featuredImage: media.url }, { ogImage: media.url }] } }),
    prisma.blogPost.count({ where: { OR: [{ featuredImage: media.url }, { ogImage: media.url }] } }),
    prisma.banner.count({ where: { OR: [{ desktopImage: media.url }, { mobileImage: media.url }] } }),
    prisma.storeSetting.count({ where: { value: { equals: media.url } } }),
  ]);
  if (product + category + page + post + banner + setting > 0) return NextResponse.json({ error: "این رسانه در محتوای سایت استفاده شده و حذف نمی‌شود" }, { status: 409 });
  await prisma.media.delete({ where: { id } });
  await unlink(path.join(process.cwd(), "public", media.url.replace(/^\//, ""))).catch(() => undefined);
  return NextResponse.json({ ok: true });
}
