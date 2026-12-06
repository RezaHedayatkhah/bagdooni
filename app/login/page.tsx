"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: form.get("identifier"), password: form.get("password") }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) { setError(data.error); return; }
    router.push(data.role && data.role !== "CUSTOMER" ? "/admin" : "/account");
  }

  return (
    <>
      <Header />
      <main className="container-shell grid min-h-[650px] place-items-center py-12">
        <form onSubmit={submit} className="w-full max-w-md rounded-[8px] border border-[#d8c8b2] bg-white p-8">
          <h1 className="text-3xl font-black text-[#183d32]">ورود به حساب</h1>
          <label className="mt-7 block text-sm font-bold">ایمیل یا شماره موبایل
            <input name="identifier" required className="mt-2 h-12 w-full rounded border border-[#d8c8b2] px-4" />
          </label>
          <label className="mt-5 block text-sm font-bold">رمز عبور
            <input name="password" type="password" required className="mt-2 h-12 w-full rounded border border-[#d8c8b2] px-4" />
          </label>
          {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button disabled={loading} className="mt-6 h-12 w-full rounded-full bg-[#183d32] font-bold text-white">
            {loading ? "در حال ورود..." : "ورود"}
          </button>
          <p className="mt-5 text-center text-sm">حساب ندارید؟ <Link href="/register" className="font-bold text-[#c47c5a]">ثبت‌نام کنید</Link></p>
        </form>
      </main>
      <Footer />
    </>
  );
}
