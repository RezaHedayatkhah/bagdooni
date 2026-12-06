import { redirect } from "next/navigation";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatToman } from "@/lib/format";
import { AdminShell } from "@/components/admin/AdminShell";

export const instant = false;

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!isAdminRole(session.role)) redirect("/account");
  const [orders, products, lowStock, recentOrders] = await Promise.all([
    prisma.order.count(),
    prisma.product.count(),
    prisma.product.count({ where: { stock: { lte: 5 }, isActive: true } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
  ]);
  const revenue = await prisma.order.aggregate({ _sum: { total: true }, where: { status: { not: "CANCELLED" } } });

  return (
    <AdminShell>
      <main className="container-shell py-12">
        <div className="flex items-end justify-between">
          <h1 className="text-4xl font-black text-[#183d32]">داشبورد مدیریت</h1>
          <a href="/admin/products" className="rounded-full border border-[#183d32]/20 px-5 py-3 text-sm font-bold">مدیریت محصولات</a>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["کل سفارش‌ها", orders],
            ["فروش ثبت‌شده", formatToman(revenue._sum.total ?? 0)],
            ["تعداد محصولات", products],
            ["موجودی کم", lowStock],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded-[6px] border border-[#d8c8b2] bg-white p-5">
              <p className="text-sm text-[#292824]/55">{label}</p><strong className="mt-3 block text-2xl text-[#183d32]">{value}</strong>
            </div>
          ))}
        </div>
        <section className="mt-8 overflow-x-auto rounded-[6px] border border-[#d8c8b2] bg-white p-6">
          <h2 className="text-xl font-bold">سفارش‌های اخیر</h2>
          <table className="mt-5 w-full min-w-[620px] text-right text-sm">
            <thead><tr className="border-b border-[#d8c8b2]"><th className="py-3">شماره</th><th>مشتری</th><th>مبلغ</th><th>وضعیت</th></tr></thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#d8c8b2]/60"><td className="py-4" dir="ltr">{order.number}</td><td>{order.customerName}</td><td>{formatToman(order.total)}</td><td>{order.status}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </AdminShell>
  );
}
