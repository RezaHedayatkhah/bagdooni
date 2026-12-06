"use client";

import { useState } from "react";

export function SeoEditor({ initial }: { initial: Record<string, unknown> }) {
  const [values, setValues] = useState({
    title: String(initial.title ?? ""),
    description: String(initial.description ?? ""),
    robots: String(initial.robots ?? "index, follow"),
    ogImage: String(initial.ogImage ?? ""),
    canonicalUrl: String(initial.canonicalUrl ?? "https://bagdooni.ir"),
    organizationName: String(initial.organizationName ?? "بگ دونی"),
  });
  const [message, setMessage] = useState("");
  async function save() {
    const response = await fetch("/api/admin/seo", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: "global", ...values }) });
    setMessage(response.ok ? "تنظیمات سئو ذخیره شد" : "ذخیره ناموفق بود");
  }
  return (
    <div className="mt-8 rounded-[6px] border border-[#d8c8b2] bg-white p-6">
      <div className="grid gap-5 md:grid-cols-2">
        {[
          ["title", "عنوان سایت"],
          ["description", "توضیح پیش‌فرض"],
          ["robots", "Robots"],
          ["ogImage", "تصویر پیش‌فرض اشتراک"],
          ["canonicalUrl", "Canonical اصلی"],
          ["organizationName", "نام سازمان"],
        ].map(([key, label]) => (
          <label key={key} className="text-sm font-bold">{label}<input value={values[key as keyof typeof values]} onChange={(event) => setValues({ ...values, [key]: event.target.value })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
        ))}
      </div>
      {message && <p className="mt-5 text-sm text-[#183d32]">{message}</p>}
      <button onClick={save} className="mt-5 h-12 rounded-full bg-[#183d32] px-8 font-bold text-white">ذخیره سئو</button>
    </div>
  );
}
