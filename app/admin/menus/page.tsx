import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { MenuEditor } from "@/components/admin/MenuEditor";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminMenus() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const menus = await prisma.menu.findMany({ include: { items: { orderBy: { position: "asc" } } } });
  const initial = Object.fromEntries(menus.map((menu) => [menu.location, menu.items.map((item) => ({ label: item.label, url: item.url, position: item.position, isActive: item.isActive }))]));
  return <AdminShell><div className="container-shell py-10"><p className="text-sm text-[#c47c5a]">مدیریت ناوبری</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">منوها</h1><MenuEditor initial={initial} /></div></AdminShell>;
}
