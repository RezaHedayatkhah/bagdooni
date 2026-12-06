"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export type MediaItem = { id: string; filename: string; url: string; mimeType: string; size: number; alt: string | null; createdAt: Date };

export function MediaLibrary({ initial }: { initial: MediaItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const filtered = initial.filter((item) => item.filename.includes(query));

  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files?.length) return;
    setUploading(true);
    setError("");
    const form = new FormData();
    Array.from(files).forEach((file) => form.append("files", file));
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = await response.json();
    setUploading(false);
    if (!response.ok) { setError(data.error ?? "بارگذاری ناموفق بود"); return; }
    router.refresh();
  }

  async function updateAlt(media: MediaItem) {
    const alt = window.prompt("متن جایگزین تصویر", media.alt ?? media.filename);
    if (alt === null) return;
    await fetch(`/api/admin/media/${media.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ alt }) });
    router.refresh();
  }

  async function remove(media: MediaItem) {
    if (!window.confirm("این رسانه حذف شود؟")) return;
    const response = await fetch(`/api/admin/media/${media.id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "حذف ناموفق بود");
      return;
    }
    router.refresh();
  }

  async function copy(url: string) {
    await navigator.clipboard.writeText(`${window.location.origin}${url}`);
  }

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-3">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جستجو در نام فایل" className="h-11 w-64 rounded border border-[#d8c8b2] bg-white px-4" />
        <label className="h-11 cursor-pointer rounded-full bg-[#183d32] px-5 pt-3 text-sm font-bold text-white">{uploading ? "در حال بارگذاری..." : "بارگذاری تصویر"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="hidden" onChange={upload} /></label>
      </div>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {filtered.map((media) => (
          <article key={media.id} className="overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">
            <div className="relative aspect-square bg-[#e9e1d3]"><Image src={media.url} alt={media.alt ?? media.filename} fill sizes="20vw" className="object-cover" /></div>
            <div className="p-3">
              <p className="truncate text-xs font-bold">{media.filename}</p>
              <p className="mt-1 text-[11px] text-[#292824]/50">{Math.max(1, Math.round(media.size / 1024))} کیلوبایت</p>
              <div className="mt-3 grid grid-cols-3 gap-1 text-[11px]">
                <button onClick={() => copy(media.url)} className="rounded border border-[#d8c8b2] py-2">کپی</button>
                <button onClick={() => updateAlt(media)} className="rounded border border-[#d8c8b2] py-2">Alt</button>
                <button onClick={() => remove(media)} className="rounded border border-red-200 py-2 text-red-700">حذف</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && <p className="mt-10 rounded-[6px] border border-[#d8c8b2] bg-white py-16 text-center text-sm text-[#292824]/55">رسانه‌ای یافت نشد.</p>}
    </div>
  );
}
