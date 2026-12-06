"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Category = { id: string; name: string };
type Brand = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
};

export function AdminProductTools({
  categories,
  brands,
  product,
}: {
  categories: Category[];
  brands: Brand[];
  product?: Product;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  async function deleteProduct(id: string) {
    if (!window.confirm("محصول حذف شود؟")) return;
    const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (response.ok) router.refresh();
  }

  async function updateProduct(id: string, data: { stock?: number; isActive?: boolean; isFeatured?: boolean }) {
    await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    router.refresh();
  }

  if (product) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => updateProduct(product.id, { isActive: !product.isActive })} className="rounded border border-[#d8c8b2] px-3 py-2 text-xs">
          {product.isActive ? "غیرفعال" : "فعال"}
        </button>
        <button onClick={() => updateProduct(product.id, { stock: Math.max(0, product.stock - 1) })} className="rounded border border-[#d8c8b2] px-3 py-2 text-xs">کم کردن موجودی</button>
        <button onClick={() => deleteProduct(product.id)} className="rounded border border-red-200 px-3 py-2 text-xs text-red-700">حذف</button>
      </div>
    );
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        slug: form.get("slug"),
        description: form.get("description"),
        price: Number(form.get("price")),
        compareAtPrice: form.get("compareAtPrice") ? Number(form.get("compareAtPrice")) : null,
        stock: Number(form.get("stock")),
        categoryId: form.get("categoryId"),
        brandId: form.get("brandId") || null,
        sku: form.get("sku"),
        image: form.get("image") || undefined,
      }),
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "ثبت محصول ناموفق بود");
      return;
    }
    event.currentTarget.reset();
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="mt-6 h-11 rounded-full bg-[#183d32] px-5 text-sm font-bold text-white">افزودن محصول</button>
      {open && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4">
          <form onSubmit={submit} className="grid max-h-[90vh] w-full max-w-2xl gap-4 overflow-y-auto rounded-[8px] bg-white p-6">
            <div className="flex items-center justify-between"><h2 className="text-xl font-black text-[#183d32]">محصول جدید</h2><button type="button" onClick={() => setOpen(false)}>بستن</button></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-bold">نام محصول<input name="name" required className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">Slug انگلیسی<input name="slug" required pattern="[a-z0-9-]+" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">SKU<input name="sku" required className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">دسته<select name="categoryId" required className="mt-2 h-11 w-full rounded border border-[#d8c8b2] bg-white px-3">{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
              <label className="text-sm font-bold">برند<select name="brandId" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] bg-white px-3"><option value="">بدون برند</option>{brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}</select></label>
              <label className="text-sm font-bold">قیمت (تومان)<input name="price" type="number" min="0" required className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">قیمت قبل از تخفیف<input name="compareAtPrice" type="number" min="1" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">موجودی<input name="stock" type="number" min="0" required className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold sm:col-span-2">آدرس تصویر HTTPS<input name="image" type="url" className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold sm:col-span-2">توضیحات<textarea name="description" required minLength={10} rows={4} className="mt-2 w-full rounded border border-[#d8c8b2] p-3" /></label>
            </div>
            {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button className="h-12 rounded-full bg-[#183d32] font-bold text-white">ثبت محصول</button>
          </form>
        </div>
      )}
    </>
  );
}
