import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="wordmark" aria-label="Homayoun Golestan home">
          <Image className="wordmark-lockup" src="/images/homayoun-golestan-wordmark.png" alt="Homayoun Golestan — Composer, Pianist, Music Instructor" width={1500} height={520} priority />
        </Link>
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><span /><span /></summary>
          <nav className="mobile-nav-panel" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
        </details>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <a className="header-contact" href="https://www.instagram.com/homayoungolestan/" target="_blank" rel="noreferrer">Instagram <span>↗</span></a>
      </div>
    </header>
  );
}
