import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const imageSchema = z.object({ image: z.string().trim().nullable() });

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requirePermission("manage_products"))) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  const parsed = imageSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "آدرس تصویر معتبر نیست" }, { status: 400 });
  }

  const { id } = await context.params;
  const existing = await prisma.category.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return NextResponse.json({ error: "دسته‌بندی پیدا نشد" }, { status: 404 });

  const category = await prisma.category.update({
    where: { id },
    data: { image: parsed.data.image || null },
  });
  return NextResponse.json(category);
}
