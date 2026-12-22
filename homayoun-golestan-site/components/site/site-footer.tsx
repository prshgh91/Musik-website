import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <p className="eyebrow">PERSONAL ARTIST ARCHIVE</p>
          <p className="footer-name">Homayoun<br /><em>Golestan.</em></p>
        </div>
        <div className="footer-links">
          <Link href="/works">Works</Link>
          <Link href="/about">About</Link>
          <Link href="/courses">Courses</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/contact">Contact</Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Homayoun Golestan</span>
        <span>Music · Practice · Education</span>
      </div>
    </footer>
  );
}
