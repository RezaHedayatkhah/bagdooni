import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(_request: Request, context: { params: Promise<{ location: string }> }) {
  const { location } = await context.params;
  if (!["HEADER", "FOOTER", "MOBILE"].includes(location.toUpperCase())) return NextResponse.json({ error: "موقعیت منو معتبر نیست" }, { status: 400 });
  const menu = await prisma.menu.findUnique({
    where: { location: location.toUpperCase() as "HEADER" | "FOOTER" | "MOBILE" },
    include: { items: { where: { isActive: true }, orderBy: { position: "asc" } } },
  });
  return NextResponse.json(menu?.items ?? []);
}
