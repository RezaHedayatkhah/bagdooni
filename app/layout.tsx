import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazirmatn = localFont({
  src: [
    { path: "../public/fonts/Vazirmatn-FD-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const instant = false;

export const metadata: Metadata = {
  metadataBase: new URL("https://bagdooni.ir"),
  title: { default: "بگ دونی | فروشگاه کیف و اکسسوری", template: "%s | بگ دونی" },
  description: "فروشگاه تخصصی کیف زنانه، مردانه، کوله پشتی و اکسسوری در بگ دونی",
  alternates: { canonical: "/" },
  openGraph: {
    title: "بگ دونی",
    description: "کیف مورد علاقه‌ات را در بگ دونی پیدا کن",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>{children}</body>
    </html>
  );
}
