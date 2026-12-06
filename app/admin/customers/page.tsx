import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminCustomers() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const customers = await prisma.user.findMany({ where: { role: "CUSTOMER" }, include: { _count: { select: { orders: true } } }, orderBy: { createdAt: "desc" } });
  return <AdminShell><div className="container-shell py-10"><h1 className="text-4xl font-black text-[#183d32]">مشتریان</h1><div className="mt-8 overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">{customers.map((customer) => <div key={customer.id} className="grid gap-2 border-b border-[#d8c8b2] p-4 text-sm md:grid-cols-3"><strong>{customer.name}</strong><span>{customer.phone}</span><span>{customer._count.orders} سفارش</span></div>)}</div></div></AdminShell>;
}
