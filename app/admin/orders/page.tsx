import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatToman } from "@/lib/format";

export const instant = false;

export default async function AdminOrders() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const orders = await prisma.order.findMany({ include: { items: true, payment: true }, orderBy: { createdAt: "desc" } });
  return <AdminShell><div className="container-shell py-10"><h1 className="text-4xl font-black text-[#183d32]">سفارش‌ها</h1><div className="mt-8 overflow-x-auto rounded-[6px] border border-[#d8c8b2] bg-white p-6"><table className="w-full min-w-[700px] text-right text-sm"><thead><tr className="border-b border-[#d8c8b2]"><th className="py-3">شماره</th><th>مشتری</th><th>تعداد اقلام</th><th>مبلغ</th><th>وضعیت</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id} className="border-b border-[#d8c8b2]/60"><td className="py-4" dir="ltr">{order.number}</td><td>{order.customerName}</td><td>{order.items.length}</td><td>{formatToman(order.total)}</td><td>{order.status}</td></tr>)}</tbody></table></div></div></AdminShell>;
}
