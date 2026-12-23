import type { Metadata, Viewport } from "next";
import { Caveat, Inter, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { InitialLoader } from "@/components/layout/InitialLoader";
import { CustomStickerCursor } from "@/components/cursor/CustomStickerCursor";
import { SectionColorTransition } from "@/components/layout/SectionColorTransition";
import { MusicPlaybackController } from "@/components/music/MusicPlaybackController";
import { ThorBackToTop } from "@/components/thor/ThorBackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F0E8",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [...SITE_CONFIG.keywords],
  authors: [{ name: SITE_CONFIG.author.name, url: SITE_CONFIG.author.github }],
  creator: SITE_CONFIG.author.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: "/",
    siteName: SITE_CONFIG.shortName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "ADITHYEN® — The Digital Playground",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.author.name,
  jobTitle: "Software Developer & AI/ML Engineer",
  email: `mailto:${SITE_CONFIG.author.email}`,
  url: SITE_CONFIG.url,
  sameAs: [
    SITE_CONFIG.author.github,
    SITE_CONFIG.author.linkedin,
    SITE_CONFIG.author.letterboxd,
  ],
};

const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${caveat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("adithyen_onepiece_intro_seen")==="1"){document.documentElement.dataset.introSeen="1";}}catch(e){}`,
          }}
        />
      </head>
      <body className="paper-grain antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--text-charcoal)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-[var(--bg-paper)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-cobalt)]"
        >
          Skip to main content
        </a>
        <JsonLd data={PERSON_JSONLD} />
        <JsonLd data={WEBSITE_JSONLD} />
        <MusicPlaybackController>
          <InitialLoader />
          <SectionColorTransition />
          <CustomStickerCursor />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <ThorBackToTop />
        </MusicPlaybackController>
      </body>
    </html>
  );
}
