import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { BannerManager } from "@/components/admin/BannerManager";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminBanners() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const banners = await prisma.banner.findMany({ orderBy: [{ priority: "desc" }, { createdAt: "desc" }] });
  return <AdminShell><div className="container-shell py-10"><p className="text-sm text-[#c47c5a]">کمپین‌ها و تبلیغات</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">بنرها</h1><BannerManager initial={banners} /></div></AdminShell>;
}
