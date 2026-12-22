import type { Metadata } from "next";
import { getWorks } from "@/lib/content";
import { PageHeading } from "@/components/site/page-heading";
import { WorkCard } from "@/components/site/work-card";

export const metadata: Metadata = { title: "Works" };

export default async function WorksPage() {
  const works = await getWorks();
  return (
    <div className="container page-shell">
      <PageHeading eyebrow="ARCHIVE / DISCOGRAPHY" title={<>Works & <em>appearances.</em></>} description="A visual index of images visible in the supplied Instagram profile. Work titles, years, categories, descriptions and external links are awaiting confirmation." />
      <div className="archive-toolbar"><span>{String(works.length).padStart(2, "0")} VISUAL REFERENCES</span><span>METADATA IN PROGRESS</span></div>
      <div className="work-grid archive-work-grid">{works.map((work, index) => <WorkCard key={work.id} work={work} index={index} />)}</div>
      <p className="archive-note">Each item has an individual page. The screenshot does not provide enough readable information to identify official titles or release dates.</p>
    </div>
  );
}
