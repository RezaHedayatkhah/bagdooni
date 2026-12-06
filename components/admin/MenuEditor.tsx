"use client";

import { useState } from "react";

type Item = { label: string; url: string; position: number; isActive: boolean };

export function MenuEditor({ initial }: { initial: Record<string, Item[]> }) {
  const [location, setLocation] = useState("HEADER");
  const [name, setName] = useState(location === "HEADER" ? "منوی اصلی" : "منو");
  const [items, setItems] = useState<Item[]>(initial[location] ?? []);
  const [message, setMessage] = useState("");

  function changeLocation(value: string) {
    setLocation(value);
    setName(value === "HEADER" ? "منوی اصلی" : value === "FOOTER" ? "منوی پایین" : "منوی موبایل");
    setItems(initial[value] ?? []);
  }

  async function save() {
    const response = await fetch("/api/admin/menus", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location, name, items: items.map((item, index) => ({ ...item, position: index })) }),
    });
    setMessage(response.ok ? "منو ذخیره شد" : "ذخیره منو ناموفق بود");
  }

  return (
    <div className="mt-8">
      <div className="grid gap-5 rounded-[6px] border border-[#d8c8b2] bg-white p-6">
        <div className="flex flex-wrap gap-2">
          {[["HEADER", "سربرگ"], ["FOOTER", "پایین"], ["MOBILE", "موبایل"]].map(([value, label]) => <button key={value} onClick={() => changeLocation(value)} className={`h-10 rounded-full px-5 text-sm ${location === value ? "bg-[#183d32] text-white" : "border border-[#d8c8b2]"}`}>{label}</button>)}
        </div>
        <label className="text-sm font-bold">نام منو<input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="grid gap-2 rounded border border-[#d8c8b2] p-3 md:grid-cols-[1fr_1fr_auto]">
              <input value={item.label} onChange={(event) => setItems(items.map((row, rowIndex) => rowIndex === index ? { ...row, label: event.target.value } : row))} placeholder="عنوان" className="h-10 rounded border border-[#d8c8b2] px-3" />
              <input value={item.url} onChange={(event) => setItems(items.map((row, rowIndex) => rowIndex === index ? { ...row, url: event.target.value } : row))} placeholder="/products" className="h-10 rounded border border-[#d8c8b2] px-3" />
              <button onClick={() => setItems(items.filter((_, rowIndex) => rowIndex !== index))} className="h-10 px-3 text-xs text-red-700">حذف</button>
            </div>
          ))}
        </div>
        <button onClick={() => setItems([...items, { label: "", url: "/", position: items.length, isActive: true }])} className="h-11 rounded-full border border-[#183d32] text-sm font-bold text-[#183d32]">افزودن آیتم</button>
        {message && <p className="text-sm text-[#183d32]">{message}</p>}
        <button onClick={save} className="h-12 rounded-full bg-[#183d32] font-bold text-white">ذخیره منو</button>
      </div>
    </div>
  );
}
