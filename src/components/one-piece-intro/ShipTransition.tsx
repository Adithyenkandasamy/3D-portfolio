"use client";

import { GoingMerry } from "@/components/one-piece-intro/GoingMerry";

export interface ShipTransitionProps {
  hasShipAsset: boolean;
}

/**
 * Scene 03 foreground track for the Going Merry crossing.
 * Positioned above the dialogue layer (z-30) so the ship physically passes
 * in front of the dialogue while the synchronized clip-path hides it.
 */
export function ShipTransition({ hasShipAsset }: ShipTransitionProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      <div
        data-ship-track
        style={{ transform: "translateX(-90vw)", opacity: 0, visibility: "hidden" }}
        className="will-change-transform"
      >
        <GoingMerry hasShipAsset={hasShipAsset} />
      </div>
    </div>
  );
}
