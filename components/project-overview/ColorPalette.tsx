"use client";

import { useState } from "react";

const colors = [
  { name: "سبز جنگلی تیره", english: "Deep Forest Green", hex: "#183D32", usage: "دکمه‌های اصلی، ناوبری و بخش‌های تیره", reason: "پایه اعتمادآفرین هویت برند و کنتراست اصلی" },
  { name: "عاجی گرم", english: "Warm Ivory", hex: "#F6F1E8", usage: "پس‌زمینه اصلی صفحات", reason: "فضای روشن، آرام و مناسب نمایش پوشاک" },
  { name: "ترراکوتا ملایم", english: "Muted Terracotta", hex: "#C47C5A", usage: "برچسب تخفیف، هایلایت و جزئیات مهم", reason: "اضافه‌کردن گرما بدون غالب‌شدن نسبت به سبز" },
  { name: "شن گرم", english: "Warm Sand", hex: "#D8C8B2", usage: "مرزها، سطح‌های ثانویه و زمینه کارت‌ها", reason: "تفکیک ملایم سطح‌ها و حفظ خنثی‌بودن" },
  { name: "ذغالی", english: "Charcoal", hex: "#292824", usage: "متن اصلی و عنوان‌ها", reason: "خوانایی بالا همراه با ظاهری نرم‌تر از سیاه خالص" },
  { name: "سفید", english: "White", hex: "#FFFFFF", usage: "کارت‌ها، فرم‌ها و سطح‌های روشن", reason: "وضوح محتوا و فضای نفس‌گیر در اجزای رابط" },
] as const;

export function ColorPalette() {
  const [selected, setSelected] = useState<(typeof colors)[number]>(colors[0]);
  return (
    <div>
      <div className="overview-palette-grid">
        {colors.map((color) => (
          <button
            key={color.hex}
            type="button"
            onClick={() => setSelected(color)}
            className={`overview-swatch ${selected.hex === color.hex ? "overview-swatch-active" : ""}`}
            aria-pressed={selected.hex === color.hex}
          >
            <span className="overview-swatch-color" style={{ backgroundColor: color.hex }} />
            <span className="overview-swatch-copy">
              <strong>{color.name}</strong>
              <small dir="ltr">{color.english}</small>
              <b dir="ltr">{color.hex}</b>
            </span>
          </button>
        ))}
      </div>
      <div className="overview-color-detail">
        <div className="overview-color-detail-bar" style={{ backgroundColor: selected.hex }} />
        <div>
          <p className="overview-eyebrow">جزئیات رنگ انتخاب‌شده</p>
          <h3>{selected.name}</h3>
          <p><strong>کاربرد:</strong> {selected.usage}</p>
          <p>{selected.reason}</p>
        </div>
      </div>
    </div>
  );
}
