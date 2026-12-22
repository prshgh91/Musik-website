import Image from "next/image";
import Link from "next/link";
import type { WorkItem } from "@/types/content";

export function WorkCard({ work, index }: { work: WorkItem; index: number }) {
  return (
    <Link href={`/works/${work.slug}`} className="work-card">
      <div className="work-card-image">
        <Image src={work.image} alt={work.title ?? `Instagram image ${index + 1} — details pending`} fill sizes="(max-width: 700px) 88vw, (max-width: 1100px) 45vw, 30vw" />
        <span className="work-card-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="work-card-meta">
        <div>
          <p className="work-card-title">{work.title ?? "Details pending"}</p>
          <p className="work-card-subtitle">{work.category ?? work.sourceLabel ?? "Category not supplied"}</p>
        </div>
        <span className="work-card-year">{work.year ?? "—"}</span>
      </div>
    </Link>
  );
}
