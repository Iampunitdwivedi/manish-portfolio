import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono, Newsreader } from "next/font/google";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Enhancements } from "@/components/ui/Enhancements";
import { Dock } from "@/components/ui/Dock";
import { Footer } from "@/components/ui/Footer";
import { SiteChrome } from "@/components/one/Sections";
import { PageTheme } from "@/components/ui/PageTheme";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PaperPlane } from "@/components/ui/PaperPlane";
import { Snow, SoundFx } from "@/components/ui/Settings";
import { closing, journey, seo, site, ui } from "@/content";
import { themeScript } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", weight: ["400"], style: ["normal"], preload: false });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap", weight: ["500"], preload: false });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", weight: ["400"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.title, template: `%s · ${site.name}` },
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: { type: "profile", title: seo.title, description: seo.description, url: "/", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/avatar-face.jpg`,
  jobTitle: site.role,
  description: seo.description,
  email: `mailto:${closing.email}`,
  worksFor: { "@type": "Organization", name: site.company, url: "https://fireflies.ai" },
  alumniOf: { "@type": "CollegeOrUniversity", name: journey.education[0].title },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
  knowsLanguage: ["en", "hi"],
  sameAs: closing.links.map((l) => l.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable} ${hand.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-canvas font-sans text-text">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ember focus:px-4 focus:py-2 focus:text-on-ember"
        >
          {ui.skip}
        </a>
        <SiteChrome />
        {children}
        <Footer />
        <Dock />
        <PageTheme />
        <ScrollProgress />
        <PaperPlane />
        <Snow />
        <SoundFx />
        <CommandPalette />
        <Enhancements />
      </body>
    </html>
  );
}
