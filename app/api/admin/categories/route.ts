import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const schema = z.object({ name: z.string().trim().min(2), slug: z.string().trim().regex(/^[a-z0-9-]+$/), description: z.string().optional(), image: z.string().optional(), parentId: z.string().nullable().optional(), isActive: z.boolean().optional() });

export async function POST(request: Request) {
  if (!(await requirePermission("manage_products"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات دسته معتبر نیست" }, { status: 400 });
  const category = await prisma.category.create({ data: { name: parsed.data.name, slug: parsed.data.slug, description: parsed.data.description || null, image: parsed.data.image || null, parentId: parsed.data.parentId || null, isActive: parsed.data.isActive ?? true } });
  return NextResponse.json(category, { status: 201 });
}
