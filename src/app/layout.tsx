import type { Metadata } from "next";
import { Caveat, Inter, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { InitialLoader } from "@/components/layout/InitialLoader";
import { CustomStickerCursor } from "@/components/cursor/CustomStickerCursor";
import { SectionColorTransition } from "@/components/layout/SectionColorTransition";
import { MusicPlaybackController } from "@/components/music/MusicPlaybackController";
import { FloatingMusicSticker } from "@/components/music/FloatingMusicSticker";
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

export const metadata: Metadata = {
  title: "ADITHYEN® — The Digital Playground",
  description:
    "Playful editorial scrapbook developer portfolio foundation and design system.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="paper-grain antialiased">
        <MusicPlaybackController>
          <InitialLoader />
          <SectionColorTransition />
          <CustomStickerCursor />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <FloatingMusicSticker />
        </MusicPlaybackController>
      </body>
    </html>
  );
}
