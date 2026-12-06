import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import NextImage from "next/image";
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
  const page = await prisma.page.findFirst({
    where: {
      slug,
      OR: [
        { status: "PUBLISHED", publishedAt: { lte: new Date() } },
        { status: "SCHEDULED", scheduledAt: { lte: new Date() } },
      ],
    },
  });
  if (!page) return {};
  return {
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.excerpt ?? undefined,
    openGraph: { title: page.seoTitle ?? page.title, description: page.seoDescription ?? page.excerpt ?? undefined, images: page.ogImage ? [page.ogImage] : page.featuredImage ? [page.featuredImage] : undefined },
  };
}

export default async function PublicPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const now = new Date();
  const page = await prisma.page.findFirst({
    where: {
      slug,
      OR: [
        { status: "PUBLISHED", publishedAt: { lte: now } },
        { status: "SCHEDULED", scheduledAt: { lte: now } },
      ],
    },
  });
  if (!page) notFound();
  const html = generateHTML(page.content as Record<string, unknown>, [StarterKit, Link, TipTapImage, TextAlign]);
  return (
    <>
      <Header />
      <main className="container-shell py-12">
        {page.featuredImage && <div className="relative mb-8 max-h-[420px] w-full overflow-hidden rounded-[8px]"><NextImage src={page.featuredImage} alt={page.title} width={1200} height={420} sizes="100vw" className="h-[420px] w-full object-cover" /></div>}
        <article className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-black text-[#183d32]">{page.title}</h1>
          {page.excerpt && <p className="mt-4 text-lg leading-8 text-[#292824]/60">{page.excerpt}</p>}
          <div className="cms-content mt-8" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </main>
      <Footer />
    </>
  );
}
