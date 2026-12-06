import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminBrands() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const brands = await prisma.brand.findMany({ include: { _count: { select: { products: true } } }, orderBy: { name: "asc" } });
  return <AdminShell><div className="container-shell py-10"><h1 className="text-4xl font-black text-[#183d32]">برندها</h1><div className="mt-8 overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">{brands.map((brand) => <div key={brand.id} className="flex justify-between border-b border-[#d8c8b2] p-4 text-sm"><strong>{brand.name}</strong><span>{brand._count.products} محصول</span></div>)}</div></div></AdminShell>;
}
