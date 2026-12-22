import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/site/page-heading";
import { EmptyState } from "@/components/site/empty-state";
import { getBlogPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Journal" };

export default async function JournalPage() {
  const posts = await getBlogPosts();
  return (
    <div className="container page-shell">
      <PageHeading eyebrow="NOTES / WRITING" title={<>The <em>journal.</em></>} description="Writing, reflections and news from the artist. Articles will appear here after the original texts are provided or approved." />
      {posts.length ? <div className="journal-list">{posts.map((post) => <article className="journal-row" key={post.id}><p className="eyebrow">{post.published_at ? new Date(post.published_at).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" }) : "DATE NOT SUPPLIED"}</p><div><h2><Link href={`/journal/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt ?? "Excerpt not supplied."}</p></div><Link href={`/journal/${post.slug}`} className="round-arrow" aria-label={`Read ${post.title}`}>↗</Link></article>)}</div> : <EmptyState title="The journal is waiting for its first entry." description="No article, note or caption has been supplied as blog content. The editor is ready for the artist’s own writing." />}
    </div>
  );
}
