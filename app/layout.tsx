import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: what I ship this week`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: what I ship this week`,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary", creator: "@amadisabit" },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: `${site.name}: writing` }] },
  },
  icons: { icon: "/profile.jpg", apple: "/profile.jpg" },
  other: { "theme-color": "#ff6600" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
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
