import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminCoupons() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });
  return <AdminShell><div className="container-shell py-10"><h1 className="text-4xl font-black text-[#183d32]">کوپن‌ها و تخفیف‌ها</h1><div className="mt-8 overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">{coupons.map((coupon) => <div key={coupon.id} className="flex justify-between border-b border-[#d8c8b2] p-4 text-sm"><strong dir="ltr">{coupon.code}</strong><span>{coupon.percentage ? `${coupon.percentage}٪` : `${coupon.fixedAmount} تومان`} · {coupon.usedCount}/{coupon.maxUses ?? "نامحدود"}</span></div>)}</div></div></AdminShell>;
}
