import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { OnePieceIntro } from "@/components/one-piece-intro/OnePieceIntro";

export const metadata: Metadata = {
  title: "One Piece Cinematic Intro — Prototype",
  description:
    "Standalone GSAP anime-inspired intro sequence prototype for ADITHYEN® — The Digital Playground.",
  robots: {
    index: false,
    follow: false,
  },
};

function hasOnePieceAsset(filename: string): boolean {
  try {
    return fs.existsSync(
      path.join(process.cwd(), "public", "assets", "one-piece", filename)
    );
  } catch {
    return false;
  }
}

export default function OnePieceTestPage() {
  const hasLogoAsset = hasOnePieceAsset("logo.png");
  const hasLuffyAsset = hasOnePieceAsset("luffy.png");
  const hasShipAsset = hasOnePieceAsset("going-merry.png");

  return (
    <main aria-label="One Piece Intro Prototype">
      <OnePieceIntro
        hasLogoAsset={hasLogoAsset}
        hasLuffyAsset={hasLuffyAsset}
        hasShipAsset={hasShipAsset}
      />
    </main>
  );
}
