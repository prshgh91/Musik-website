import Image from "next/image";
import Link from "next/link";
import { getProfile, getWorks } from "@/lib/content";
import { INSTAGRAM_URL } from "@/lib/constants";
import { WorkCard } from "@/components/site/work-card";

export default async function HomePage() {
  const [profile, works] = await Promise.all([getProfile(), getWorks()]);
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="live-dot" /> COMPOSER · PIANIST · MUSIC INSTRUCTOR</p>
            <h1>Homayoun<br /><em>Golestan.</em></h1>
            <p className="hero-description">A personal website for {profile.display_name}.</p>
            <div className="hero-actions">
              <Link href="/works" className="button button-primary">Explore works <span>↗</span></Link>
              <Link href="/about" className="button button-outline">About the artist</Link>
            </div>
            <div className="hero-footnote"><span>01 / 07</span><span>PERSONAL ARTIST ARCHIVE</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image src={profile.portrait_path ?? "/images/portrait.webp"} alt="Portrait of Homayoun Golestan from the supplied Instagram profile screenshot" fill priority sizes="(max-width: 800px) 85vw, 43vw" />
              <div className="image-caption"><span>HOMAYOUN GOLESTAN</span><span>ARTIST PORTRAIT</span></div>
            </div>
            <div className="hero-stamp"><span>HG</span><small>COMPOSER<br />PIANIST<br />EDUCATOR</small></div>
            <div className="hero-vertical-note">HOMAYOUN GOLESTAN</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>EST. —</span></div>
      </section>

      <section className="intro-band section-pad">
        <div className="container intro-band-grid">
          <p className="eyebrow">A NOTE ABOUT THE ARTIST</p>
          <div>
            <p className="intro-statement">Composer. Pianist. <em>Music Instructor.</em></p>
            <Link href="/about" className="text-link">Discover more about Homayoun <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section-pad works-section">
        <div className="container">
          <div className="section-head-row">
            <div><p className="eyebrow">SELECTED VISUAL ARCHIVE</p><h2>Works & <em>appearances.</em></h2></div>
            <Link href="/works" className="button button-outline">View all works <span>↗</span></Link>
          </div>
          <div className="work-grid home-work-grid">
            {works.slice(0, 3).map((work, index) => <WorkCard key={work.id} work={work} index={index} />)}
          </div>
          <p className="archive-note">Images shown here are taken from the supplied Instagram profile screenshot. Titles, dates and descriptions have not yet been verified.</p>
        </div>
      </section>

      <section className="roles-section section-pad">
        <div className="container roles-grid">
          <div className="roles-lead"><p className="eyebrow">PRACTICE / PROCESS</p><h2>Artist<br /><em>roles.</em></h2><p>Roles listed on the artist’s Instagram profile.</p></div>
          <div className="role-list">
            {profile.roles.map((role, index) => (
              <div className="role-row" key={role}><span>0{index + 1}</span><h3>{role}</h3><span className="role-cross">↗</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="courses-callout section-pad">
        <div className="container courses-callout-inner">
          <div><p className="eyebrow">LEARNING / SHARING</p><h2>Courses &<br /><em>classes.</em></h2><p className="callout-copy">Course descriptions and schedules are pending confirmation.</p></div>
          <Link href="/courses" className="button button-primary">Explore courses <span>↗</span></Link>
        </div>
      </section>

      <section className="contact-strip">
        <div className="container contact-strip-inner"><p className="eyebrow">FOR COLLABORATIONS & ENQUIRIES</p><h2>Contact<br /><em>the artist.</em></h2><div><Link className="button button-outline" href="/contact">Get in touch <span>↗</span></Link><a className="social-text-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram ↗</a></div></div>
      </section>
    </>
  );
}
