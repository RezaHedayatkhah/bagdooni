import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogEditor } from "@/components/cms/BlogEditor";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function NewPost() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const categories = await prisma.blogCategory.findMany({ orderBy: { name: "asc" } });
  return <AdminShell><div className="p-5 lg:p-10"><h1 className="mb-6 text-3xl font-black text-[#183d32]">ایجاد مقاله</h1><BlogEditor categories={categories} /></div></AdminShell>;
}
