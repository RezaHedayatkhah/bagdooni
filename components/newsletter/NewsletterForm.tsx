"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email") }),
    });
    const data = await response.json();
    setLoading(false);
    setMessage(data.message ?? data.error ?? "");
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form onSubmit={submit} className="mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
      <input name="email" type="email" required placeholder="آدرس ایمیل" className="h-12 flex-1 rounded-full border border-[#183d32]/15 bg-white px-5 text-sm" />
      <button disabled={loading} className="h-12 rounded-full bg-[#183d32] px-7 text-sm font-bold text-white disabled:opacity-50">
        {loading ? "در حال ثبت..." : "عضویت"}
      </button>
      {message && <p className="mt-2 w-full text-xs sm:absolute">{message}</p>}
    </form>
  );
}
