import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const schema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  description: z.string().trim().min(10),
  price: z.number().int().nonnegative(),
  compareAtPrice: z.number().int().positive().nullable().optional(),
  stock: z.number().int().nonnegative(),
  categoryId: z.string(),
  brandId: z.string().nullable().optional(),
  sku: z.string().trim().min(2),
  image: z.string().url().optional(),
});

export async function POST(request: Request) {
  if (!(await requirePermission("manage_products"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات محصول معتبر نیست" }, { status: 400 });
  const { image, ...data } = parsed.data;
  const product = await prisma.product.create({
    data: {
      ...data,
      images: image ? { create: [{ url: image, alt: data.name, position: 0 }] } : undefined,
    },
  });
  return NextResponse.json(product, { status: 201 });
}
