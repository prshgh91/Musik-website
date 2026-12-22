import Image from "next/image";
import type { Metadata } from "next";
import { PageHeading } from "@/components/site/page-heading";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const profile = await getProfile();
  return (
    <div className="container page-shell">
      <PageHeading eyebrow="THE ARTIST" title={<>About <em>Homayoun.</em></>} description="A first introduction, based only on the information visible in the supplied Instagram profile." />
      <div className="about-grid">
        <div className="about-portrait"><Image src={profile.portrait_path ?? "/images/portrait.webp"} alt="Homayoun Golestan portrait" fill sizes="(max-width: 760px) 90vw, 38vw" /></div>
        <div className="about-copy">
          <p className="eyebrow">COMPOSER / PIANIST / MUSIC INSTRUCTOR</p>
          <h2>{profile.display_name}</h2>
          <p className="large-copy">{profile.headline}</p>
          {profile.biography ? <div className="prose-copy">{profile.biography}</div> : <div className="pending-copy"><strong>Biography to be supplied</strong><p>A full biography, education, professional history and selected milestones have not been provided yet. This section will be completed with the artist’s approved text.</p></div>}
          <div className="about-statement"><span className="eyebrow">ARTIST STATEMENT</span><p>{profile.artist_statement ?? "Artist statement pending. No statement has been inferred from social media thumbnails."}</p></div>
        </div>
      </div>
    </div>
  );
}
