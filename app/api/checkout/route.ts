import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

const schema = z.object({
  customerName: z.string().trim().min(2),
  customerPhone: z.string().trim().regex(/^09\d{9}$/),
  postalCode: z.string().trim().regex(/^\d{10}$/),
  shippingAddress: z.string().trim().min(10),
  notes: z.string().optional(),
  couponCode: z.string().trim().optional(),
  items: z.array(z.object({
    productId: z.string(),
    variantId: z.string().optional(),
    quantity: z.number().int().positive().max(99),
  })).min(1),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات ارسال یا سبد خرید معتبر نیست" }, { status: 400 });
  const session = await getSession();
  const data = parsed.data;

  try {
    const order = await prisma.$transaction(async (tx) => {
      let subtotal = 0;
      const orderItems: Array<{ productId: string; variantId?: string; name: string; sku: string; unitPrice: number; quantity: number }> = [];

      for (const item of data.items) {
        const product = await tx.product.findUnique({ where: { id: item.productId }, include: { variants: true } });
        if (!product || !product.isActive) throw new Error("یکی از محصولات در دسترس نیست");
        const variant = item.variantId ? product.variants.find((row) => row.id === item.variantId) : null;
        const stock = variant ? variant.stock : product.stock;
        if (stock < item.quantity) throw new Error(`موجودی محصول ${product.name} کافی نیست`);
        subtotal += product.price * item.quantity;
        orderItems.push({
          productId: product.id,
          variantId: variant?.id,
          name: product.name,
          sku: variant?.sku ?? product.sku,
          unitPrice: product.price,
          quantity: item.quantity,
        });

        if (variant) {
          await tx.productVariant.update({ where: { id: variant.id }, data: { stock: { decrement: item.quantity } } });
        } else {
          await tx.product.update({ where: { id: product.id }, data: { stock: { decrement: item.quantity } } });
        }
      }

      let discount = 0;
      if (data.couponCode) {
        const coupon = await tx.coupon.findUnique({ where: { code: data.couponCode.toUpperCase() } });
        if (!coupon || !coupon.isActive || (coupon.expiresAt && coupon.expiresAt < new Date()) || (coupon.maxUses && coupon.usedCount >= coupon.maxUses) || subtotal < coupon.minimumAmount) {
          throw new Error("کد تخفیف معتبر نیست یا شرایط آن برقرار نیست");
        }
        discount = coupon.percentage
          ? Math.min(subtotal, Math.floor(subtotal * coupon.percentage / 100))
          : coupon.fixedAmount ?? 0;
        discount = Math.min(discount, subtotal);
        await tx.coupon.update({ where: { id: coupon.id }, data: { usedCount: { increment: 1 } } });
      }
      const total = subtotal - discount;

      const created = await tx.order.create({
        data: {
          number: `BD-${Date.now().toString().slice(-8)}`,
          userId: session?.userId,
          status: "PENDING",
          subtotal,
          discount,
          shipping: 0,
          total,
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          shippingAddress: data.shippingAddress,
          postalCode: data.postalCode,
          notes: data.notes,
          items: { create: orderItems },
          payment: {
            create: {
              provider: "MOCK",
              status: "PENDING",
              amount: total,
            },
          },
        },
        include: { payment: true },
      });
      return created;
    });
    return NextResponse.json({ ok: true, orderNumber: order.number, note: "این سفارش با درگاه آزمایشی ثبت شد؛ پرداخت واقعی انجام نشده است." });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "ثبت سفارش ناموفق بود" }, { status: 409 });
  }
}
