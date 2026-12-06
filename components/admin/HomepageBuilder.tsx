"use client";

import { useState } from "react";

type Section = {
  id?: string;
  type: "HERO" | "FEATURED_CATEGORIES" | "FEATURED_PRODUCTS" | "NEW_ARRIVALS" | "BEST_SELLERS" | "PROMOTION" | "CURATED_COLLECTION" | "BRAND_SHOWCASE" | "BLOG" | "NEWSLETTER" | "CUSTOM";
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaUrl: string;
  layout: string;
  position: number;
  isEnabled: boolean;
};

const types: Section["type"][] = ["HERO", "FEATURED_CATEGORIES", "FEATURED_PRODUCTS", "NEW_ARRIVALS", "BEST_SELLERS", "PROMOTION", "CURATED_COLLECTION", "BRAND_SHOWCASE", "BLOG", "NEWSLETTER", "CUSTOM"];

export function HomepageBuilder({ initial }: { initial: Section[] }) {
  const [sections, setSections] = useState<Section[]>(initial);
  const [message, setMessage] = useState("");

  function add() {
    setSections([...sections, { type: "CUSTOM", title: "بخش جدید", subtitle: "", description: "", image: "", ctaText: "", ctaUrl: "", layout: "GRID", position: sections.length, isEnabled: true }]);
  }

  function move(index: number, offset: number) {
    const target = index + offset;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setSections(copy.map((section, position) => ({ ...section, position })));
  }

  async function save() {
    const response = await fetch("/api/admin/homepage", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sections }) });
    setMessage(response.ok ? "صفحه اصلی ذخیره شد" : "ذخیره ناموفق بود");
  }

  return (
    <div className="mt-8">
      <button onClick={add} className="h-11 rounded-full bg-[#183d32] px-5 text-sm font-bold text-white">افزودن بخش</button>
      <div className="mt-5 space-y-4">
        {sections.map((section, index) => (
          <div key={`${section.type}-${index}`} className="rounded-[6px] border border-[#d8c8b2] bg-white p-5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold">نوع بخش<select value={section.type} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, type: event.target.value as Section["type"] } : row))} className="mr-3 h-10 rounded border border-[#d8c8b2] bg-white px-3">{types.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={section.isEnabled} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, isEnabled: event.target.checked } : row))} /> فعال</label>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <input value={section.title} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, title: event.target.value } : row))} placeholder="عنوان" className="h-11 rounded border border-[#d8c8b2] px-3" />
              <input value={section.subtitle} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, subtitle: event.target.value } : row))} placeholder="زیرعنوان" className="h-11 rounded border border-[#d8c8b2] px-3" />
              <input value={section.ctaText} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, ctaText: event.target.value } : row))} placeholder="متن دکمه" className="h-11 rounded border border-[#d8c8b2] px-3" />
              <input value={section.ctaUrl} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, ctaUrl: event.target.value } : row))} placeholder="لینک دکمه" className="h-11 rounded border border-[#d8c8b2] px-3" />
              <input value={section.image} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, image: event.target.value } : row))} placeholder="تصویر" className="h-11 rounded border border-[#d8c8b2] px-3" />
              <select value={section.layout} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, layout: event.target.value } : row))} className="h-11 rounded border border-[#d8c8b2] bg-white px-3"><option value="GRID">شبکه‌ای</option><option value="EDITORIAL">تحریریه</option><option value="CAROUSEL">اسلاید</option><option value="FULL">تمام عرض</option></select>
            </div>
            <textarea value={section.description} onChange={(event) => setSections(sections.map((row, rowIndex) => rowIndex === index ? { ...row, description: event.target.value } : row))} placeholder="توضیحات" rows={3} className="mt-3 w-full rounded border border-[#d8c8b2] p-3" />
            <div className="mt-3 flex justify-between">
              <button onClick={() => setSections(sections.filter((_, rowIndex) => rowIndex !== index))} className="text-xs text-red-700">حذف بخش</button>
              <div className="flex gap-2"><button onClick={() => move(index, -1)} className="rounded border border-[#d8c8b2] px-3 py-1 text-xs">بالا</button><button onClick={() => move(index, 1)} className="rounded border border-[#d8c8b2] px-3 py-1 text-xs">پایین</button></div>
            </div>
          </div>
        ))}
      </div>
      {message && <p className="mt-5 text-sm text-[#183d32]">{message}</p>}
      <button onClick={save} className="mt-5 h-12 rounded-full bg-[#183d32] px-8 font-bold text-white">ذخیره صفحه اصلی</button>
    </div>
  );
}
