import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminInventory() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const products = await prisma.product.findMany({ include: { variants: true }, orderBy: { stock: "asc" } });
  return <AdminShell><div className="container-shell py-10"><h1 className="text-4xl font-black text-[#183d32]">موجودی</h1><div className="mt-8 overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">{products.map((product) => <div key={product.id} className="flex items-center justify-between border-b border-[#d8c8b2] p-4 text-sm"><strong>{product.name}</strong><span className={product.stock <= 5 ? "text-red-700" : ""}>{new Intl.NumberFormat("fa-IR").format(product.stock)} عدد</span></div>)}</div></div></AdminShell>;
}
