"use client";

import { Lottie } from "lottie-react";

/**
 * Renders the interactive Lottie card stack animation in the hero section.
 * Loads /animations/card-stack.json from public/ to keep the JS bundle lean.
 */
export function HeroCardStack() {
  return (
    <div className="relative w-full max-w-[700px] scale-110 select-none lg:scale-125">
      <Lottie
        src="/animations/card-stack.json"
        loop
        autoplay
        className="aspect-[1658/1327] w-full"
        aria-label="Interactive card stack showcase"
      />
    </div>
  );
}
