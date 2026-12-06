"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RichTextEditor } from "@/components/cms/RichTextEditor";

type Category = { id: string; name: string };
type PostValue = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: Record<string, unknown>;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  ogImage: string;
  status: "DRAFT" | "PUBLISHED" | "SCHEDULED" | "ARCHIVED";
  scheduledAt: string;
  isFeatured: boolean;
  categoryId: string;
  tagNames: string;
  relatedProductIds: string[];
};

export function BlogEditor({ categories, initial }: { categories: Category[]; initial?: Partial<PostValue> }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [value, setValue] = useState<PostValue>({
    id: initial?.id,
    title: initial?.title ?? "",
    slug: initial?.slug ?? "",
    excerpt: initial?.excerpt ?? "",
    content: initial?.content ?? { type: "doc", content: [] },
    featuredImage: initial?.featuredImage ?? "",
    seoTitle: initial?.seoTitle ?? "",
    seoDescription: initial?.seoDescription ?? "",
    canonicalUrl: initial?.canonicalUrl ?? "",
    ogImage: initial?.ogImage ?? "",
    status: initial?.status ?? "DRAFT",
    scheduledAt: initial?.scheduledAt ?? "",
    isFeatured: initial?.isFeatured ?? false,
    categoryId: initial?.categoryId ?? "",
    tagNames: initial?.tagNames ?? "",
    relatedProductIds: initial?.relatedProductIds ?? [],
  });

  async function save(status = value.status) {
    setSaving(true);
    setError("");
    const response = await fetch(value.id ? `/api/admin/blog/${value.id}` : "/api/admin/blog", {
      method: value.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...value, status }),
    });
    const data = await response.json();
    setSaving(false);
    if (!response.ok) { setError(data.error ?? "ذخیره ناموفق بود"); return; }
    setValue((current) => ({ ...current, id: data.id }));
    router.refresh();
  }

  async function remove() {
    if (!value.id || !window.confirm("این مقاله حذف شود؟")) return;
    const response = await fetch(`/api/admin/blog/${value.id}`, { method: "DELETE" });
    if (response.ok) router.push("/admin/blog");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
      <div>
        <input value={value.title} onChange={(event) => setValue({ ...value, title: event.target.value })} placeholder="عنوان مقاله" className="h-14 w-full rounded-[6px] border border-[#d8c8b2] bg-white px-5 text-2xl font-black" />
        <div className="mt-5"><RichTextEditor value={value.content} onChange={(content) => setValue({ ...value, content })} /></div>
      </div>
      <aside className="h-fit space-y-4 rounded-[6px] border border-[#d8c8b2] bg-white p-5">
        <label className="block text-sm font-bold">نشانی (Slug)<input value={value.slug} onChange={(event) => setValue({ ...value, slug: event.target.value })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
        <label className="block text-sm font-bold">خلاصه<textarea value={value.excerpt} onChange={(event) => setValue({ ...value, excerpt: event.target.value })} rows={3} className="mt-2 w-full rounded border border-[#d8c8b2] p-3" /></label>
        <label className="block text-sm font-bold">دسته<select value={value.categoryId} onChange={(event) => setValue({ ...value, categoryId: event.target.value })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] bg-white px-3"><option value="">بدون دسته</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
        <label className="block text-sm font-bold">برچسب‌ها (جدا با کاما)<input value={value.tagNames} onChange={(event) => setValue({ ...value, tagNames: event.target.value })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
        <label className="block text-sm font-bold">تصویر شاخص<input value={value.featuredImage} onChange={(event) => setValue({ ...value, featuredImage: event.target.value })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={value.isFeatured} onChange={(event) => setValue({ ...value, isFeatured: event.target.checked })} /> مقاله ویژه</label>
        <label className="block text-sm font-bold">وضعیت<select value={value.status} onChange={(event) => setValue({ ...value, status: event.target.value as PostValue["status"] })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] bg-white px-3"><option value="DRAFT">پیش‌نویس</option><option value="PUBLISHED">منتشرشده</option><option value="SCHEDULED">زمان‌بندی‌شده</option><option value="ARCHIVED">بایگانی‌شده</option></select></label>
        {value.status === "SCHEDULED" && <label className="block text-sm font-bold">زمان انتشار<input type="datetime-local" value={value.scheduledAt} onChange={(event) => setValue({ ...value, scheduledAt: event.target.value })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>}
        <div className="border-t border-[#d8c8b2] pt-4">
          <p className="mb-3 text-sm font-black">تنظیمات سئو</p>
          <label className="block text-xs font-bold">عنوان سئو<input value={value.seoTitle} onChange={(event) => setValue({ ...value, seoTitle: event.target.value })} className="mt-2 h-10 w-full rounded border border-[#d8c8b2] px-3" /></label>
          <label className="mt-3 block text-xs font-bold">توضیحات سئو<textarea value={value.seoDescription} onChange={(event) => setValue({ ...value, seoDescription: event.target.value })} rows={3} className="mt-2 w-full rounded border border-[#d8c8b2] p-3" /></label>
          <label className="mt-3 block text-xs font-bold">Canonical<input value={value.canonicalUrl} onChange={(event) => setValue({ ...value, canonicalUrl: event.target.value })} className="mt-2 h-10 w-full rounded border border-[#d8c8b2] px-3" /></label>
          <label className="mt-3 block text-xs font-bold">تصویر اشتراک<input value={value.ogImage} onChange={(event) => setValue({ ...value, ogImage: event.target.value })} className="mt-2 h-10 w-full rounded border border-[#d8c8b2] px-3" /></label>
        </div>
        {error && <p className="rounded bg-red-50 p-3 text-xs text-red-700">{error}</p>}
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => save("DRAFT")} disabled={saving} className="h-11 rounded-full border border-[#183d32] text-sm font-bold">پیش‌نویس</button>
          <button onClick={() => save("PUBLISHED")} disabled={saving} className="h-11 rounded-full bg-[#183d32] text-sm font-bold text-white">انتشار</button>
        </div>
        {value.id && <button onClick={remove} className="w-full text-xs text-red-700">حذف مقاله</button>}
      </aside>
    </div>
  );
}
