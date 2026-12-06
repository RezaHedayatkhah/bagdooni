import { notFound, redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { PageEditor } from "@/components/cms/PageEditor";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const { id } = await params;
  const page = await prisma.page.findUnique({ where: { id } });
  if (!page) notFound();
  return (
    <AdminShell>
      <div className="p-5 lg:p-10">
        <div className="mb-6 flex items-end justify-between"><h1 className="text-3xl font-black text-[#183d32]">ویرایش صفحه</h1><a href={`/pages/${page.slug}`} target="_blank" className="text-sm underline">پیش‌نمایش عمومی</a></div>
        <PageEditor initial={{
          id: page.id,
          title: page.title,
          slug: page.slug,
          excerpt: page.excerpt ?? "",
          content: page.content as Record<string, unknown>,
          featuredImage: page.featuredImage ?? "",
          seoTitle: page.seoTitle ?? "",
          seoDescription: page.seoDescription ?? "",
          ogImage: page.ogImage ?? "",
          status: page.status,
          scheduledAt: page.scheduledAt ? page.scheduledAt.toISOString().slice(0, 16) : "",
        }} />
      </div>
    </AdminShell>
  );
}
