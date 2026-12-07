"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

type Category = { id: string; name: string };
type Brand = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  categoryId: string;
  brandId: string | null;
  sku: string;
  image: string;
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
  const [saving, setSaving] = useState(false);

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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const image = String(form.get("image") ?? "");

    try {
      const response = await fetch(product ? `/api/admin/products/${product.id}` : "/api/admin/products", {
        method: product ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name") ?? ""),
          slug: String(form.get("slug") ?? ""),
          description: String(form.get("description") ?? ""),
          price: Number(form.get("price")),
          compareAtPrice: form.get("compareAtPrice") ? Number(form.get("compareAtPrice")) : null,
          stock: Number(form.get("stock")),
          categoryId: String(form.get("categoryId") ?? ""),
          brandId: form.get("brandId") || null,
          sku: String(form.get("sku") ?? ""),
          image: product ? image || null : image || undefined,
          ...(product ? { isActive: form.has("isActive"), isFeatured: form.has("isFeatured") } : {}),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(typeof data.error === "string" ? data.error : "ذخیره محصول ناموفق بود");
        return;
      }

      if (!product) formElement.reset();
      setOpen(false);
      router.refresh();
    } catch {
      setError("ارتباط با سرور برقرار نشد");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {product ? (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setOpen(true)} className="rounded border border-[#d8c8b2] px-3 py-2 text-xs">ویرایش</button>
          <button type="button" onClick={() => updateProduct(product.id, { isActive: !product.isActive })} className="rounded border border-[#d8c8b2] px-3 py-2 text-xs">
            {product.isActive ? "غیرفعال" : "فعال"}
          </button>
          <button type="button" onClick={() => updateProduct(product.id, { stock: Math.max(0, product.stock - 1) })} className="rounded border border-[#d8c8b2] px-3 py-2 text-xs">کم کردن موجودی</button>
          <button type="button" onClick={() => deleteProduct(product.id)} className="rounded border border-red-200 px-3 py-2 text-xs text-red-700">حذف</button>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="mt-6 h-11 rounded-full bg-[#183d32] px-5 text-sm font-bold text-white">افزودن محصول</button>
      )}
      {open && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4">
          <form onSubmit={submit} className="grid max-h-[90vh] w-full max-w-2xl gap-4 overflow-y-auto rounded-[8px] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-[#183d32]">{product ? "ویرایش محصول" : "محصول جدید"}</h2>
              <button type="button" onClick={() => setOpen(false)}>بستن</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-bold">نام محصول<input name="name" required minLength={2} defaultValue={product?.name} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">Slug انگلیسی<input name="slug" required pattern="[a-z0-9-]+" defaultValue={product?.slug} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">SKU<input name="sku" required minLength={2} defaultValue={product?.sku} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">دسته<select name="categoryId" required defaultValue={product?.categoryId ?? categories[0]?.id ?? ""} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] bg-white px-3">{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
              <label className="text-sm font-bold">برند<select name="brandId" defaultValue={product?.brandId ?? ""} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] bg-white px-3"><option value="">بدون برند</option>{brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}</select></label>
              <label className="text-sm font-bold">قیمت (تومان)<input name="price" type="number" min="0" required defaultValue={product?.price} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">قیمت قبل از تخفیف<input name="compareAtPrice" type="number" min="1" defaultValue={product?.compareAtPrice ?? ""} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold">موجودی<input name="stock" type="number" min="0" required defaultValue={product?.stock} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold sm:col-span-2">آدرس تصویر HTTPS<input name="image" type="url" defaultValue={product?.image} className="mt-2 h-11 w-full rounded border border-[#d8c8b2] px-3" /></label>
              <label className="text-sm font-bold sm:col-span-2">توضیحات<textarea name="description" required minLength={10} defaultValue={product?.description} rows={4} className="mt-2 w-full rounded border border-[#d8c8b2] p-3" /></label>
              {product && (
                <div className="flex gap-6 text-sm sm:col-span-2">
                  <label className="flex items-center gap-2"><input name="isActive" type="checkbox" defaultChecked={product.isActive} />فعال</label>
                  <label className="flex items-center gap-2"><input name="isFeatured" type="checkbox" defaultChecked={product.isFeatured} />محصول ویژه</label>
                </div>
              )}
            </div>
            {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button disabled={saving} className="h-12 rounded-full bg-[#183d32] font-bold text-white disabled:opacity-60">
              {saving ? "در حال ذخیره..." : product ? "ذخیره تغییرات" : "ثبت محصول"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
