import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { PageEditor } from "@/components/cms/PageEditor";
import { getSession, isAdminRole } from "@/lib/auth";

export const instant = false;

export default async function NewPage() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  return <AdminShell><div className="p-5 lg:p-10"><h1 className="mb-6 text-3xl font-black text-[#183d32]">ایجاد صفحه</h1><PageEditor /></div></AdminShell>;
}
