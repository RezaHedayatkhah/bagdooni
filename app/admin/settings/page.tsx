import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsEditor } from "@/components/admin/SettingsEditor";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminSettings() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const rows = await prisma.storeSetting.findMany();
  const initial = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return <AdminShell><div className="container-shell py-10"><p className="text-sm text-[#c47c5a]">تنظیمات اصلی فروشگاه</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">تنظیمات فروشگاه</h1><SettingsEditor initial={initial} /></div></AdminShell>;
}
