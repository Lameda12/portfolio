import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: building BoringX, fine-tuning models for Kazakh`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: building BoringX, fine-tuning models for Kazakh`,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary", creator: "@amadisabit" },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: `${site.name}: writing` }] },
  },
  icons: { icon: "/profile.jpg", apple: "/profile.jpg" },
  other: { "theme-color": "#efeeec" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link mono" href="#content">
          Skip to content
        </a>
        <div className="shell">
          <Nav />
          <main id="content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
