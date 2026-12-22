import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getWorkBySlug } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  return { title: work?.title ?? "Work details pending" };
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) notFound();
  return (
    <div className="container page-shell work-detail-shell">
      <Link href="/works" className="back-link">← Back to works</Link>
      <div className="work-detail-grid">
        <div className="work-detail-image"><Image src={work.image} alt={work.title ?? "Artwork reference from Instagram screenshot"} fill sizes="(max-width: 800px) 90vw, 55vw" priority /></div>
        <div className="work-detail-copy">
          <p className="eyebrow">WORK / ARCHIVE ITEM</p>
          <h1>{work.title ?? "Details pending."}</h1>
          <div className="detail-facts">
            <div><span>YEAR</span><strong>{work.year ?? "Not supplied"}</strong></div>
            <div><span>CATEGORY</span><strong>{work.category ?? "Not verified"}</strong></div>
            <div><span>DESCRIPTION</span><strong>{work.description ?? "Awaiting artist’s description"}</strong></div>
          </div>
          <p className="pending-copy">This page is reserved for the verified title, year, category, description and listening / viewing links for this work.</p>
        </div>
      </div>
    </div>
  );
}
