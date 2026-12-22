import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getBlogPosts()).find((item) => item.slug === slug);
  return { title: post?.title ?? "Journal entry" };
}

export default async function JournalEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getBlogPosts()).find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <article className="container page-shell article-shell">
      <Link href="/journal" className="back-link">← Back to journal</Link>
      <p className="eyebrow">JOURNAL / {post.published_at ? new Date(post.published_at).toLocaleDateString("en-GB") : "DATE NOT SUPPLIED"}</p>
      <h1>{post.title}</h1>
      {post.excerpt ? <p className="article-excerpt">{post.excerpt}</p> : null}
      <div className="article-content">{(post.content ?? "Content pending.").split("\n").map((line, index) => line.trim() ? <p key={index}>{line}</p> : null)}</div>
    </article>
  );
}
