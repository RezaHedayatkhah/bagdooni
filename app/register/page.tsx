"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        password: form.get("password"),
      }),
    });
    const data = await response.json();
    if (!response.ok) { setError(data.error); return; }
    router.push("/account");
  }

  return (
    <>
      <Header />
      <main className="container-shell grid min-h-[650px] place-items-center py-12">
        <form onSubmit={submit} className="w-full max-w-md rounded-[8px] border border-[#d8c8b2] bg-white p-8">
          <h1 className="text-3xl font-black text-[#183d32]">ثبت‌نام</h1>
          {[
            ["name", "نام و نام خانوادگی", "text"],
            ["email", "ایمیل", "email"],
            ["phone", "شماره موبایل", "tel"],
            ["password", "رمز عبور (حداقل ۸ حرف)", "password"],
          ].map(([name, label, type]) => (
            <label key={name} className="mt-5 block text-sm font-bold">{label}
              <input name={name} type={type} required className="mt-2 h-12 w-full rounded border border-[#d8c8b2] px-4" />
            </label>
          ))}
          {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button className="mt-6 h-12 w-full rounded-full bg-[#183d32] font-bold text-white">ساخت حساب</button>
          <p className="mt-5 text-center text-sm">قبلاً ثبت‌نام کرده‌اید؟ <Link href="/login" className="font-bold text-[#c47c5a]">ورود</Link></p>
        </form>
      </main>
      <Footer />
    </>
  );
}
