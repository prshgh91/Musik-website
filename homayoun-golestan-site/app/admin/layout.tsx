import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <Link href="/admin" className="admin-brand"><Image src="/images/homayoun-golestan-wordmark.png" alt="Homayoun Golestan" width={1500} height={520} /></Link>
        <Link href="/" className="text-link">View website ↗</Link>
      </header>
      {children}
    </div>
  );
}
