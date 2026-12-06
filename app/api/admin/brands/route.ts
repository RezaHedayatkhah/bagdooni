import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const schema = z.object({ name: z.string().trim().min(2), slug: z.string().trim().regex(/^[a-z0-9-]+$/) });

export async function POST(request: Request) {
  if (!(await requirePermission("manage_products"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات برند معتبر نیست" }, { status: 400 });
  const brand = await prisma.brand.create({ data: parsed.data });
  return NextResponse.json(brand, { status: 201 });
}
