"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Calendar } from "lucide-react";
import { wedding, type RideStop } from "@/data/wedding";
import {
  BicycleCoupleSprite,
  FeltCat,
  VintageLamp,
} from "./CycleRideArt";

/**
 * Scroll-to-Ride Storybook Wedding Journey (`#story`)
 * ---------------------------------------------------------------------------
 * Recreates the exact feel, typography (`Parisienne` + `Cormorant Garamond`),
 * stitched-felt signboards, color tokens (`#46574c`, `#7a8a7e`, `#c8503f`),
 * layered parallax, and day → sunset → lavender dusk → starry night world
 * transition while the couple cycles horizontally across the road.
 */
export function CoupleStory() {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Total horizontal travel across all 7 stitched-felt signboards
  const stops = wedding.rideStops;
  const totalSlides = stops.length - 1;

  // Spacing per stop: 115vw leaves generous clean sky between cards on narrow mobile screens
  const STOP_STEP_VW = 115;

  // World scroll position in viewport-width multiples
  const roadX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${totalSlides * STOP_STEP_VW}vw`]
  );
  // Slower background parallax layers
  const cloudsX = useTransform(scrollYProgress, [0, 1], ["0vw", "-55vw"]);
  const hillsX = useTransform(scrollYProgress, [0, 1], ["0vw", "-110vw"]);
  // Faster foreground turf & daisies parallax
  const daisiesX = useTransform(scrollYProgress, [0, 1], ["0vw", "-260vw"]);

  // Bicycle wheel spin + subtle pedaling vertical bob synced to scroll
  const wheelRotation = useTransform(scrollYProgress, [0, 1], [0, 1440]);
  const bikeBobY = useTransform(
    scrollYProgress,
    [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 1],
    [0, -4, 0, -4, 0, -4, 0, -4, 0]
  );

  // Smooth Day → Warm Cream → Peach Sunset → Lavender Dusk → Starry Night sky
  const skyBackground = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36, 0.54, 0.72, 0.86, 1],
    [
      "#e6eae3", // Morning sage-ivory (Opening)
      "#e6dfd1", // Warm cream morning (Haldi)
      "#efd0b5", // Golden peach sunset (Mehendi)
      "#6f8088", // Slate-blue night (Sangeet)
      "#efc4a3", // Peach-apricot glow (Wedding)
      "#c2aeb8", // Dreamy lavender dusk transition
      "#556778", // Deep starry slate night (Reception & Closing)
    ]
  );

  // Stars & streetlamp halos fade in during dusk/night stages
  const nightOpacity = useTransform(
    scrollYProgress,
    [0, 0.38, 0.5, 0.64, 0.74, 0.86, 1],
    [0, 0, 0.9, 0.12, 0.15, 0.72, 1]
  );

  // Subtle world tinting on hills & clouds (keeps couple sprite vivid & warm!)
  const worldFilter = useTransform(
    scrollYProgress,
    [0, 0.35, 0.54, 0.72, 0.86, 1],
    [
      "sepia(0) hue-rotate(0deg) saturate(1) brightness(1)",
      "sepia(0.18) hue-rotate(-14deg) saturate(1.12) brightness(0.98)",
      "sepia(0.45) hue-rotate(-186deg) saturate(1.25) brightness(0.62)",
      "sepia(0.22) hue-rotate(-18deg) saturate(1.1) brightness(0.94)",
      "sepia(0.32) hue-rotate(-40deg) saturate(0.95) brightness(0.84)",
      "sepia(0.55) hue-rotate(-188deg) saturate(1.3) brightness(0.52)",
    ]
  );

  // Progress bar fill at top edge of the sticky storybook stage
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="story"
      ref={trackRef}
      aria-label="Our Wedding Journey"
      className="relative h-[580svh] w-full bg-[#e6eae3]"
    >
      {/* Sticky full-screen storybook diorama stage */}
      <motion.div
        style={{ backgroundColor: skyBackground }}
        className="sticky top-0 h-[100svh] w-full overflow-hidden"
      >
        {/* Subtle felt weave grain texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
          style={{
            backgroundImage:
              "radial-gradient(rgba(70,87,76,0.16) 0.7px, transparent 0.7px)",
            backgroundSize: "14px 14px",
          }}
        />

        {/* Twinkling stars during twilight & starry night stops */}
        <motion.div
          style={{ opacity: nightOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[9] h-[42svh]"
        >
          {[
            [6, 12], [14, 24], [22, 9], [31, 18], [41, 11], [49, 26],
            [57, 8], [66, 20], [74, 13], [83, 22], [91, 10], [18, 34],
            [36, 32], [62, 30], [79, 34], [94, 28], [11, 16], [46, 17],
            [69, 9], [28, 28],
          ].map(([left, top], i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{
                duration: 2.2 + (i % 4) * 0.6,
                repeat: Infinity,
                delay: (i % 5) * 0.3,
              }}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#fff8e6] shadow-[0_0_8px_#fff8e6]"
              style={{ left: `${left}%`, top: `${top}%` }}
            />
          ))}
        </motion.div>

        {/* Scroll progress hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-1 bg-[#46574c]/12">
          <motion.div
            style={{ scaleX: progressScale, transformOrigin: "left" }}
            className="h-full w-full bg-[#c8503f]"
          />
        </div>

        {/* LAYER 1: Uploaded Pastel Cloud Cutouts floating over the misty sky */}
        <motion.div
          style={{ x: cloudsX, filter: worldFilter }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[2svh] z-[10] flex w-[230vw] items-start justify-around will-change-transform"
        >
          {[
            { w: "w-56 sm:w-80 md:w-[24rem]", mt: "mt-0", flip: false, op: "opacity-95" },
            { w: "w-44 sm:w-64 md:w-72", mt: "mt-16 sm:mt-20", flip: true, op: "opacity-85" },
            { w: "w-60 sm:w-80 md:w-[26rem]", mt: "mt-2", flip: false, op: "opacity-95" },
            { w: "w-48 sm:w-64 md:w-80", mt: "mt-12 sm:mt-16", flip: true, op: "opacity-88" },
            { w: "w-56 sm:w-72 md:w-[24rem]", mt: "mt-4", flip: false, op: "opacity-95" },
            { w: "w-44 sm:w-64 md:w-72", mt: "mt-14 sm:mt-20", flip: true, op: "opacity-88" },
          ].map((cloud, idx) => (
            <div
              key={idx}
              className={`relative shrink-0 aspect-[852/303] ${cloud.w} ${cloud.mt} ${cloud.op} ${
                cloud.flip ? "-scale-x-100" : ""
              }`}
            >
              <Image
                src="/images/story-cloud.png"
                alt=""
                fill
                sizes="(max-width: 640px) 240px, 420px"
                className="object-contain"
              />
            </div>
          ))}
        </motion.div>

        {/* LAYER 2: Real Uncropped Misty Pine Forest & Mountains (full top visible) */}
        <motion.div
          style={{ x: hillsX, filter: worldFilter }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[16svh] z-[6] flex items-end will-change-transform"
        >
          {[0, 1, 2, 3].map((tile) => (
            <div
              key={tile}
              className={`relative aspect-[3/2] h-[84svh] shrink-0 ${
                tile % 2 === 1 ? "-scale-x-100" : ""
              }`}
            >
              <Image
                src="/images/story-forest.jpg"
                alt=""
                fill
                quality={95}
                sizes="1064px"
                className="object-contain object-bottom"
              />
            </div>
          ))}
        </motion.div>

        {/* LAYER 3: Real Asphalt Road Cutout scrolling smoothly underneath the bicycle */}
        <motion.div
          style={{ filter: worldFilter }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[10svh] z-[15] h-[12.5svh] overflow-hidden border-t border-b border-[#3a3632]/40"
        >
          <motion.div
            style={{
              x: roadX,
              backgroundImage: "url('/images/story-road.jpg')",
              backgroundRepeat: "repeat-x",
              backgroundSize: "auto 100%",
            }}
            className="h-full w-[920vw] will-change-transform"
          />
        </motion.div>

        {/* LAYER 4: World Track — Signboards & Vintage Street Lamps */}
        <motion.div
          style={{ x: roadX }}
          className="absolute inset-0 z-[12] flex items-center will-change-transform"
        >
          {stops.map((stop, index) => (
            <div
              key={stop.id}
              style={{ left: `${index * STOP_STEP_VW}vw` }}
              className="absolute inset-y-0 flex w-screen flex-col items-center justify-start pt-[9svh] sm:pt-[8.5svh] px-5"
            >
              {/* Vintage street lamp standing cleanly in the gap between scenes */}
              {index < stops.length - 1 && (
                <VintageLamp
                  glowOpacity={nightOpacity}
                  className="pointer-events-none absolute bottom-[20svh] left-[103vw] sm:left-[86vw] -z-10"
                />
              )}

              {/* Stitched-felt signboard mounted on two espresso wooden posts */}
              <StorySignboard stop={stop} />
            </div>
          ))}
        </motion.div>

        {/* Cute white felt cats sitting on the road at opening & near reception */}
        <motion.div
          style={{ x: roadX }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[24] will-change-transform"
        >
          <FeltCat className="absolute bottom-[16.5svh] left-[12vw] h-11 w-14 sm:left-[26vw] sm:h-14 sm:w-16" />
          <FeltCat className="absolute bottom-[16.5svh] left-[632vw] h-11 w-14 -scale-x-100 sm:left-[626vw] sm:h-14 sm:w-16" />
        </motion.div>

        {/* LAYER 5: Hero Bride & Groom Bicycle Sprite (pinned center foreground) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[12.5svh] z-30 flex justify-center">
          <BicycleCoupleSprite
            wheelRotation={wheelRotation}
            bobY={bikeBobY}
            scrollYProgress={scrollYProgress}
            headlightOpacity={nightOpacity}
          />
        </div>

        {/* LAYER 6: Foreground Deep Sage Turf & Real Daisy Meadow Cutout (fastest parallax) */}
        <motion.div
          style={{ filter: worldFilter }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[10.5svh] border-t-2 border-dashed border-[#8ca08f]/50 bg-[#55685f]"
        />
        <motion.div
          style={{ x: daisiesX, filter: worldFilter }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex items-end will-change-transform"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className={`relative aspect-[800/308] h-[15svh] shrink-0 sm:h-[17.5svh] -ml-1 ${
                i % 2 === 1 ? "-scale-x-100" : ""
              }`}
            >
              <Image
                src="/images/story-daisies.png"
                alt=""
                fill
                quality={95}
                sizes="380px"
                className="object-contain object-bottom"
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/** Stitched cream-beige felt signboard card matching exact live demo tokens */
function StorySignboard({ stop }: { stop: RideStop }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Colored felt button pin centered on top edge with tiny cream pinhole */}
      <div
        aria-hidden="true"
        className="relative z-10 -mb-3 flex h-6 w-6 items-center justify-center rounded-full border border-black/10 shadow-md"
        style={{ backgroundColor: stop.pinColor }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#f5ede0]/90" />
      </div>

      {/* Rounded felt signboard body */}
      <div className="relative w-[min(82vw,420px)] rounded-2xl border border-[#cbbda3] bg-[#efe5d2] px-5 py-5 text-center shadow-[0_18px_38px_-18px_rgba(47,59,51,0.34)] sm:px-9 sm:py-7">
        {/* Dashed perimeter stitching */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-[#c2b294]"
        />

        {/* Title — Parisienne cursive (#46574c) */}
        <h2
          style={{ fontFamily: "var(--font-ride), cursive" }}
          className={`relative text-[#46574c] leading-none font-normal ${
            stop.kind === "closing"
              ? "text-[2.25rem] sm:text-[2.65rem]"
              : "text-[2.6rem] sm:text-[3.1rem]"
          }`}
        >
          {stop.title}
        </h2>

        {/* Date / Subtitle — Cormorant Garamond italic (#46574c) */}
        {stop.date && (
          <p className="relative mt-2 font-serif text-lg sm:text-[1.28rem] font-medium italic leading-tight text-[#46574c]">
            {stop.date}
          </p>
        )}

        {/* Time / Uppercase eyebrow — Cormorant Garamond semibold (#c8503f) */}
        {stop.time && (
          <p className="relative mt-2 font-serif text-[0.95rem] sm:text-[1.02rem] font-semibold uppercase tracking-[0.16em] text-[#c8503f]">
            {stop.time}
          </p>
        )}

        {/* Opening scroll cue arrow */}
        {stop.kind === "opening" && (
          <ArrowDown
            aria-hidden="true"
            className="relative mx-auto mt-2.5 h-4 w-4 animate-bounce text-[#c8503f]"
          />
        )}

        {/* Venue / Closing message — Cormorant Garamond medium (#46574c) */}
        {stop.venue && (
          <p className="relative mt-2 font-serif text-lg sm:text-[1.2rem] font-medium leading-snug text-[#46574c]">
            {stop.venue}
          </p>
        )}

        {/* Dress code / micro note — Cormorant Garamond italic (#7a8a7e) */}
        {stop.note && (
          <p className="relative mt-1.5 font-serif text-[0.95rem] sm:text-[1.02rem] italic text-[#7a8a7e]">
            {stop.note}
          </p>
        )}

        {/* Closing coral pill CTA */}
        {stop.calendarUrl && (
          <a
            href={stop.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-5 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-serif text-xs sm:text-[0.86rem] font-semibold uppercase tracking-[0.15em] text-white transition-transform hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(#e07a63, #c8503f)",
              boxShadow:
                "0 8px 14px -6px rgba(200,80,63,0.6), inset 0 1px 0 rgba(255,255,255,0.35)",
            }}
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Calendar</span>
          </a>
        )}
      </div>

      {/* Two espresso wooden signboard support posts extending cleanly behind the road */}
      <div
        aria-hidden="true"
        className="flex w-[min(64vw,260px)] justify-between"
      >
        <span className="h-[34svh] w-2.5 rounded-b-sm bg-[#3b322c] shadow-inner" />
        <span className="h-[34svh] w-2.5 rounded-b-sm bg-[#3b322c] shadow-inner" />
      </div>
    </div>
  );
}
