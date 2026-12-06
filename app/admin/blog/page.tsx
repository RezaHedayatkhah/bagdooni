import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminBlog() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const posts = await prisma.blogPost.findMany({ include: { category: true }, orderBy: { updatedAt: "desc" } });
  return (
    <AdminShell>
      <div className="container-shell py-10">
        <div className="flex items-end justify-between">
          <div><p className="text-sm text-[#c47c5a]">مرکز محتوایی</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">وبلاگ</h1></div>
          <Link href="/admin/blog/new" className="h-11 rounded-full bg-[#183d32] px-5 pt-3 text-sm font-bold text-white">مقاله جدید</Link>
        </div>
        <div className="mt-8 overflow-x-auto rounded-[6px] border border-[#d8c8b2] bg-white p-6">
          <table className="w-full min-w-[700px] text-right text-sm">
            <thead><tr className="border-b border-[#d8c8b2]"><th className="py-3">عنوان</th><th>دسته</th><th>وضعیت</th><th>به‌روزرسانی</th></tr></thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-[#d8c8b2]/60">
                  <td className="py-4"><Link href={`/admin/blog/${post.id}`} className="font-bold text-[#183d32]">{post.title}</Link></td>
                  <td>{post.category?.name ?? "بدون دسته"}</td><td>{post.status}</td><td>{new Intl.DateTimeFormat("fa-IR").format(post.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!posts.length && <p className="py-16 text-center text-sm text-[#292824]/55">هنوز مقاله‌ای منتشر نشده است.</p>}
        </div>
      </div>
    </AdminShell>
  );
}
