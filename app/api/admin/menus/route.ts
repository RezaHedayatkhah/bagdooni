import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const schema = z.object({
  location: z.enum(["HEADER", "FOOTER", "MOBILE"]),
  name: z.string().trim().min(2),
  items: z.array(z.object({ id: z.string().optional(), label: z.string().trim().min(1), url: z.string().trim().min(1), position: z.number().int(), isActive: z.boolean(), parentId: z.string().nullable().optional() })),
});

export async function PUT(request: Request) {
  if (!(await requirePermission("manage_menus"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات منو معتبر نیست" }, { status: 400 });
  const menu = await prisma.menu.upsert({
    where: { location: parsed.data.location },
    update: { name: parsed.data.name },
    create: { location: parsed.data.location, name: parsed.data.name },
  });
  await prisma.menuItem.deleteMany({ where: { menuId: menu.id } });
  await prisma.menuItem.createMany({
    data: parsed.data.items.map((item) => ({
      menuId: menu.id,
      label: item.label,
      url: item.url,
      position: item.position,
      isActive: item.isActive,
    })),
  });
  return NextResponse.json(menu);
}
