import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { createSessionToken } from "@/lib/auth";

const schema = z.object({ identifier: z.string().trim().min(3), password: z.string().min(1) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات ورود را کامل کنید" }, { status: 400 });
  const { identifier, password } = parsed.data;
  const user = await prisma.user.findFirst({ where: { OR: [{ email: identifier }, { phone: identifier }] } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return NextResponse.json({ error: "ایمیل، شماره موبایل یا رمز عبور نادرست است" }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true, role: user.role });
  response.cookies.set("bagdooni_session", createSessionToken(user.id, user.role), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60, path: "/",
  });
  return response;
}
