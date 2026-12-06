import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaLibrary } from "@/components/admin/MediaLibrary";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminMedia() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  return <AdminShell><div className="container-shell py-10"><p className="text-sm text-[#c47c5a]">مدیریت دارایی‌های تصویری</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">کتابخانه رسانه</h1><MediaLibrary initial={media} /></div></AdminShell>;
}
