"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart } from "lucide-react";
import { wedding } from "@/data/wedding";
import { BloomingPeony } from "./BloomingPeony";
import { FloralDivider } from "./FloralDivider";

/**
 * Watercolor Pink Peony Blooming Footer
 * ---------------------------------------------------------------------------
 * Replaces the previous footer image with the new pink watercolor peony
 * sparkle backdrop. Every time you scroll into the footer, the center rosebud
 * unfurls into a full golden-hearted peony bloom while the corner watercolor
 * peonies softly emerge.
 */
export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  // No `once: true` so the bud -> bloom animation plays fresh on every visit
  const inView = useInView(footerRef, { amount: 0.25 });

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#E6B8C4]/70 bg-[#FCE6EC] px-5 py-20 text-center sm:px-8 sm:py-24"
    >
      {/* Animated watercolor pink peony sparkle backdrop (gently blooms in on arrival) */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: inView ? 1 : 1.06,
          opacity: inView ? 1 : 0.72,
        }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/footer-peony-wide.jpg"
          alt=""
          fill
          quality={95}
          sizes="100vw"
          className="hidden md:block object-cover object-center"
        />
        <Image
          src="/images/footer-peony-portrait.jpg"
          alt=""
          fill
          quality={95}
          sizes="100vw"
          className="md:hidden object-cover object-center"
        />
      </motion.div>

      {/* Subtle feathered center blush veil so crimson & gold typography pops cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_68%_at_50%_50%,rgba(255,245,247,0.68)_0%,rgba(253,234,239,0.28)_62%,transparent_100%)]"
      />

      {/* Delicate top & bottom antique gold letterpress hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-4 h-px bg-gradient-to-r from-transparent via-[#C89B4D]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-4 h-px bg-gradient-to-r from-transparent via-[#C89B4D]/55 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Bud -> Bloom Peony Centerpiece */}
        <BloomingPeony bloomed={inView} />

        <motion.div
          animate={{ opacity: inView ? 1 : 0.25, y: inView ? 0 : 12 }}
          transition={{ duration: 1.0, delay: inView ? 0.55 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mt-2 font-script text-5xl sm:text-6xl text-[#7E1118] drop-shadow-[0_1px_10px_rgba(255,248,250,0.9)]">
            {wedding.brandName}
          </p>

          <p className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[#3B161E]">
            {wedding.couple.fullNames}
          </p>
          <p className="mt-1.5 font-display text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#6E3442]">
            {wedding.dateDisplay} &middot; {wedding.locationShort}
          </p>

          <FloralDivider className="my-7" />

          <p className="font-display text-xs font-bold tracking-[0.2em] text-[#7E1118]">
            {wedding.hashtag}
          </p>

          <p className="mt-4 inline-flex items-center justify-center gap-1.5 font-serif text-sm sm:text-base text-[#542E36]">
            <span>Questions?</span>
            <a
              href={`mailto:${wedding.contactEmail}`}
              className="font-medium underline decoration-[#C89B4D]/75 underline-offset-4 transition-colors hover:text-[#7E1118]"
            >
              {wedding.contactEmail}
            </a>
            <Heart
              className="ml-1 h-3.5 w-3.5 text-[#9B2232] fill-[#F2C7CE]"
              aria-hidden="true"
            />
          </p>

          <div className="mx-auto mt-9 max-w-md border-t border-[#C89B4D]/45 pt-6">
            <p className="font-display text-[10px] font-medium uppercase tracking-[0.28em] text-[#59333C]">
              Designed &amp; Crafted by{" "}
              <a
                href="mailto:muskanwebstudio@gmail.com"
                className="normal-case font-bold tracking-[0.06em] text-[#7E1118] underline decoration-[#C89B4D]/75 underline-offset-4 transition-colors hover:text-[#4F0A10]"
              >
                muskanwebstudio@gmail.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
