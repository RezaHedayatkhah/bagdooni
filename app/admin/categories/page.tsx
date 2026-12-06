import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminCategories() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const categories = await prisma.category.findMany({ include: { _count: { select: { products: true } } }, orderBy: { name: "asc" } });
  return <AdminShell><div className="container-shell py-10"><h1 className="text-4xl font-black text-[#183d32]">دسته‌بندی‌ها</h1><div className="mt-8 overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">{categories.map((category) => <div key={category.id} className="flex justify-between border-b border-[#d8c8b2] p-4 text-sm"><strong>{category.name}</strong><span>{category._count.products} محصول · {category.isActive ? "فعال" : "غیرفعال"}</span></div>)}</div></div></AdminShell>;
}
