import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const instant = false;

export default async function CheckoutSuccess({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const params = await searchParams;
  return (
    <>
      <Header />
      <main className="container-shell py-20 text-center">
        <div className="mx-auto max-w-xl rounded-[8px] border border-[#d8c8b2] bg-white p-10">
          <h1 className="text-3xl font-black text-[#183d32]">سفارش شما ثبت شد</h1>
          {params.order && <p className="mt-4 text-sm">شماره سفارش: <strong dir="ltr">{params.order}</strong></p>}
          <p className="mt-5 leading-8 text-[#292824]/65">این سفارش آزمایشی است و پرداخت واقعی انجام نشده است.</p>
          <Link href="/products" className="mt-7 inline-flex h-12 items-center rounded-full bg-[#183d32] px-6 font-bold text-white">بازگشت به فروشگاه</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
