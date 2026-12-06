import { redirect } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { LogoutButton } from "@/components/account/LogoutButton";

export const instant = false;

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const [user, orders] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.userId }, include: { addresses: true } }),
    prisma.order.findMany({ where: { userId: session.userId }, orderBy: { createdAt: "desc" }, take: 20 }),
  ]);
  if (!user) redirect("/login");

  return (
    <>
      <Header />
      <main className="container-shell py-12">
        <h1 className="text-4xl font-black text-[#183d32]">حساب کاربری</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-[6px] border border-[#d8c8b2] bg-white p-5">
            <p className="font-bold">{user.name}</p>
            <p className="mt-2 text-sm text-[#292824]/60">{user.phone}</p>
            <LogoutButton />
          </aside>
          <section className="rounded-[6px] border border-[#d8c8b2] bg-white p-6">
            <h2 className="text-xl font-bold">سفارش‌های اخیر</h2>
            {orders.length ? (
              <div className="mt-5 divide-y divide-[#d8c8b2]">
                {orders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between py-4 text-sm">
                    <div><strong dir="ltr">{order.number}</strong><p className="mt-1 text-[#292824]/55">{order.status}</p></div>
                    <strong className="text-[#183d32]">{new Intl.NumberFormat("fa-IR").format(order.total)} تومان</strong>
                  </div>
                ))}
              </div>
            ) : <p className="mt-5 text-sm text-[#292824]/60">هنوز سفارشی ثبت نشده است.</p>}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
