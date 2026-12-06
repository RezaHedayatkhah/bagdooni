"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export type BannerValue = { id: string; title: string; placement: string; isActive: boolean; priority: number; endAt: Date | null };

export function BannerManager({ initial }: { initial: BannerValue[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/banners", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
        desktopImage: form.get("desktopImage"),
        mobileImage: form.get("mobileImage"),
        ctaText: form.get("ctaText"),
        ctaUrl: form.get("ctaUrl"),
        placement: form.get("placement"),
        priority: Number(form.get("priority")),
        startAt: form.get("startAt") || undefined,
        endAt: form.get("endAt") || undefined,
        isActive: form.get("isActive") === "on",
      }),
    });
    if (!response.ok) { setError((await response.json()).error); return; }
    setOpen(false);
    router.refresh();
  }

  async function remove(id: string) {
    if (!window.confirm("این بنر حذف شود؟")) return;
    await fetch(`/api/admin/banners/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="mt-8">
      <button onClick={() => setOpen(true)} className="h-11 rounded-full bg-[#183d32] px-5 text-sm font-bold text-white">بنر جدید</button>
      {open && <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4"><form onSubmit={submit} className="grid max-h-[90vh] w-full max-w-2xl gap-4 overflow-y-auto rounded-[8px] bg-white p-6"><h2 className="text-xl font-black text-[#183d32]">بنر تبلیغاتی</h2><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-bold">عنوان<input name="title" required className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="text-sm font-bold">موقعیت<select name="placement" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] bg-white px-3"><option value="HOMEPAGE_HERO">هیرو صفحه اصلی</option><option value="HOMEPAGE_PROMOTION">تبلیغ صفحه اصلی</option><option value="CATEGORY">صفحه دسته</option><option value="PRODUCT">صفحه محصول</option><option value="CAMPAIGN">کمپین</option></select></label><label className="text-sm font-bold">تصویر دسکتاپ<input name="desktopImage" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="text-sm font-bold">تصویر موبایل<input name="mobileImage" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="text-sm font-bold">متن دکمه<input name="ctaText" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="text-sm font-bold">لینک دکمه<input name="ctaUrl" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="text-sm font-bold">اولویت<input name="priority" type="number" defaultValue="0" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="text-sm font-bold">شروع<input name="startAt" type="datetime-local" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="text-sm font-bold">پایان<input name="endAt" type="datetime-local" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label><label className="mt-8 flex items-center gap-2 text-sm font-bold"><input name="isActive" type="checkbox" defaultChecked /> فعال</label></div><label className="text-sm font-bold">توضیحات<textarea name="description" rows={3} className="mt-2 w-full rounded border border-[#d8c8b2] p-3" /></label>{error && <p className="text-sm text-red-700">{error}</p>}<div className="flex gap-2"><button type="button" onClick={() => setOpen(false)} className="h-11 flex-1 rounded-full border border-[#d8c8b2]">بستن</button><button className="h-11 flex-1 rounded-full bg-[#183d32] font-bold text-white">ثبت بنر</button></div></form></div>}
      <div className="mt-6 overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">
        {initial.map((banner) => <div key={banner.id} className="flex items-center justify-between border-b border-[#d8c8b2] p-4 text-sm"><div><strong>{banner.title}</strong><p className="mt-1 text-xs text-[#292824]/50">{banner.placement} · اولویت {banner.priority}</p></div><div className="flex gap-3"><span>{banner.isActive ? "فعال" : "غیرفعال"}</span><button onClick={() => remove(banner.id)} className="text-red-700">حذف</button></div></div>)}
      </div>
    </div>
  );
}
