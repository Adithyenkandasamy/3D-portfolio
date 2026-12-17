import gsap from "gsap";

export const SCENE_TIMESTAMPS = {
  logo: 0,
  dialogue: 1.5,
  ship: 3.5,
  reveal: 6.8,
} as const;

export type IntroSceneKey = keyof typeof SCENE_TIMESTAMPS;

export interface BuildIntroTimelineOptions {
  root: HTMLElement;
  reducedMotion?: boolean;
  onPhaseChange?: (phase: IntroSceneKey) => void;
  onComplete?: () => void;
}

/**
 * Master GSAP timeline (~9.2s) synchronizing all 4 scenes:
 * - 0.0–1.5s: One Piece logo entrance & impact settle
 * - 1.5–3.5s: Luffy dialogue word-by-word reveal
 * - 3.5–6.8s: Going Merry crosses left->right with wave bobbing & synchronized dialogue mask
 * - 6.8–9.2s: Portfolio paper/ocean wipe reveal
 */
export function buildIntroTimeline({
  root,
  reducedMotion = false,
  onPhaseChange,
  onComplete,
}: BuildIntroTimelineOptions): gsap.core.Timeline {
  const tl = gsap.timeline({
    paused: true,
    onComplete,
  });

  if (reducedMotion) {
    tl.set("[data-scene-logo]", { autoAlpha: 0 })
      .set("[data-dialogue-mask]", { autoAlpha: 0 })
      .set("[data-ship-track]", { autoAlpha: 0 })
      .set("[data-portfolio-reveal]", {
        clipPath: "inset(0% 0% 0% 0%)",
        autoAlpha: 1,
      })
      .call(() => onPhaseChange?.("reveal"));
    return tl;
  }

  const q = gsap.utils.selector(root);
  const oceanBg = q("[data-ocean-bg]");
  const logoWrap = q("[data-scene-logo]");
  const logoImpact = q("[data-logo-impact]");
  const dialogueMask = q("[data-dialogue-mask]");
  const luffySlot = q("[data-luffy-slot]");
  const speechBubble = q("[data-speech-bubble]");
  const dialogueWords = q("[data-dialogue-word]");
  const shipTrack = q("[data-ship-track]");
  const shipBob = q("[data-ship-bob]");
  const shipSplash = q("[data-ship-splash]");
  const portfolioReveal = q("[data-portfolio-reveal]");
  const revealItems = q("[data-reveal-item]");

  // Initial state
  tl.set(oceanBg, { scale: 1.08, xPercent: 0 })
    .set(logoWrap, { autoAlpha: 0, scale: 0.72, rotation: -6 })
    .set(logoImpact, { autoAlpha: 0, scale: 0.5 })
    .set(dialogueMask, { autoAlpha: 0, clipPath: "inset(0% 0% 0% 0%)" })
    .set(luffySlot, { autoAlpha: 0, x: -32 })
    .set(speechBubble, { autoAlpha: 0, scale: 0.9, y: 16 })
    .set(dialogueWords, { autoAlpha: 0, y: 18 })
    .set(shipTrack, { x: "-90vw", autoAlpha: 1 })
    .set(shipBob, { y: 0, rotation: -1.5 })
    .set(portfolioReveal, { clipPath: "inset(0% 0% 0% 100%)", autoAlpha: 1 })
    .set(revealItems, { autoAlpha: 0, y: 20 });

  // Scene 01: Opening Logo (0.0s -> 1.5s)
  tl.call(() => onPhaseChange?.("logo"), undefined, 0)
    .to(
      oceanBg,
      { scale: 1.03, duration: 2.2, ease: "power2.out" },
      0
    )
    .to(
      logoWrap,
      {
        autoAlpha: 1,
        scale: 1,
        rotation: 0,
        duration: 0.85,
        ease: "back.out(1.4)",
      },
      0.1
    )
    .fromTo(
      logoImpact,
      { autoAlpha: 0.85, scale: 0.6 },
      { autoAlpha: 0, scale: 1.75, duration: 0.75, ease: "power2.out" },
      0.75
    )
    .to(
      logoWrap,
      { autoAlpha: 0, scale: 1.08, duration: 0.4, ease: "power2.in" },
      1.25
    );

  // Scene 02: Luffy's Dialogue (1.5s -> 3.5s)
  tl.call(() => onPhaseChange?.("dialogue"), undefined, SCENE_TIMESTAMPS.dialogue)
    .set(dialogueMask, { autoAlpha: 1 }, SCENE_TIMESTAMPS.dialogue)
    .to(
      luffySlot,
      { autoAlpha: 1, x: 0, duration: 0.6, ease: "power3.out" },
      1.55
    )
    .to(
      speechBubble,
      { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.3)" },
      1.7
    )
    .to(
      dialogueWords,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.38,
        stagger: 0.11,
        ease: "power3.out",
      },
      1.95
    );

  // Scene 03: Going Merry Ship Crossing + Synchronized Dialogue Mask (3.5s -> 6.8s)
  tl.call(() => onPhaseChange?.("ship"), undefined, SCENE_TIMESTAMPS.ship)
    .to(
      oceanBg,
      { scale: 1.06, xPercent: -2.5, duration: 3.3, ease: "power1.inOut" },
      SCENE_TIMESTAMPS.ship
    )
    .to(
      shipTrack,
      { x: "90vw", duration: 3.3, ease: "power1.inOut" },
      SCENE_TIMESTAMPS.ship
    )
    // Natural ocean wave bobbing while sailing
    .to(
      shipBob,
      {
        y: -14,
        rotation: 2,
        duration: 0.65,
        repeat: 4,
        yoyo: true,
        ease: "sine.inOut",
      },
      SCENE_TIMESTAMPS.ship
    )
    .to(
      shipSplash,
      {
        scaleY: 1.12,
        scaleX: 1.04,
        duration: 0.45,
        repeat: 6,
        yoyo: true,
        ease: "sine.inOut",
      },
      SCENE_TIMESTAMPS.ship
    )
    // Synchronized wipe: hides the dialogue progressively as the ship crosses it
    .to(
      dialogueMask,
      {
        clipPath: "inset(0% 0% 0% 100%)",
        duration: 2.15,
        ease: "power1.inOut",
      },
      4.05
    );

  // Scene 04: Portfolio Wipe Reveal (6.8s -> 9.2s)
  tl.call(() => onPhaseChange?.("reveal"), undefined, SCENE_TIMESTAMPS.reveal)
    .to(
      portfolioReveal,
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.95,
        ease: "power3.inOut",
      },
      SCENE_TIMESTAMPS.reveal
    )
    .to(
      revealItems,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: "power3.out",
      },
      7.45
    );

  return tl;
}
