import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { SeoEditor } from "@/components/admin/SeoEditor";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminSeo() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const seo = await prisma.seoSetting.findUnique({ where: { key: "global" } });
  return <AdminShell><div className="container-shell py-10"><p className="text-sm text-[#c47c5a]">SEO سراسری سایت</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">مدیریت سئو</h1><SeoEditor initial={seo ? { title: seo.title, description: seo.description, robots: seo.robots, ogImage: seo.ogImage, canonicalUrl: seo.canonicalUrl, organizationName: seo.organizationName } : {}} /></div></AdminShell>;
}
