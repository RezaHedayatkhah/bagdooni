"use client";

import { useState } from "react";

export function SettingsEditor({ initial }: { initial: Record<string, unknown> }) {
  const [values, setValues] = useState<Record<string, string>>({
    storeName: String(initial.storeName ?? "بگ دونی"),
    storeDescription: String(initial.storeDescription ?? ""),
    contactEmail: String(initial.contactEmail ?? ""),
    phone: String(initial.phone ?? ""),
    address: String(initial.address ?? ""),
    currency: String(initial.currency ?? "تومان"),
    defaultShippingCost: String(initial.defaultShippingCost ?? "0"),
    freeShippingThreshold: String(initial.freeShippingThreshold ?? "0"),
    minimumOrderAmount: String(initial.minimumOrderAmount ?? "0"),
    terms: String(initial.terms ?? ""),
    privacy: String(initial.privacy ?? ""),
    returnPolicy: String(initial.returnPolicy ?? ""),
    shippingPolicy: String(initial.shippingPolicy ?? ""),
  });
  const [message, setMessage] = useState("");

  async function save() {
    const response = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    setMessage(response.ok ? "تنظیمات ذخیره شد" : "ذخیره تنظیمات ناموفق بود");
  }

  const field = (key: keyof typeof values, label: string, textarea = false) =>
    textarea ? (
      <label className="block text-sm font-bold">{label}<textarea value={values[key]} onChange={(event) => setValues({ ...values, [key]: event.target.value })} rows={4} className="mt-2 w-full rounded border border-[#d8c8b2] p-3" /></label>
    ) : (
      <label className="block text-sm font-bold">{label}<input value={values[key]} onChange={(event) => setValues({ ...values, [key]: event.target.value })} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
    );

  return (
    <div className="mt-8 space-y-8">
      <section className="rounded-[6px] border border-[#d8c8b2] bg-white p-6">
        <h2 className="mb-5 text-xl font-black text-[#183d32]">اطلاعات عمومی</h2>
        <div className="grid gap-5 md:grid-cols-2">{field("storeName", "نام فروشگاه")}{field("storeDescription", "توضیح فروشگاه")}{field("contactEmail", "ایمیل تماس")}{field("phone", "تلفن")}{field("address", "نشانی")}</div>
      </section>
      <section className="rounded-[6px] border border-[#d8c8b2] bg-white p-6">
        <h2 className="mb-5 text-xl font-black text-[#183d32]">تنظیمات خرید</h2>
        <div className="grid gap-5 md:grid-cols-2">{field("currency", "واحد پول")}{field("defaultShippingCost", "هزینه ارسال پیش‌فرض")}{field("freeShippingThreshold", "حد ارسال رایگان")}{field("minimumOrderAmount", "حداقل مبلغ سفارش")}</div>
      </section>
      <section className="rounded-[6px] border border-[#d8c8b2] bg-white p-6">
        <h2 className="mb-5 text-xl font-black text-[#183d32]">اطلاعات حقوقی</h2>
        <div className="grid gap-5 md:grid-cols-2">{field("terms", "شرایط و قوانین", true)}{field("privacy", "حریم خصوصی", true)}{field("returnPolicy", "سیاست مرجوعی", true)}{field("shippingPolicy", "سیاست ارسال", true)}</div>
      </section>
      {message && <p className="text-sm text-[#183d32]">{message}</p>}
      <button onClick={save} className="h-12 rounded-full bg-[#183d32] px-8 font-bold text-white">ذخیره تنظیمات</button>
    </div>
  );
}
