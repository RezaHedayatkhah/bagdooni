"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

type CategoryImage = { id: string; name: string; image: string | null };

export function CategoryImageEditor({ category }: { category: CategoryImage }) {
  const router = useRouter();
  const [image, setImage] = useState(category.image ?? "");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(`/api/admin/categories/${category.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: image.trim() || null }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.error ?? "ذخیره تصویر دسته‌بندی ناموفق بود");
        return;
      }

      setMessage("تصویر دسته‌بندی ذخیره شد");
      router.refresh();
    } catch {
      setMessage("ارتباط با سرور برقرار نشد");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {image && (
        <div className="relative h-16 w-14 overflow-hidden rounded border border-[#d8c8b2] bg-[#e9e1d3]">
          <Image src={image} alt={category.name} fill unoptimized sizes="56px" className="object-cover" />
        </div>
      )}
      <label className="min-w-48 flex-1 text-xs font-bold">
        آدرس تصویر
        <input
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="آدرس رسانه یا لینک تصویر"
          className="mt-1 h-10 w-full rounded border border-[#d8c8b2] px-3 text-sm font-normal"
        />
      </label>
      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="h-10 rounded-full bg-[#183d32] px-4 text-xs font-bold text-white disabled:opacity-60"
      >
        {saving ? "در حال ذخیره..." : "ذخیره تصویر"}
      </button>
      {message && <p role="status" className="w-full text-xs text-[#183d32]">{message}</p>}
    </div>
  );
}
