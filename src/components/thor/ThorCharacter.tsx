"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { getAsset } from "@/lib/assets";

export interface ThorCharacterProps {
  pose: "standing" | "raised";
  charging: boolean;
  impacted: boolean;
  characterRef: React.RefObject<HTMLDivElement | null>;
  hammerTargetRef: React.RefObject<HTMLSpanElement | null>;
}

export function ThorCharacter({
  pose,
  charging,
  impacted,
  characterRef,
  hammerTargetRef,
}: ThorCharacterProps) {
  const standing = getAsset("thor-standing");
  const raised = getAsset("thor-hammer-raised");

  return (
    <div
      ref={characterRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-4 right-4 z-[74] w-[155px] select-none sm:bottom-6 sm:right-10 sm:w-[210px] lg:right-16 lg:w-[250px]"
    >
      <div className="relative aspect-[491/648] w-full">
        {/* Electrical glow behind Mjolnir when charging or impacted */}
        {(charging || impacted) && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: impacted ? 0.95 : 0.65,
              scale: impacted ? 1.55 : 1.15,
            }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute left-[6%] top-[2%] h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(125,211,252,0.7)_35%,rgba(75,105,240,0)_72%)] blur-[2px] sm:h-28 sm:w-28"
          />
        )}

        {/* Exact raised hammerhead target anchor for dynamic lightning alignment */}
        <span
          ref={hammerTargetRef}
          className="pointer-events-none absolute left-[18%] top-[14%] h-2 w-2"
        />

        {/* Standing Pose */}
        <Image
          src={standing.src}
          alt=""
          width={standing.width}
          height={standing.height}
          priority
          draggable={false}
          className={`absolute bottom-0 left-0 h-auto w-full object-contain drop-shadow-[0_14px_26px_rgba(32,32,32,0.28)] transition-opacity duration-200 ${
            pose === "standing" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Hammer Raised Pose */}
        <Image
          src={raised.src}
          alt=""
          width={raised.width}
          height={raised.height}
          priority
          draggable={false}
          className={`absolute bottom-0 left-0 h-auto w-full object-contain drop-shadow-[0_14px_28px_rgba(75,105,240,0.35)] transition-opacity duration-200 ${
            pose === "raised" ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
