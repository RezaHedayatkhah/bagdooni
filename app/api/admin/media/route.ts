import { NextResponse } from "next/server";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/permissions";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export async function POST(request: Request) {
  if (!(await requirePermission("manage_media"))) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  const form = await request.formData();
  const files = form.getAll("files").filter((value): value is File => value instanceof File);
  if (!files.length) return NextResponse.json({ error: "فایلی انتخاب نشده است" }, { status: 400 });
  const uploads: Array<{ id: string; filename: string; url: string; mimeType: string; size: number }> = [];

  for (const file of files) {
    if (!allowedTypes.has(file.type)) return NextResponse.json({ error: "نوع فایل مجاز نیست" }, { status: 400 });
    if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: "حجم هر فایل نباید از ۱۰ مگابایت بیشتر باشد" }, { status: 400 });
    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !["jpg", "jpeg", "png", "webp", "gif"].includes(extension)) return NextResponse.json({ error: "پسوند فایل مجاز نیست" }, { status: 400 });
    const bytes = Buffer.from(await file.arrayBuffer());
    if (bytes.length < 8) return NextResponse.json({ error: "فایل نامعتبر است" }, { status: 400 });
    const filename = `${crypto.randomUUID()}.${extension}`;
    const directory = path.join(process.cwd(), "public", "uploads");
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, filename), bytes);
    const url = `/uploads/${filename}`;
    const media = await prisma.media.create({
      data: { filename: file.name, url, mimeType: file.type, size: file.size },
    });
    uploads.push(media);
  }
  return NextResponse.json({ files: uploads }, { status: 201 });
}
