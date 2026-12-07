import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { HomepageBuilder } from "@/components/admin/HomepageBuilder";
import { getSession, isAdminRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function AdminHomepage() {
  const session = await getSession();
  if (!session || !isAdminRole(session.role)) redirect("/login");
  const configuration = await prisma.homepageConfiguration.findFirst({
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    include: { sections: { orderBy: { position: "asc" } } },
  });
  const initial = (configuration?.sections ?? []).map((section) => ({
    id: section.id,
    type: section.type as "HERO" | "FEATURED_CATEGORIES" | "FEATURED_PRODUCTS" | "NEW_ARRIVALS" | "BEST_SELLERS" | "PROMOTION" | "CURATED_COLLECTION" | "BRAND_SHOWCASE" | "BLOG" | "NEWSLETTER" | "CUSTOM",
    title: section.title ?? "",
    subtitle: section.subtitle ?? "",
    description: section.description ?? "",
    image: section.image ?? "",
    ctaText: section.ctaText ?? "",
    ctaUrl: section.ctaUrl ?? "",
    layout: section.layout,
    position: section.position,
    isEnabled: section.isEnabled,
  }));
  return <AdminShell><div className="container-shell py-10"><p className="text-sm text-[#c47c5a]">طراحی بصری صفحه اصلی</p><h1 className="mt-2 text-4xl font-black text-[#183d32]">ساخت صفحه اصلی</h1><HomepageBuilder initial={initial} /></div></AdminShell>;
}
