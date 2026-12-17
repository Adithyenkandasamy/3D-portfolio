import type { AssetCategory, AssetEntry, StickerId } from "@/types/assets";

function defineAsset(
  id: StickerId,
  category: AssetCategory,
  width: number,
  height: number,
  defaultAlt: string
): [StickerId, AssetEntry] {
  return [
    id,
    {
      id,
      category,
      src: `/assets/stickers/${category}/${id}.png`,
      width,
      height,
      defaultAlt,
    },
  ];
}

export const ASSET_REGISTRY: Record<StickerId, AssetEntry> = Object.fromEntries([
  // Technology (16)
  defineAsset("python", "technology", 208, 211, "Python sticker"),
  defineAsset("java", "technology", 196, 226, "Java sticker"),
  defineAsset("javascript", "technology", 208, 210, "JavaScript sticker"),
  defineAsset("typescript", "technology", 207, 210, "TypeScript sticker"),
  defineAsset("react", "technology", 208, 211, "React sticker"),
  defineAsset("nextjs", "technology", 208, 211, "Next.js sticker"),
  defineAsset("react-native", "technology", 162, 220, "React Native sticker"),
  defineAsset("fastapi", "technology", 209, 211, "FastAPI sticker"),
  defineAsset("nodejs", "technology", 195, 214, "Node.js sticker"),
  defineAsset("postgresql", "technology", 232, 204, "PostgreSQL sticker"),
  defineAsset("redis", "technology", 207, 205, "Redis sticker"),
  defineAsset("docker", "technology", 234, 194, "Docker sticker"),
  defineAsset("kubernetes", "technology", 209, 210, "Kubernetes sticker"),
  defineAsset("github", "technology", 209, 211, "GitHub sticker"),
  defineAsset("linux", "technology", 191, 222, "Linux sticker"),
  defineAsset("gemini", "technology", 207, 210, "Gemini AI sticker"),
  defineAsset("html", "technology", 186, 208, "HTML5 sticker"),
  defineAsset("css", "technology", 185, 207, "CSS3 sticker"),
  defineAsset("tailwind", "technology", 213, 158, "Tailwind CSS sticker"),
  defineAsset("rest-apis", "technology", 206, 195, "REST APIs sticker"),
  defineAsset("sql", "technology", 179, 209, "SQL sticker"),
  defineAsset("mongodb", "technology", 135, 211, "MongoDB sticker"),
  defineAsset("generative-ai", "technology", 191, 204, "Generative AI sticker"),
  defineAsset("computer-vision", "technology", 202, 203, "Computer Vision sticker"),
  defineAsset("ocr", "technology", 205, 208, "OCR sticker"),
  defineAsset("llm-integration", "technology", 210, 206, "LLM Integration sticker"),
  defineAsset("git", "technology", 206, 209, "Git sticker"),
  defineAsset("android", "technology", 205, 151, "Android Development sticker"),
  defineAsset("terminal-prompt", "technology", 204, 184, "Terminal prompt sticker"),
  defineAsset("code-brackets", "technology", 200, 206, "Code brackets sticker"),

  // Developer Life (13)
  defineAsset("laptop-code", "developer-life", 241, 220, "Laptop showing code"),
  defineAsset("coffee-cup", "developer-life", 203, 222, "Ceramic coffee cup"),
  defineAsset("mechanical-keyboard", "developer-life", 241, 176, "Custom mechanical keyboard"),
  defineAsset("headphones", "developer-life", 196, 224, "Over-ear studio headphones"),
  defineAsset("computer-mouse", "developer-life", 200, 183, "Wireless computer mouse"),
  defineAsset("desktop-monitor", "developer-life", 220, 203, "Desktop studio monitor"),
  defineAsset("smartphone", "developer-life", 203, 226, "Smartphone"),
  defineAsset("notebook-pen", "developer-life", 227, 207, "Notebook and pen"),
  defineAsset("camera", "developer-life", 221, 180, "Mirrorless camera"),
  defineAsset("desk-lamp", "developer-life", 183, 226, "Articulated desk lamp"),
  defineAsset("usb-drive", "developer-life", 218, 197, "USB flash drive"),
  defineAsset("retro-computer", "developer-life", 200, 222, "Retro desktop computer"),
  defineAsset("rocket", "developer-life", 196, 223, "Rocket illustration"),

  // Gaming (3)
  defineAsset("gaming-controller", "gaming", 229, 177, "Wireless gaming controller"),
  defineAsset("gaming-console", "gaming", 150, 226, "Home gaming console"),
  defineAsset("pixel-heart", "gaming", 206, 193, "3D pixel heart"),

  // Decorative (12)
  defineAsset("yellow-star", "decorative", 214, 211, ""),
  defineAsset("blue-sparkle", "decorative", 198, 211, ""),
  defineAsset("red-lightning-bolt", "decorative", 148, 212, ""),
  defineAsset("pink-flower", "decorative", 213, 210, ""),
  defineAsset("hand-drawn-arrow", "decorative", 222, 120, ""),
  defineAsset("curved-arrow", "decorative", 226, 156, ""),
  defineAsset("doodle-circle", "decorative", 240, 172, ""),
  defineAsset("smiley-face", "decorative", 213, 213, ""),
  defineAsset("paper-clip", "decorative", 192, 213, ""),
  defineAsset("adhesive-tape", "decorative", 242, 124, ""),
  defineAsset("speech-bubble", "decorative", 230, 192, ""),
  defineAsset("hand-drawn-underline", "decorative", 240, 92, ""),

  // Branding (4)
  defineAsset("adithyen-stamp", "branding", 242, 139, "ADITHYEN® stamp"),
  defineAsset("hello-badge", "branding", 238, 164, "HELLO! badge"),
  defineAsset("builder-stamp", "branding", 242, 138, "BUILDER stamp"),
  defineAsset("available-badge", "branding", 241, 106, "AVAILABLE badge"),

  // Editorial (16)
  defineAsset("torn-cream-paper", "editorial", 246, 195, ""),
  defineAsset("torn-white-paper", "editorial", 245, 190, ""),
  defineAsset("folded-paper", "editorial", 226, 226, ""),
  defineAsset("crumpled-paper", "editorial", 246, 194, ""),
  defineAsset("beige-sticky-note", "editorial", 234, 237, ""),
  defineAsset("yellow-sticky-note", "editorial", 233, 236, ""),
  defineAsset("pink-sticky-note", "editorial", 233, 235, ""),
  defineAsset("blue-sticky-note", "editorial", 231, 233, ""),
  defineAsset("vintage-postage-stamp-frame", "editorial", 241, 198, ""),
  defineAsset("polaroid-frame", "editorial", 205, 240, ""),
  defineAsset("film-frame", "editorial", 231, 211, ""),
  defineAsset("photo-contact-sheet", "editorial", 240, 232, ""),
  defineAsset("paper-texture-card", "editorial", 241, 178, ""),
  defineAsset("notebook-paper", "editorial", 216, 243, ""),
  defineAsset("grid-paper", "editorial", 199, 243, ""),
  defineAsset("handwritten-note-card", "editorial", 241, 175, ""),

  // Creative (9)
  defineAsset("lightbulb", "creative", 140, 194, "Glowing lightbulb"),
  defineAsset("paintbrush", "creative", 210, 215, "Paintbrush and palette"),
  defineAsset("stylus-pen", "creative", 205, 213, "Creative stylus pen"),
  defineAsset("craft-scissors", "creative", 213, 227, "Craft scissors"),
  defineAsset("precision-compass", "creative", 154, 231, "Precision compass"),
  defineAsset("build-mode-badge", "creative", 230, 156, "BUILD MODE badge"),
  defineAsset("ship-it-badge", "creative", 242, 145, "SHIP IT! badge"),
  defineAsset("curious-badge", "creative", 246, 116, "CURIOUS badge"),
  defineAsset("ideas-tag", "creative", 218, 153, "IDEAS tag"),

  // Objects (7)
  defineAsset("fluffy-cloud", "objects", 225, 163, ""),
  defineAsset("ringed-planet", "objects", 236, 171, ""),
  defineAsset("crescent-moon", "objects", 198, 207, ""),
  defineAsset("editorial-rainbow", "objects", 233, 163, ""),
  defineAsset("isometric-cube", "objects", 192, 217, ""),
  defineAsset("toroid-ring", "objects", 209, 211, ""),
  defineAsset("hourglass", "objects", 146, 216, ""),
  defineAsset("thor-hero", "objects", 402, 438, "Thor thunder hero sticker"),
  defineAsset("thor-hammer", "objects", 382, 424, "Thor hammer sticker"),
  defineAsset("thor-standing", "objects", 511, 618, "Thor standing pose"),
  defineAsset("thor-hammer-raised", "objects", 491, 648, "Thor raising Mjolnir"),
  defineAsset("blue-thunder", "objects", 260, 428, ""),
  defineAsset("thunder-spark", "objects", 420, 427, ""),
]) as Record<StickerId, AssetEntry>;

export function getAsset(id: StickerId): AssetEntry {
  return ASSET_REGISTRY[id];
}

export function getAssetsByCategory(category: AssetCategory): AssetEntry[] {
  return Object.values(ASSET_REGISTRY).filter((entry) => entry.category === category);
}
