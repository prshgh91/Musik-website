import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Homayoun Golestan — Composer, Pianist & Music Instructor",
    template: "%s — Homayoun Golestan",
  },
  description: "The personal artist website and archive of Homayoun Golestan, composer, pianist and music instructor.",
  robots: { index: true, follow: true },
  icons: { icon: "/hg-mark.svg", apple: "/hg-mark.svg" },
  openGraph: { title: "Homayoun Golestan — Composer, Pianist & Music Instructor", description: "The personal artist website and archive of Homayoun Golestan.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
