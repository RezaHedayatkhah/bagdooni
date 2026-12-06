import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const schema = z.object({ email: z.string().trim().toLowerCase().email() });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "آدرس ایمیل معتبر نیست" }, { status: 400 });
  await prisma.newsletterSubscriber.upsert({
    where: { email: parsed.data.email },
    update: { isActive: true },
    create: { email: parsed.data.email },
  });
  return NextResponse.json({ message: "عضویت شما با موفقیت ثبت شد" });
}
