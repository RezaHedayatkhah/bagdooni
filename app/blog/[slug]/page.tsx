import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { prisma } from "@/lib/db";
import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TipTapImage from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import { connection } from "next/server";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({
    where: { slug, OR: [{ status: "PUBLISHED", publishedAt: { lte: new Date() } }, { status: "SCHEDULED", scheduledAt: { lte: new Date() } }] },
  });
  if (!post) return {};
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt ?? undefined,
    alternates: post.canonicalUrl ? { canonical: post.canonicalUrl } : undefined,
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt ?? undefined,
      images: post.ogImage ? [post.ogImage] : post.featuredImage ? [post.featuredImage] : undefined,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({
    where: { slug, OR: [{ status: "PUBLISHED", publishedAt: { lte: new Date() } }, { status: "SCHEDULED", scheduledAt: { lte: new Date() } }] },
    include: { category: true, author: true, tags: { include: { tag: true } } },
  });
  if (!post) notFound();
  const html = generateHTML(post.content as Record<string, unknown>, [StarterKit, Link, TipTapImage, TextAlign]);
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.seoDescription ?? post.excerpt ?? undefined,
        image: post.ogImage ?? post.featuredImage ?? undefined,
        datePublished: post.publishedAt ?? post.createdAt,
        dateModified: post.updatedAt,
        author: post.author ? { "@type": "Person", name: post.author.name } : undefined,
      }) }} />
      <main className="container-shell py-12">
        <article className="mx-auto max-w-4xl">
          {post.category && <p className="text-sm text-[#c47c5a]">{post.category.name}</p>}
          <h1 className="mt-3 text-4xl font-black leading-[1.35] text-[#183d32]">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-lg leading-8 text-[#292824]/60">{post.excerpt}</p>}
          {post.featuredImage && <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[8px]"><Image src={post.featuredImage} alt={post.title} fill sizes="100vw" className="object-cover" /></div>}
          <div className="cms-content mt-8" dangerouslySetInnerHTML={{ __html: html }} />
          {post.tags.length > 0 && <div className="mt-10 flex flex-wrap gap-2">{post.tags.map(({ tag }) => <span key={tag.id} className="rounded-full border border-[#d8c8b2] px-3 py-1 text-xs">{tag.name}</span>)}</div>}
          {post.readingMinutes > 0 && <p className="mt-6 text-xs text-[#292824]/50">{post.readingMinutes} دقیقه مطالعه</p>}
        </article>
      </main>
      <Footer />
    </>
  );
}
