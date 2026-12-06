import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "bagdooni_session";
export type AdminRole = "ADMIN" | "SUPER_ADMIN" | "CONTENT_MANAGER" | "PRODUCT_MANAGER" | "ORDER_MANAGER";
export type SessionRole = "CUSTOMER" | AdminRole;

export function isAdminRole(role: SessionRole): role is AdminRole {
  return role !== "CUSTOMER";
}

function sign(value: string) {
  return createHmac("sha256", process.env.AUTH_SECRET ?? "development-only-change-me").update(value).digest("base64url");
}

export function createSessionToken(userId: string, role: SessionRole) {
  const payload = Buffer.from(JSON.stringify({ userId, role, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string) {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      userId: string;
      role: SessionRole;
      exp: number;
    };
    return data.exp ? data : null;
  } catch {
    return null;
  }
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return token ? verifySessionToken(token) : null;
}
