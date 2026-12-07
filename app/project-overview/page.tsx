import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Accessibility,
  Boxes,
  CheckCircle2,
  Code2,
  Component,
  Database,
  Filter,
  Heart,
  LayoutGrid,
  Layers3,
  Menu,
  MonitorSmartphone,
  PackageCheck,
  Palette,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tablet,
  Zap,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectOverviewNav } from "@/components/project-overview/ProjectOverviewNav";
import { ColorPalette } from "@/components/project-overview/ColorPalette";

export const metadata: Metadata = {
  title: "معرفی پروژه بگ دونی",
  description: "پروژه دانشگاهی طراحی و پیاده‌سازی فروشگاه اینترنتی بگ دونی",
  alternates: { canonical: "/project-overview" },
};

export const instant = false;

const objectives = [
  [
    "طراحی رابط کاربری مدرن",
    "ساخت یک رابط بصری منظم و حرفه‌ای متناسب با هویت فروشگاه کیف و اکسسوری.",
    LayoutGrid,
  ],
  [
    "بهبود تجربه کاربری",
    "کاهش مراحل جستجو، انتخاب و سفارش و فراهم‌کردن بازخورد شفاف برای اقدامات کاربر.",
    Zap,
  ],
  [
    "ایجاد هویت بصری یکپارچه",
    "استفاده پیوسته از پالت برند، تایپوگرافی فارسی، فاصله‌ها و اجزای بصری.",
    Palette,
  ],
  [
    "طراحی فروشگاه واکنش‌گرا",
    "ارائه تجربه قابل استفاده در مانیتورهای دسکتاپ، تبلت و گوشی همراه.",
    MonitorSmartphone,
  ],
  [
    "ساده‌سازی فرایند خرید",
    "طراحی سبد خرید، انتخاب محصول و ثبت سفارش با مراحل روشن و قابل فهم.",
    ShoppingBag,
  ],
  [
    "مدیریت متمرکز محتوا و محصولات",
    "افزودن سامانه CMS برای مدیریت کالا، سفارش، صفحه‌ها و محتوای سایت.",
    Boxes,
  ],
] as const;

const storeFeatures = [
  "صفحه اصلی و معرفی فروشگاه",
  "دسته‌بندی و جستجوی محصولات",
  "فیلتر و مرتب‌سازی محصولات",
  "صفحه جزئیات و گالری تصاویر",
  "سبد خرید و ثبت سفارش",
  "حساب کاربری و علاقه‌مندی‌ها",
];

const cmsFeatures = [
  "مدیریت محصولات، دسته‌ها و سفارش‌ها",
  "مدیریت مشتریان و موجودی",
  "مدیریت تخفیف‌ها و کوپن‌ها",
  "صفحات، مقالات و تصاویر CMS",
  "ساخت صفحه اصلی و بنرهای تبلیغاتی",
  "تنظیمات سئو و سطح دسترسی",
];

const contentFeatures = [
  "طراحی واکنش‌گرا و راست‌چین",
  "پشتیبانی کامل از متن فارسی",
  "رابط کاربری سازگار با موبایل",
  "مدیریت منوها و محتوای سایت",
  "هویت بصری قابل تنظیم",
];

const technologyGroups = [
  {
    title: "فرانت‌اند",
    items: [
      ["Next.js 16", "App Router و رابط کاربری سمت سرور", LayoutGrid],
      ["React", "ساخت کامپوننت‌های تعاملی", Component],
      ["TypeScript", "ایمنی و خوانایی نوع داده‌ها", Code2],
      ["Tailwind CSS v4", "پیاده‌سازی سیستم طرح و حالت‌های واکنش‌گرا", Palette],
    ],
  },
  {
    title: "پایگاه داده و منطق",
    items: [
      ["Prisma 7", "مدل‌سازی، migration و دسترسی امن به داده", Database],
      ["PostgreSQL", "ذخیره‌سازی رابطه‌ای داده‌های فروشگاه و CMS", Database],
      ["Zod", "اعتبارسنجی ورودی‌ها و APIها", ShieldCheck],
    ],
  },
  {
    title: "اجزای رابط و وضعیت",
    items: [
      ["Zustand", "ذخیره و مدیریت سبد خرید و علاقه‌مندی‌ها", ShoppingBag],
      ["Lucide React", "آیکون‌های سازگار، قابل دسترس و سبک", Component],
      ["React Hook Form", "مدیریت فرم‌های تعاملی", CheckCircle2],
    ],
  },
] as const;

