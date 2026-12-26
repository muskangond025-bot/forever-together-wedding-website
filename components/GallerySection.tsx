"use client";

import { FlipCountdown } from "./FlipCountdown";

/**
 * Full-bleed wedding countdown section (`#gallery`).
 */
export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative bg-cream/70 border-y border-gold-soft/70"
    >
      {/* Full-bleed mechanical flip-clock countdown banner */}
      <FlipCountdown />
    </section>
  );
}
