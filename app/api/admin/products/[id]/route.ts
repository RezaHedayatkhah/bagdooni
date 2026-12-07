import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

async function requireAdmin() {
  return requirePermission("manage_products");
}

const updateSchema = z.object({
  name: z.string().trim().min(2).optional(),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).optional(),
  description: z.string().trim().min(10).optional(),
  price: z.number().int().nonnegative().optional(),
  compareAtPrice: z.number().int().positive().nullable().optional(),
  stock: z.number().int().nonnegative().optional(),
  categoryId: z.string().optional(),
  brandId: z.string().nullable().optional(),
  sku: z.string().trim().min(2).optional(),
  image: z.string().url().nullable().optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = updateSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات محصول معتبر نیست" }, { status: 400 });
  const { id } = await context.params;
  const { image, ...data } = parsed.data;
  const product = await prisma.$transaction(async (transaction) => {
    const existingImage = image === undefined
      ? null
      : await transaction.productImage.findFirst({ where: { productId: id }, orderBy: { position: "asc" } });
    const imageUpdate = image === undefined
      ? undefined
      : image === null
        ? existingImage ? { delete: { id: existingImage.id } } : undefined
        : existingImage
          ? { update: { where: { id: existingImage.id }, data: { url: image, alt: data.name ?? existingImage.alt } } }
          : { create: { url: image, alt: data.name ?? "", position: 0 } };
    return transaction.product.update({
      where: { id },
      data: { ...data, images: imageUpdate },
    });
  });
  return NextResponse.json(product);
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const { id } = await context.params;
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