const pages = [
  {
    title: "صفحه اصلی",
    text: "نمایی از هویت فروشگاه، دسته‌ها و پیشنهادها",
    href: "/",
    image:
      "https://images.openai.com/static-rsc-4/AuxyruH4V2ZmnVvGWhCiyBefJ0ZlruofLJZ6kwUAYuDTmEQh42pxlqJpEnrCGGOyZ6JO3JmhdgNm6aHO2zKijJ-diYZgxq6DwLxH0twFOQFPwK3onieTZIGuziL27gQnzTh8T7il1EVw2BurYSXJ6XvbOY2mWi0UCCPnnLloCEhjmsg3l__lM89b0NA3wWgo?purpose=fullsize",
  },
  {
    title: "فهرست محصولات",
    text: "جستجو، فیلتر و مرور کالاها",
    href: "/products",
    image:
      "https://images.openai.com/static-rsc-4/5wQgolhsaL4ol1fRjJxg7P_Q8b8S2D81dft-tAThMDw_9HBRdzAxNgxEJpINFqxFB-vIesbjFdS05ymI1kU_I1Vsf6banmEXWxdP9VCC8m-5WxiIjcptvrX9YwKmrxOhd7K9mpYTaTFiAHvoqgsMpof4x-TdOykZN3WX31HE0gu-7CqwciV-aqYWYi8Px_Bb?purpose=fullsize",
  },
  {
    title: "جزئیات محصول",
    text: "تصاویر، مشخصات، موجودی و انتخاب خرید",
    href: "/products/minimal-shoulder-bag",
    image:
      "https://images.openai.com/static-rsc-4/GiCscyhC0f1ja6jAxL6IPPUWaKYbBxxGbmLpOxn5GYJAZBH75h5ouq3Gb-c-ZLYfPm9XhoJfQjf3ZxK2rqdwbWOTc-a9JYWCU9FytyzbgucGOl4nM87qS7_u7BrqF4-GUeVBn070mE7mqm8Sl9t2tEKNBJg8llH6oh-xghwwWgM-Ps3fvJef0AZkJK-_z_ct?purpose=fullsize",
  },
  {
    title: "سبد خرید",
    text: "تغییر تعداد، حذف و جمع هزینه سفارش",
    href: "/cart",
    image:
      "https://images.openai.com/static-rsc-4/w0zcBTH9AwBagnhYYU5-yvSPdE4qyI1ZYysD0pHFxTIJO72_vmKefml86v1YNZlualZmItgfa-TWNWQe6FBQM8sj0A3ZQzyIRPOCg73_EMI-8tt_6zIMch1nw9mUODcpAA2oB5Q5J3rkTedu_IPBV-F6Mtkjg_vblDTtxEhe0P0vgC88TAR2K6I13NtLslMc?purpose=fullsize",
  },
  {
    title: "تکمیل سفارش",
    text: "اطلاعات ارسال و خلاصه نهایی خرید",
    href: "/checkout",
    image:
      "https://images.openai.com/static-rsc-4/Z3m85rf8SMiVqnqEigAtDcWRv7UYJqa8GSRgRjsMofGlpVTgGoy8FVkjs9LLoytoTtnH_EY94t6Uu0r-d5YYimdMYDbb9N07VA2RX-SssSG7wb1MDdc1Yfr4MaYAw6lulIKfM0NeTk3A0fJnoJq2y6wo7yycgMMzWJMZhyN7ccy9ZjiobDii7tIoLaQovYjf?purpose=fullsize",
  },
  {
    title: "حساب کاربری",
    text: "اطلاعات حساب و سابقه سفارش‌ها",
    href: "/account",
    image:
      "https://images.openai.com/static-rsc-4/eiMUYYhMH-RR6NkUKA_qmHq9MKRh-gJWXxzu29qRzSIzX4wrziUNHuDf0hFPU1qsgnnIhreEcd4aYEdPfxPoNiLAPYMmspP9p7RzvnIPbeZyYawesosMF1Yq4XvdOLSFFtLh4xgTaPSYiuqLDjQUtFVQfrEVjS2I-nOGlnuKWZAkpqyc5NN6iPKg6Soznk5I?purpose=fullsize",
  },
  {
    title: "مجله بگ دونی",
    text: "مقاله‌ها و راهنمای‌های مرتبط با استایل",
    href: "/blog",
    image:
      "https://images.openai.com/static-rsc-4/ft89Hucbk0v3BabdKGqJ0vlrJAp2_fJ-2nAi3oY4qO15b7Ad3KHHk7_-7qWWVi2JX0Z_vitax2egYlKmm9bUFvh-eHFb0OkkfM8lqr37h4-eLnhs0Wnq1K2RBfVcmKZH-yR7_N-TWaeTvlLplDL5fNwupITmCdf-6LpKPuBjCsEgqZ0PD4oqBN8kNkGMccCX?purpose=fullsize",
  },
] as const;

