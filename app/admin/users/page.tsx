import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminUsers() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  if (!["SUPER_ADMIN", "ADMIN"].includes(session.role)) redirect("/admin");
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return <AdminShell><div className="container-shell py-10"><h1 className="text-4xl font-black text-[#183d32]">کاربران و نقش‌ها</h1><div className="mt-8 overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">{users.map((user) => <div key={user.id} className="grid gap-2 border-b border-[#d8c8b2] p-4 text-sm md:grid-cols-3"><strong>{user.name}</strong><span>{user.email}</span><span>{user.role}</span></div>)}</div></div></AdminShell>;
}
