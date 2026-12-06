import { notFound, redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogEditor } from "@/components/cms/BlogEditor";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const { id } = await params;
  const [post, categories] = await Promise.all([
    prisma.blogPost.findUnique({ where: { id }, include: { tags: { include: { tag: true } } } }),
    prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!post) notFound();
  return (
    <AdminShell>
      <div className="p-5 lg:p-10">
        <h1 className="mb-6 text-3xl font-black text-[#183d32]">ویرایش مقاله</h1>
        <BlogEditor categories={categories} initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt ?? "",
          content: post.content as Record<string, unknown>,
          featuredImage: post.featuredImage ?? "",
          seoTitle: post.seoTitle ?? "",
          seoDescription: post.seoDescription ?? "",
          canonicalUrl: post.canonicalUrl ?? "",
          ogImage: post.ogImage ?? "",
          status: post.status,
          scheduledAt: post.scheduledAt ? post.scheduledAt.toISOString().slice(0, 16) : "",
          isFeatured: post.isFeatured,
          categoryId: post.categoryId ?? "",
          tagNames: post.tags.map(({ tag }) => tag.name).join(", "),
          relatedProductIds: Array.isArray(post.relatedProductIds)
            ? post.relatedProductIds.filter((id): id is string => typeof id === "string")
            : [],
        }} />
      </div>
    </AdminShell>
  );
}
