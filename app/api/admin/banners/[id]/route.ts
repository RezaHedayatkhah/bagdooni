import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await requirePermission("manage_homepage"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const { id } = await context.params;
  await prisma.banner.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
