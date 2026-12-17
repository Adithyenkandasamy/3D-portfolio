export type AssetCategory =
  | "technology"
  | "developer-life"
  | "gaming"
  | "decorative"
  | "branding"
  | "editorial"
  | "creative"
  | "objects";

export type StickerId =
  // Technology (16)
  | "python"
  | "java"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "react-native"
  | "fastapi"
  | "nodejs"
  | "postgresql"
  | "redis"
  | "docker"
  | "kubernetes"
  | "github"
  | "linux"
  | "gemini"
  // Developer Life (13)
  | "laptop-code"
  | "coffee-cup"
  | "mechanical-keyboard"
  | "headphones"
  | "computer-mouse"
  | "desktop-monitor"
  | "smartphone"
  | "notebook-pen"
  | "camera"
  | "desk-lamp"
  | "usb-drive"
  | "retro-computer"
  | "rocket"
  // Gaming (3)
  | "gaming-controller"
  | "gaming-console"
  | "pixel-heart"
  // Decorative (12)
  | "yellow-star"
  | "blue-sparkle"
  | "red-lightning-bolt"
  | "pink-flower"
  | "hand-drawn-arrow"
  | "curved-arrow"
  | "doodle-circle"
  | "smiley-face"
  | "paper-clip"
  | "adhesive-tape"
  | "speech-bubble"
  | "hand-drawn-underline"
  // Branding (4)
  | "adithyen-stamp"
  | "hello-badge"
  | "builder-stamp"
  | "available-badge"
  // Editorial (16)
  | "torn-cream-paper"
  | "torn-white-paper"
  | "folded-paper"
  | "crumpled-paper"
  | "beige-sticky-note"
  | "yellow-sticky-note"
  | "pink-sticky-note"
  | "blue-sticky-note"
  | "vintage-postage-stamp-frame"
  | "polaroid-frame"
  | "film-frame"
  | "photo-contact-sheet"
  | "paper-texture-card"
  | "notebook-paper"
  | "grid-paper"
  | "handwritten-note-card"
  // Creative (8)
  | "lightbulb"
  | "paintbrush"
  | "stylus-pen"
  | "craft-scissors"
  | "precision-compass"
  | "build-mode-badge"
  | "ship-it-badge"
  | "curious-badge"
  | "ideas-tag"
  // Objects (7)
  | "fluffy-cloud"
  | "ringed-planet"
  | "crescent-moon"
  | "editorial-rainbow"
  | "isometric-cube"
  | "toroid-ring"
  | "hourglass";

export interface AssetEntry {
  id: StickerId;
  category: AssetCategory;
  src: string;
  width: number;
  height: number;
  defaultAlt: string;
}