function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <header className="overview-section-heading" id={id}>
      <p>{eyebrow}</p>
      <h2>{title}</h2>
    </header>
  );
}

function FeatureGroup({
  title,
  items,
  accent,
}: {
  title: string;
  items: readonly string[];
  accent: "green" | "sand" | "terracotta";
}) {
  return (
    <article className={`overview-feature-group overview-feature-${accent}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <CheckCircle2 size={17} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function MiniWebsitePreview() {
  return (
    <div className="overview-browser" aria-label="پیش‌نمایش رابط سایت بگ دونی">
      <div className="overview-browser-bar">
        <span />
        <span />
        <span />
        <b dir="ltr">bagdooni.ir</b>
      </div>
      <div className="overview-browser-nav">
        <strong>بگ دونی</strong>
        <div>
          <i />
          <i />
          <i />
        </div>
        <Search size={13} />
      </div>
      <div className="overview-browser-content">
        <div className="overview-browser-copy">
          <small>مجموعه جدید</small>
          <h3>استایل تو، امضای تو</h3>
          <span />
        </div>
        <div className="overview-browser-image">
          <Image
            src="https://images.openai.com/static-rsc-4/AuxyruH4V2ZmnVvGWhCiyBefJ0ZlruofLJZ6kwUAYuDTmEQh42pxlqJpEnrCGGOyZ6JO3JmhdgNm6aHO2zKijJ-diYZgxq6DwLxH0twFOQFPwK3onieTZIGuziL27gQnzTh8T7il1EVw2BurYSXJ6XvbOY2mWi0UCCPnnLloCEhjmsg3l__lM89b0NA3wWgo?purpose=fullsize"
            alt="پیش‌نمایش هویتی کیف"
            fill
            sizes="300px"
          />
        </div>
      </div>
    </div>
  );
}

export default function ProjectOverviewPage() {
  return (
    <>
      <Header />
      <main className="overview-page">
        <ProjectOverviewNav />

        <section className="overview-cover">
          <div className="overview-container overview-cover-grid">
            <div className="overview-cover-copy">
              <div className="overview-project-badge">
                <span>پروژه درس</span>
                <b>مهندسی کامپیوتر</b>
              </div>
              <p className="overview-wordmark">
                بگ دونی <span dir="ltr">Bagdooni</span>
              </p>
              <h1>بگ دونی؛ تجربه‌ای متفاوت از خرید آنلاین کیف</h1>
              <p className="overview-lead">
                طراحی و پیاده‌سازی یک فروشگاه اینترنتی مدرن با تمرکز بر تجربه
                کاربری، هویت بصری منسجم و رابط کاربری ساده و کاربردی.
              </p>
              <div className="overview-academic-card">
                <div>
                  <span>عنوان پروژه</span>
                  <strong>
                    طراحی و پیاده‌سازی فروشگاه اینترنتی کیف و اکسسوری بگ دونی
                  </strong>
                </div>
                <div>
                  <span>دانشجو</span>
                  <strong>مرجان فرجی</strong>
                </div>
                <div>
                  <span>شماره دانشجویی</span>
                  <strong dir="ltr">402744501</strong>
                </div>
                <div>
                  <span>استاد راهنما</span>
                  <strong>علی براتی</strong>
                </div>
                <div>
                  <span>درس</span>
                  <strong>درس پروژه</strong>
                </div>
                <div>
                  <span>رشته تحصیلی</span>
                  <strong>مهندسی کامپیوتر</strong>
                </div>
              </div>
            </div>
            <div className="overview-cover-visual">
              <MiniWebsitePreview />
              <div className="overview-cover-photo">
                <Image
                  src="https://images.openai.com/static-rsc-4/XNbvzNGCTN2gMEkl2AUB_0QRGxxCZm9QysNmQfBxW-tb2JGdqI-2qgqDL8bfKM32L6_ApcImSmf3uCFHGsPDQW6cQ-eL_DlknshD4jrJhki76pjOWeItQM0epW82zWcTdgxNzIS8W-k6wVghNAZJJk11YudGmirX-7HqUjEufOyGOaT9udmGXts0-iynNdxv?purpose=fullsize"
                  alt="کیف مدرن برای کاور پروژه بگ دونی"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="overview-section" id="introduction">
          <div className="overview-container">
            <SectionHeading
              eyebrow="01 / معرفی"
              title="معرفی پروژه"
              id="introduction"
            />
            <div className="overview-intro-grid">
              <div className="overview-intro-copy">
                <p className="overview-drop-copy">
                  بگ دونی یک فروشگاه اینترنتی تخصصی در زمینه عرضه انواع کیف و
                  اکسسوری است که با هدف ایجاد تجربه‌ای ساده، جذاب و کاربردی برای
                  خرید آنلاین طراحی شده است.
                </p>
                <p>
                  این پروژه با ترکیب هویت بصری مد، رابط کاربری راست‌چین و معماری
                  وب مدرن، بستری یکپارچه برای فروش محصولات، مدیریت سفارش‌ها و
                  انتشار محتوای فروشگاه ارائه می‌کند.
                </p>
              </div>
              <div className="overview-motivations">
                {[
                  "ایجاد بستری برای خرید آنلاین انواع کیف",
                  "نمایش حرفه‌ای و جذاب محصولات",
                  "ساده‌سازی جستجو و انتخاب محصول",
                  "بهبود تجربه خرید در موبایل و دسکتاپ",
                  "فراهم‌کردن مدیریت محصولات و سفارش‌ها",
                ].map((item, index) => (
                  <div key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="overview-section overview-section-soft"
          id="objectives"
        >
          <div className="overview-container">
            <SectionHeading
              eyebrow="02 / مسیر پروژه"
              title="اهداف پروژه"
              id="objectives"
            />
            <div className="overview-objectives-grid">
              {objectives.map(([title, text, Icon], index) => (
                <article className="overview-objective-card" key={title}>
                  <div className="overview-objective-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="overview-section" id="features">
          <div className="overview-container">
            <SectionHeading
              eyebrow="03 / قابلیت‌ها"
              title="امکانات و قابلیت‌های فروشگاه"
              id="features"
            />
            <div className="overview-feature-grid">
              <FeatureGroup
                title="امکانات فروشگاه"
                items={storeFeatures}
                accent="green"
              />
              <FeatureGroup
                title="امکانات مدیریتی"
                items={cmsFeatures}
                accent="sand"
              />
              <FeatureGroup
                title="طراحی و محتوا"
                items={contentFeatures}
                accent="terracotta"
              />
            </div>
          </div>
        </section>

        <section className="overview-section overview-section-dark" id="design">
          <div className="overview-container">
            <SectionHeading
              eyebrow="04 / طراحی بصری"
              title="سیستم طراحی و هویت بصری"
              id="design"
            />
            <ColorPalette />

            <div className="overview-design-grid">
              <article className="overview-type-card">
                <p className="overview-eyebrow">تایپوگرافی / Vazirmatn</p>
                <div className="overview-type-scale">
                  <div>
                    <span>عنوان اصلی</span>
                    <h3>کیف مورد علاقه‌ات را پیدا کن</h3>
                  </div>
                  <div>
                    <span>عنوان بخش</span>
                    <h4>پیشنهادهای منتخب</h4>
                  </div>
                  <div>
                    <span>متن بدنه</span>
                    <p>انتخابی دقیق برای استایل‌های روزانه و لحظه‌های خاص.</p>
                  </div>
                  <div>
                    <span>متن ثانویه</span>
                    <small>جزئیات محصول، موجودی و اطلاعات تکمیلی</small>
                  </div>
                </div>
                <button type="button">دکمه نمونه</button>
              </article>

              <article className="overview-token-card">
                <p className="overview-eyebrow">فاصله، شعاع و سطح</p>
                <div className="overview-spacing-demo">
                  <span>فضای بخش 80px</span>
                  <i />
                  <i />
                  <i />
                </div>
                <div className="overview-radius-row">
                  <div>
                    <i className="radius-small" />
                    <span>کوچک · 4px</span>
                  </div>
                  <div>
                    <i className="radius-medium" />
                    <span>متوسط · 6px</span>
                  </div>
                  <div>
                    <i className="radius-large" />
                    <span>بزرگ · 8px</span>
                  </div>
                  <div>
                    <i className="radius-full" />
                    <span>کامل</span>
                  </div>
                </div>
              </article>
            </div>

            <div className="overview-surfaces-demo">
              <article>
                <p>کارت استاندارد</p>
                <h3>مرز ملایم و فضای داخلی منظم</h3>
                <span>surface / border / padding</span>
              </article>
              <article className="overview-surface-elevated">
                <p>کارت برجسته</p>
                <h3>سایه محدود برای تفکیک محتوا</h3>
                <span>subtle shadow</span>
              </article>
              <article className="overview-surface-inverse">
                <p>سطح اصلی برند</p>
                <h3>سبز جنگلی برای خوانایی بالا</h3>
                <span>#183D32</span>
              </article>
            </div>
          </div>
        </section>

        <section className="overview-section" id="components">
          <div className="overview-container">
            <SectionHeading
              eyebrow="05 / اجزای قابل استفاده"
              title="الگوها و اجزای رابط کاربری"
              id="components"
            />
            <div className="overview-components-grid">
              <article className="overview-component-card">
                <p>دکمه‌ها</p>
                <button className="overview-primary-demo">افزودن به سبد</button>
                <button className="overview-secondary-demo">
                  مشاهده جزئیات
                </button>
              </article>
              <article className="overview-component-card">
                <p>ورودی و جستجو</p>
                <label>
                  <Search size={16} />
                  <input aria-label="نمونه جستجو" placeholder="جستجوی کیف..." />
                </label>
              </article>
              <article className="overview-component-card overview-product-demo">
                <p>کارت محصول</p>
                <div className="overview-mini-product">
                  <div className="overview-mini-product-image">
                    <Image
                      src="https://dkstatics-public.digikala.com/digikala-products/3f88c701ac92114f0b37ad44f5ad474c286e5601_1787409276.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/quality,q_90"
                      alt="نمونه کارت محصول"
                      fill
                      sizes="180px"
                    />
                    <span>۱۵٪ تخفیف</span>
                  </div>
                  <strong>کیف دوشی مینیمال</strong>
                  <small>۲٬۸۹۰٬۰۰۰ تومان</small>
                </div>
              </article>
              <article className="overview-component-card">
                <p>کنترل تعداد و فیلتر</p>
                <div className="overview-demo-controls">
                  <div className="overview-quantity">
                    <button type="button">−</button>
                    <b>۱</b>
                    <button type="button">+</button>
                  </div>
                  <button type="button" className="overview-filter-chip">
                    <Filter size={14} /> فقط موجود
                  </button>
                </div>
              </article>
              <article className="overview-component-card">
                <p>ناوبری و مسیر صفحه</p>
                <nav
                  className="overview-breadcrumb"
                  aria-label="نمونه مسیر صفحه"
                >
                  <span>فروشگاه</span>
                  <b>/</b>
                  <span>کیف زنانه</span>
                  <b>/</b>
                  <strong>جزئیات</strong>
                </nav>
                <div className="overview-mini-nav">
                  <strong>بگ دونی</strong>
                  <Menu size={18} />
                  <Heart size={18} />
                  <ShoppingBag size={18} />
                </div>
              </article>
              <article className="overview-component-card">
                <p>بازخورد و وضعیت</p>
                <div className="overview-toast">
                  <CheckCircle2 size={18} />
                  <span>محصول به سبد اضافه شد</span>
                </div>
                <div className="overview-modal">
                  <span>حذف محصول؟</span>
                  <div>
                    <button type="button">انصراف</button>
                    <button type="button">تایید حذف</button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="overview-section overview-section-soft"
          id="principles"
        >
          <div className="overview-container">
            <SectionHeading
              eyebrow="06 / تجربه کاربری"
              title="اصول طراحی رابط و تجربه کاربری"
              id="principles"
            />
            <div className="overview-principles-grid">
              {[
                [
                  Accessibility,
                  "دسترسی‌پذیری",
                  "خوانایی تایپوگرافی، کنتراست مناسب، HTML معنایی و تعامل قابل استفاده با کیبورد.",
                ],
                [
                  Layers3,
                  "سادگی و وضوح",
                  "حذف عناصر اضافی و حفظ تمرکز کاربر بر جستجو، انتخاب و خرید.",
                ],
                [
                  LayoutGrid,
                  "سلسله‌مراتب بصری",
                  "هدایت توجه با اندازه عنوان، فاصله، رنگ و بازنمایی وضعیت.",
                ],
                [
                  Palette,
                  "یکپارچگی طراحی",
                  "پالت، شعاع‌ها، کارت‌ها و دکمه‌ها در تمام صفحات به شکل یکنواخت تکرار می‌شوند.",
                ],
                [
                  MonitorSmartphone,
                  "واکنش‌گرایی",
                  "ساختار از نمایش سه‌ستونه تا شبکه دوستونه و چیدمان تک‌ستونه تغییر می‌کند.",
                ],
                [
                  PackageCheck,
                  "سهولت استفاده",
                  "فرایندهای سبد خرید، فیلتر، نمایش محصول و ثبت سفارش کوتاه و قابل پیش‌بینی هستند.",
                ],
              ].map(([Icon, title, text]) => {
                const PrincipleIcon = Icon as typeof Accessibility;
                return (
                  <article key={String(title)}>
                    <div>
                      <PrincipleIcon size={23} />
                    </div>
                    <h3>{String(title)}</h3>
                    <p>{String(text)}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="overview-section" id="responsive">
          <div className="overview-container">
            <SectionHeading
              eyebrow="07 / واکنش‌گرایی"
              title="طراحی واکنش‌گرا"
              id="responsive"
            />
            <div className="overview-devices">
              <article className="overview-device-desktop">
                <div className="overview-device-label">
                  <MonitorSmartphone size={18} />
                  <span>دسکتاپ</span>
                </div>
                <div className="overview-desktop-frame">
                  <div className="overview-frame-nav">
                    <b>بگ دونی</b>
                    <span />
                    <span />
                    <Search size={12} />
                  </div>
                  <div className="overview-frame-hero">
                    <div>
                      <i />
                      <i />
                      <i />
                    </div>
                    <span />
                  </div>
                  <div className="overview-frame-products">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </article>
              <article className="overview-device-tablet">
                <div className="overview-device-label">
                  <Tablet size={18} />
                  <span>تبلت</span>
                </div>
                <div className="overview-tablet-frame">
                  <div className="overview-frame-nav">
                    <b>بگ دونی</b>
                    <Menu size={12} />
                  </div>
                  <div className="overview-frame-hero">
                    <div>
                      <i />
                      <i />
                    </div>
                    <span />
                  </div>
                  <div className="overview-frame-products">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </article>
              <article className="overview-device-mobile">
                <div className="overview-device-label">
                  <Smartphone size={18} />
                  <span>موبایل</span>
                </div>
                <div className="overview-mobile-frame">
                  <div className="overview-frame-nav">
                    <Menu size={10} />
                    <b>بگ دونی</b>
                    <Search size={10} />
                  </div>
                  <div className="overview-mobile-hero" />
                  <div className="overview-mobile-cards">
                    <i />
                    <i />
                  </div>
                  <div className="overview-mobile-cards">
                    <i />
                    <i />
                  </div>
                </div>
              </article>
            </div>
            <div className="overview-responsive-notes">
              <p>
                <strong>ناوبری</strong> از منوی کامل دسکتاپ به منوی موبایل تغییر
                می‌کند.
              </p>
              <p>
                <strong>شبکه محصولات</strong> از چهار ستون به سه، دو و در موبایل
                دو ستون تبدیل می‌شود.
              </p>
              <p>
                <strong>فاصله‌ها</strong> با عرض صفحه کم و زیاد می‌شوند تا
                خوانایی حفظ شود.
              </p>
            </div>
          </div>
        </section>

        <section className="overview-section overview-section-soft" id="pages">
          <div className="overview-container">
            <SectionHeading
              eyebrow="08 / معماری محتوایی"
              title="صفحات اصلی پروژه"
              id="pages"
            />
            <div className="overview-pages-grid">
              {pages.map((page) => (
                <Link
                  key={page.title}
                  href={page.href}
                  className="overview-page-card"
                >
                  <div className="overview-page-image">
                    <Image
                      src={page.image}
                      alt={`پیش‌نمایش ${page.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div>
                    <h3>{page.title}</h3>
                    <p>{page.text}</p>
                    <span>
                      بازدید صفحه <ArrowLeft size={15} />
                    </span>
                  </div>
                </Link>
              ))}
              <article className="overview-page-card overview-admin-preview">
                <div className="overview-admin-preview-ui">
                  <aside>
                    <b>پنل بگ دونی</b>
                    <i />
                    <i />
                    <i />
                    <i />
                  </aside>
                  <div>
                    <span />
                    <div>
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
                <div>
                  <h3>داشبورد مدیریتی</h3>
                  <p>محصولات، سفارش‌ها، CMS و گزارش‌های فروشگاه</p>
                  <span>پیش‌نمایش محدود</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="overview-section" id="technology">
          <div className="overview-container">
            <SectionHeading
              eyebrow="09 / پیاده‌سازی"
              title="فناوری‌های استفاده‌شده"
              id="technology"
            />
            <div className="overview-technology-grid">
              {technologyGroups.map((group) => (
                <article key={group.title}>
                  <p className="overview-eyebrow">{group.title}</p>
                  {group.items.map(([name, description, Icon]) => {
                    const TechIcon = Icon as typeof LayoutGrid;
                    return (
                      <div className="overview-tech-item" key={name}>
                        <div>
                          <TechIcon size={20} />
                        </div>
                        <div>
                          <h3>{name}</h3>
                          <p>{description}</p>
                        </div>
                      </div>
                    );
                  })}
                </article>
              ))}
            </div>
            <p className="overview-stack-note">
              <strong>نکته معماری:</strong> مسیرهای CMS و فروشگاه از Next.js 16
              App Router استفاده می‌کنند و دسترسی‌های مدیریتی در سمت سرور با
              مجوزهای تعریف‌شده بررسی می‌شوند.
            </p>
          </div>
        </section>

        <section className="overview-conclusion" id="conclusion">
          <div className="overview-container overview-conclusion-grid">
            <div>
              <p className="overview-eyebrow">جمع‌بندی پروژه</p>
              <h2>نتیجه</h2>
              <p>
                بگ دونی با هدف ارائه یک تجربه مدرن از خرید آنلاین کیف و اکسسوری
                طراحی شده است. پروژه هویت بصری یکپارچه، طراحی واکنش‌گرا،
                استفاده‌پذیری بالا و سامانه مدیریت محتوا را در یک معماری قابل
                توسعه گرد هم آورده است.
              </p>
              <Link href="/" className="overview-conclusion-link">
                مشاهده وب‌سایت <ArrowLeft size={17} />
              </Link>
            </div>
            <div className="overview-final-brand">
              <span>بگ دونی</span>
              <b dir="ltr">Bagdooni</b>
              <a
                href="https://bagdooni.ir"
                target="_blank"
                rel="noreferrer"
                dir="ltr"
              >
                bagdooni.ir
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
