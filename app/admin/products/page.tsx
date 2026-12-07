import { redirect } from "next/navigation";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatToman } from "@/lib/format";
import { AdminProductTools } from "@/components/admin/AdminProductTools";
import { AdminShell } from "@/components/admin/AdminShell";

export const instant = false;

export default async function AdminProductsPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!isAdminRole(session.role)) redirect("/account");
  const [products, categories, brands] = await Promise.all([
    prisma.product.findMany({ include: { category: true, brand: true, images: { orderBy: { position: "asc" }, take: 1 } }, orderBy: { createdAt: "desc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <AdminShell>
      <div className="container-shell py-12">
        <div className="flex items-end justify-between">
          <div><p className="text-sm text-[#c47c5a]">مدیریت فروشگاه</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">محصولات</h1></div>
          <a href="/admin" className="text-sm underline underline-offset-4">داشبورد</a>
        </div>
        <AdminProductTools categories={categories} brands={brands} />
        <div className="mt-8 overflow-x-auto rounded-[6px] border border-[#d8c8b2] bg-white p-6">
          <table className="w-full min-w-[760px] text-right text-sm">
            <thead><tr className="border-b border-[#d8c8b2]"><th className="py-3">نام</th><th>دسته</th><th>قیمت</th><th>موجودی</th><th>وضعیت</th><th>عملیات</th></tr></thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-[#d8c8b2]/60">
                  <td className="py-4 font-bold">{product.name}</td>
                  <td>{product.category.name}</td>
                  <td>{formatToman(product.price)}</td>
                  <td>{new Intl.NumberFormat("fa-IR").format(product.stock)}</td>
                  <td>{product.isActive ? "فعال" : "غیرفعال"}</td>
                  <td>
                    <AdminProductTools product={{ ...product, image: product.images[0]?.url ?? "" }} categories={categories} brands={brands} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
