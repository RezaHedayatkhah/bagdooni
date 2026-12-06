import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { prisma } from "@/lib/db";
import { connection } from "next/server";

export const metadata: Metadata = { title: "مجله بگ دونی", description: "راهنماها، الهام‌های استایل و تازه‌های بگ دونی" };
export const instant = false;

export default async function BlogPage() {
  await connection();
  const now = new Date();
  const posts = await prisma.blogPost.findMany({
    where: { OR: [{ status: "PUBLISHED", publishedAt: { lte: now } }, { status: "SCHEDULED", scheduledAt: { lte: now } }] },
    include: { category: true, author: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <>
      <Header />
      <main className="container-shell py-12">
        <p className="text-sm text-[#c47c5a]">مجله بگ دونی</p>
        <h1 className="mt-2 text-4xl font-black text-[#183d32]">تازه‌های استایل و خرید</h1>
        {posts.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id}>
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-[6px] bg-[#e9e1d3]">
                  {post.featuredImage ? <Image src={post.featuredImage} alt={post.title} fill sizes="33vw" className="object-cover" /> : null}
                </Link>
                {post.category && <p className="mt-4 text-xs text-[#c47c5a]">{post.category.name}</p>}
                <Link href={`/blog/${post.slug}`}><h2 className="mt-2 text-xl font-black leading-8 text-[#183d32]">{post.title}</h2></Link>
                {post.excerpt && <p className="mt-3 line-clamp-2 text-sm leading-7 text-[#292824]/60">{post.excerpt}</p>}
              </article>
            ))}
          </div>
        ) : <div className="mt-8 rounded-[6px] border border-[#d8c8b2] bg-white py-20 text-center text-sm text-[#292824]/55">هنوز مقاله منتشرشده‌ای وجود ندارد.</div>}
      </main>
      <Footer />
    </>
  );
}
