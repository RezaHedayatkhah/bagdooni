import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";
import { Prisma } from "@prisma/client";

const settings = z.record(z.string(), z.unknown());

export async function PUT(request: Request) {
  if (!(await requirePermission("manage_settings"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = settings.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "تنظیمات معتبر نیست" }, { status: 400 });
  await prisma.$transaction(
    Object.entries(parsed.data).map(([key, value]) =>
      prisma.storeSetting.upsert({ where: { key }, update: { value: value as Prisma.InputJsonValue }, create: { key, value: value as Prisma.InputJsonValue } }),
    ),
  );
  return NextResponse.json({ ok: true });
}
