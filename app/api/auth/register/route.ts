import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { createSessionToken } from "@/lib/auth";

const schema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().regex(/^09\d{9}$/),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات وارد شده معتبر نیست" }, { status: 400 });
  const { name, email, phone, password } = parsed.data;
  const exists = await prisma.user.findFirst({ where: { OR: [{ email }, { phone }] } });
  if (exists) return NextResponse.json({ error: "این ایمیل یا شماره قبلاً ثبت شده است" }, { status: 409 });
  const user = await prisma.user.create({ data: { name, email, phone, passwordHash: await bcrypt.hash(password, 12) } });
  const response = NextResponse.json({ ok: true });
  response.cookies.set("bagdooni_session", createSessionToken(user.id, user.role), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60, path: "/",
  });
  return response;
}
