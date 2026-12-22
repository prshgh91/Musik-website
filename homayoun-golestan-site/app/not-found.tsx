import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container page-shell">
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(54px, 9vw, 100px)", fontWeight: 400, lineHeight: 1 }}>This page<br /><em>is quiet.</em></h1>
      <p className="muted-copy">The page you are looking for does not exist or has not been published.</p>
      <Link href="/" className="button button-primary" style={{ marginTop: 20 }}>Return home ↗</Link>
    </main>
  );
}
