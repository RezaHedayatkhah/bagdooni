# بگ دونی

فروشگاه فارسی و راست‌به‌چپ کیف و اکسسوری، ساخته‌شده با Next.js 16، Prisma 7 و PostgreSQL.

## اجرای پروژه

```powershell
npm install
npm run db:generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

پس از اجرا، برنامه در آدرس `http://localhost:3000` در دسترس است.

## متغیرهای محیطی

فایل `.env` باید شامل موارد زیر باشد:

```dotenv
DATABASE_URL="postgresql://postgres:1234@localhost:5432/bagdooni"
AUTH_SECRET="یک-رمز-تصادفی-طولانی"
AUTH_URL="http://localhost:3000"
ZARINPAL_MERCHANT_ID=""
ZARINPAL_CALLBACK_URL="http://localhost:3000/api/payments/zarinpal/callback"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

در محیط تولید، `AUTH_SECRET` و آدرس‌های سایت و درگاه را مقداردهی امن کنید.

## داده‌ها و مدیریت پایگاه‌داده

- `npm run db:generate`: ساخت Prisma Client
- `npm run db:migrate -- --name <name>`: ساخت و اعمال migration
- `npm run db:seed`: ورود دسته‌ها، برندها و محصولات دمو فارسی
- `npm run db:studio`: اجرای Prisma Studio

حساب مدیر نمونه بعد از seed:

- ایمیل: `admin@bagdooni.ir`
- رمز عبور: `Bagdooni@123`

این داده‌ها محصولات نمایشی هستند و نباید به‌عنوان موجودی یا اطلاعات تجاری واقعی معرفی شوند.

## پرداخت

ثبت سفارش فعلاً از یک درگاه آزمایشی استفاده می‌کند. برای Zarinpal، پیاده‌سازی در یک لایه Provider قرار گیرد و پس از اضافه‌شدن اطلاعات معتبر سازمانی، درگاه واقعی فعال شود. برنامه هیچ پرداخت موفق جعلی ایجاد نمی‌کند.

## CMS

پنل مدیریت در `/admin` قرار دارد و شامل صفحات، وبلاگ، رسانه، منو، بنر، ساخت صفحه اصلی، سئو، تنظیمات فروشگاه و نقش‌های مدیریتی است.

برای ایجاد داده‌های اولیه CMS و صفحات نمونه، دستور زیر را اجرا کنید:

```powershell
npm run db:seed
```

