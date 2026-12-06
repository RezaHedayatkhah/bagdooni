import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const schema = z.object({ code: z.string().trim().min(3).transform((value) => value.toUpperCase()), percentage: z.number().int().min(1).max(100).optional(), fixedAmount: z.number().int().min(1).optional(), minimumAmount: z.number().int().min(0).optional(), maxUses: z.number().int().min(1).optional(), expiresAt: z.string().optional(), isActive: z.boolean() }).refine((value) => Boolean(value.percentage || value.fixedAmount), { message: "درصد یا مبلغ ثابت تخفیف الزامی است" });

export async function POST(request: Request) {
  if (!(await requirePermission("manage_settings"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "اطلاعات کوپن معتبر نیست" }, { status: 400 });
  const coupon = await prisma.coupon.create({ data: { code: parsed.data.code, percentage: parsed.data.percentage, fixedAmount: parsed.data.fixedAmount, minimumAmount: parsed.data.minimumAmount ?? 0, maxUses: parsed.data.maxUses, expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null, isActive: parsed.data.isActive } });
  return NextResponse.json(coupon, { status: 201 });
}
