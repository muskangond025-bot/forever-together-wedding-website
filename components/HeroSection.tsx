"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarHeart } from "lucide-react";
import { wedding } from "@/data/wedding";
import { HangingLantern } from "./RoyalPalaceArt";

type HeroStage =
  | "doors"
  | "tunnel"
  | "save-the-date"
  | "invite";

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

/**
 * Full-Screen Royal Palace Wedding Invitation Hero (100vw × 100svh)
 * ---------------------------------------------------------------------------
 * Starts calmly on the closed full-width palace entrance (solid boiserie walls,
 * velvet drapes, chandelier, and carved ivory-and-gold double doors — no corridor
 * peeking on the sides). Clicking anywhere plays the smooth sequence:
 *   1. `doors`         → waits for user click
 *   2. `tunnel`        → ONLY the carved double-door leaves swing open inward on
 *                        their real brass hinges while the archway zooms past the
 *                        camera into the chandelier corridor tunnel
 *   3. `save-the-date` → direct silky crossfade (zero flash/spark!) straight into
 *                        the stacked calligraphy calendar + animated heart
 *   4. `invite`        → crisp Mughal invitation typography floating transparently
 *                        over the chandelier hall + 4 swaying lanterns
 */
export function HeroSection() {
  const [stage, setStage] = useState<HeroStage>("doors");
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [sequenceKey, setSequenceKey] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const playSequence = useCallback(() => {
    clearTimers();
    setSequenceKey((k) => k + 1);
    setDoorsOpen(true);
    setStage("tunnel");

    // Direct silky crossfade straight from the corridor tunnel into Save the Date (no blank flash!)
    timersRef.current.push(
      window.setTimeout(() => {
        setStage("save-the-date");
      }, 2650)
    );

    // Dissolve into the full sequential Invitation Card
    timersRef.current.push(
      window.setTimeout(() => {
        setStage("invite");
      }, 5900)
    );
  }, [clearTimers]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  function handleHeroClick() {
    if (stage === "doors") {
      playSequence();
    }
  }

  function toggleSaveTheDate() {
    clearTimers();
    setDoorsOpen(true);
    setStage((prev) => (prev === "save-the-date" ? "invite" : "save-the-date"));
  }

  const calendarCells = useMemo(() => {
    const blanks = Array.from(
      { length: wedding.card.monthStartWeekday },
      () => null
    );
    const days = Array.from(
      { length: wedding.card.daysInMonth },
      (_, idx) => idx + 1
    );
    return [...blanks, ...days];
  }, []);

  // Crisp top-to-bottom calligraphy reveal inside the parchment arch
  const revealLine = (step: number) => ({
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.72,
      delay: 0.16 + step * 0.22,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  const showTunnel = stage === "doors" || stage === "tunnel";
  const showParchment = stage === "save-the-date" || stage === "invite";

  return (
    <section
      id="top"
      onClick={handleHeroClick}
      className={`palace-perspective relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#220407] [container-type:size] ${
        stage === "doors" ? "cursor-pointer" : ""
      }`}
    >
      {/* ==================================================================
          LAYER 1: Chandelier Corridor Tunnel Walk-Through (16:9)
         ================================================================== */}
      <motion.div
        key={`tunnel-${sequenceKey}`}
        initial={{ opacity: 1 }}
        animate={{ opacity: showParchment ? 0 : 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute inset-0 h-full w-full overflow-hidden ${
          showTunnel ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <motion.div
          initial={{ scale: 1.0 }}
          animate={{
            scale: stage === "tunnel" ? 1.92 : 1.02,
          }}
          transition={{ duration: 3.3, ease: [0.33, 0.04, 0.22, 1] }}
          style={{ transformOrigin: "50% 49%" }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <Image
            src="/images/palace-corridor.jpg"
            alt="Grand chandelier-lit royal palace corridor tunnel"
            fill
            preload
            sizes="100vw"
            quality={95}
            className="object-cover object-center brightness-[0.94]"
          />
        </motion.div>

        {/* Outer parallax echo ring rushing past edges for real 3D tunnel depth */}
        {stage === "tunnel" && (
          <motion.div
            aria-hidden="true"
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 2.45, opacity: [0, 0.36, 0] }}
            transition={{ duration: 2.75, delay: 0.28, ease: "easeIn" }}
            style={{
              transformOrigin: "50% 49%",
              WebkitMaskImage:
                "radial-gradient(ellipse 44% 52% at 50% 49%, transparent 44%, black 88%)",
              maskImage:
                "radial-gradient(ellipse 44% 52% at 50% 49%, transparent 44%, black 88%)",
            }}
            className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
          >
            <Image
              src="/images/palace-corridor.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center brightness-[0.92]"
            />
          </motion.div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_58%_at_50%_48%,transparent_30%,rgba(32,4,7,0.44)_100%)]"
        />

        {/* Floating title drifting forward inside the tunnel */}
        {stage === "tunnel" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 12 }}
            animate={{
              opacity: [0, 0, 1, 1, 0],
              scale: [0.84, 0.88, 1.02, 1.18, 1.24],
              y: [12, 10, 0, -4, -8],
            }}
            transition={{
              duration: 2.75,
              times: [0, 0.24, 0.44, 0.8, 1],
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
          >
            <p className="font-script text-[clamp(3.1rem,8.4vw,6.6rem)] leading-none text-[#F6E9D2] drop-shadow-[0_6px_26px_rgba(44,4,9,0.92)]">
              {wedding.card.eventTitle}
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* ==================================================================
          LAYER 2: Full-Screen Transparent Palace Arch Stage (no cream box!)
         ================================================================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showParchment ? 1 : 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute inset-0 h-full w-full overflow-hidden ${
          showParchment ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Mobile/portrait: full-bleed sharp 9:16 Mughal parchment arch */}
        <div className="absolute inset-0 md:hidden" aria-hidden="true">
          <Image
            src="/images/palace-parchment.jpg"
            alt=""
            fill
            quality={95}
            sizes="100vw"
            className="object-cover object-center brightness-[0.9]"
          />
        </div>

        {/* Desktop/tablet wide: continuous full-bleed palace corridor with NO cream/white overlay */}
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          aria-hidden="true"
        >
          <Image
            src="/images/palace-corridor.jpg"
            alt=""
            fill
            quality={95}
            sizes="100vw"
            className="object-cover object-center brightness-[0.72] contrast-[1.06]"
          />

          {/* Seamless full-bleed warm dark vignette (100% see-through, zero box/rectangle) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_62%_76%_at_50%_52%,rgba(28,4,8,0.52)_0%,rgba(28,4,8,0.22)_60%,rgba(28,4,8,0.44)_100%)]"
          />

          {/* Crisp top crimson & ivory rose arch crown */}
          <div className="absolute inset-x-0 top-0 mx-auto h-[29svh] w-[min(70vw,980px)] overflow-hidden">
            <Image
              src="/images/palace-parchment.jpg"
              alt=""
              fill
              quality={95}
              sizes="72vw"
              className="object-cover object-[50%_17%] brightness-[0.9] contrast-[1.06] saturate-[1.06]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 76%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 76%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>

          {/* Clean antique gold hairline arch framing the invitation text */}
          <div className="pointer-events-none absolute inset-x-[17.5vw] inset-y-[3svh] rounded-t-[170px] rounded-b-lg border border-gold/55" />
          <div className="pointer-events-none absolute inset-x-[calc(17.5vw+7px)] inset-y-[calc(3svh+7px)] rounded-t-[163px] rounded-b-md border border-gold/30" />

          {/* 4 symmetrically hanging swaying Moroccan gold lanterns */}
          <HangingLantern
            id="parchment-outer-left"
            chainHeight={72}
            variant="slow"
            className="absolute top-[3svh] left-[22vw] z-20"
          />
          <HangingLantern
            id="parchment-inner-left"
            chainHeight={116}
            variant="alt"
            className="absolute top-[3svh] left-[27.5vw] z-20"
          />
          <HangingLantern
            id="parchment-inner-right"
            chainHeight={116}
            variant="slow"
            className="absolute top-[3svh] right-[27.5vw] z-20"
          />
          <HangingLantern
            id="parchment-outer-right"
            chainHeight={72}
            variant="alt"
            className="absolute top-[3svh] right-[22vw] z-20"
          />
        </div>

        {/* Centered Save the Date OR Invitation Card Typography floating transparently over the hall */}
        <div
          key={`${stage}-${sequenceKey}`}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center px-[20%] pt-[39svh] pb-[11svh] text-center md:px-10 md:pt-[19svh] md:pb-[11svh]"
          style={{
            textShadow:
              "0 2px 14px rgba(20, 3, 5, 0.94), 0 0 4px rgba(20, 3, 5, 0.88)",
          }}
        >
          <AnimatePresence mode="wait">
            {stage === "save-the-date" && (
              <motion.div
                key="save-the-date-copy"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full max-w-md flex-col items-center"
              >
                <div className="font-script text-[clamp(2.8rem,7.8svh,5.2rem)] leading-[0.84] text-[#FFF6E5]">
                  <span className="block">Save</span>
                  <span className="block text-[clamp(2.2rem,6svh,4rem)] text-[#F0CE82]">
                    the
                  </span>
                  <span className="block">Date</span>
                </div>

                <p className="mt-[clamp(0.7rem,2.4svh,1.6rem)] font-display text-[clamp(1rem,2.7svh,1.7rem)] font-semibold uppercase tracking-[0.18em] text-[#F0CE82]">
                  {wedding.card.monthUpper}
                </p>

                <div className="mt-[clamp(0.6rem,2svh,1.3rem)] w-full max-w-sm">
                  <div className="grid grid-cols-7 border-b border-[#F0CE82]/45 pb-1.5 text-center">
                    {WEEKDAYS.map((day) => (
                      <span
                        key={day}
                        className="font-display text-[clamp(0.55rem,1.15svh,0.75rem)] font-semibold tracking-[0.06em] text-[#F0CE82]"
                      >
                        {day}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2.5 grid grid-cols-7 gap-y-[clamp(0.35rem,1.2svh,0.85rem)] text-center">
                    {calendarCells.map((day, idx) => {
                      const isWeddingDay = day === wedding.card.highlightDay;
                      return (
                        <div
                          key={idx}
                          className="relative flex h-[clamp(1.25rem,3.5svh,2.25rem)] items-center justify-center"
                        >
                          {day && (
                            <span
                              className={`relative z-10 font-serif text-[clamp(0.82rem,2.1svh,1.22rem)] tabular-nums ${
                                isWeddingDay
                                  ? "font-bold text-[#FFE39C]"
                                  : "font-medium text-[#FFF6E5]"
                              }`}
                            >
                              {day}
                            </span>
                          )}
                          {isWeddingDay && (
                            <svg
                              viewBox="0 0 42 38"
                              fill="none"
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 m-auto h-[clamp(1.7rem,4.4svh,2.7rem)] w-[clamp(1.9rem,4.9svh,3rem)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
                            >
                              <motion.path
                                d="M21 34 C12 27 4 20 4 12.5 C4 6.5 9 3 14.2 3 C17.5 3 20 5 21 7.6 C22 5 24.5 3 27.8 3 C33 3 38 6.5 38 12.5 C38 20 30 27 21 34 Z"
                                stroke="#F0CE82"
                                strokeWidth="2.1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{
                                  duration: 1.35,
                                  delay: 0.3,
                                  ease: "easeInOut",
                                }}
                              />
                            </svg>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {stage === "invite" && (
              <motion.div
                key="invite-copy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.38 }}
                className="flex w-full max-w-2xl flex-col items-center [transform:translateZ(0)]"
              >
                {/* Optional Arabic/Urdu calligraphy line (set `arabicLine` in data/wedding.ts) */}
                {wedding.card.arabicLine && (
                  <motion.p
                    {...revealLine(0)}
                    dir="rtl"
                    style={{ fontFamily: "var(--font-arabic), Georgia, serif" }}
                    className="text-[clamp(1.25rem,3.1svh,2.1rem)] leading-relaxed text-[#F0CE82]"
                  >
                    {wedding.card.arabicLine}
                  </motion.p>
                )}

                {/* 1. Opening blessing */}
                <motion.p
                  {...revealLine(wedding.card.arabicLine ? 0.5 : 0)}
                  className="font-script text-[clamp(1.38rem,3.6svh,2.5rem)] leading-[1.08] text-[#F0CE82]"
                >
                  With The Grace Of Love
                </motion.p>
                <motion.p
                  {...revealLine(wedding.card.arabicLine ? 0.85 : 0.35)}
                  className="mt-0.5 max-w-md font-serif text-[clamp(0.75rem,1.65svh,1rem)] font-medium leading-snug tracking-[0.06em] text-[#FFF6E5]"
                >
                  {wedding.card.blessing}
                </motion.p>

                {/* 2. Hosts header */}
                <motion.p
                  {...revealLine(1.1)}
                  className="mt-[clamp(0.5rem,1.8svh,1.2rem)] font-display text-[clamp(0.82rem,2svh,1.2rem)] font-semibold uppercase tracking-[0.16em] text-[#F0CE82]"
                >
                  {wedding.card.hosts}
                </motion.p>

                {/* 3. Request micro-caps line */}
                <motion.p
                  {...revealLine(1.55)}
                  className="mt-1 max-w-lg font-display text-[clamp(0.56rem,1.22svh,0.76rem)] font-semibold uppercase leading-snug tracking-[0.16em] text-[#FFF6E5]"
                >
                  {wedding.card.requestLine}
                </motion.p>

                {/* 4. Primary ornate script title */}
                <motion.h1
                  {...revealLine(2.0)}
                  className="mt-[clamp(0.2rem,0.85svh,0.5rem)] font-script text-[clamp(2.35rem,7.4svh,5.1rem)] font-normal leading-[1.04] text-[#FFF6E5]"
                >
                  {wedding.card.eventTitle}
                </motion.h1>

                {/* 5. Connector */}
                <motion.p
                  {...revealLine(2.45)}
                  className="mt-0.5 font-display text-[clamp(0.56rem,1.22svh,0.76rem)] font-semibold uppercase tracking-[0.18em] text-[#F0CE82]"
                >
                  {wedding.card.connector}
                </motion.p>

                {/* 6. Couple names */}
                <motion.div
                  {...revealLine(2.9)}
                  className="mt-[clamp(0.2rem,0.85svh,0.6rem)] flex flex-col items-center leading-none md:flex-row md:gap-4"
                >
                  <span className="font-script text-[clamp(1.95rem,5.6svh,3.85rem)] leading-[1.04] text-[#FFF6E5]">
                    {wedding.couple.fullNames.split(" & ")[0]}
                  </span>
                  <span className="font-serif text-[clamp(0.95rem,2.5svh,1.6rem)] italic text-[#F0CE82]">
                    &amp;
                  </span>
                  <span className="font-script text-[clamp(1.95rem,5.6svh,3.85rem)] leading-[1.04] text-[#FFF6E5]">
                    {wedding.couple.fullNames.split(" & ")[1]}
                  </span>
                </motion.div>

                {/* 7. Day / Date / Time block */}
                <motion.div
                  {...revealLine(3.45)}
                  className="mt-[clamp(0.5rem,1.75svh,1.2rem)] space-y-0.5 font-display text-[#FFF6E5]"
                >
                  <p className="text-[clamp(0.6rem,1.32svh,0.82rem)] font-semibold uppercase tracking-[0.22em]">
                    {wedding.card.dayLabel}
                  </p>
                  <p className="text-[clamp(0.86rem,2.3svh,1.48rem)] font-bold uppercase tracking-[0.16em] text-[#F0CE82]">
                    {wedding.card.dateUpper}
                  </p>
                  <p className="text-[clamp(0.6rem,1.32svh,0.82rem)] font-semibold uppercase tracking-[0.18em]">
                    {wedding.card.timeUpper}
                  </p>
                </motion.div>

                {/* 8. Venue block */}
                <motion.div
                  {...revealLine(4.0)}
                  className="mt-[clamp(0.45rem,1.55svh,1.05rem)] space-y-0.5"
                >
                  <p className="font-display text-[clamp(0.68rem,1.5svh,0.92rem)] font-semibold uppercase tracking-[0.24em] text-[#F0CE82]">
                    Venue
                  </p>
                  <p className="max-w-lg font-display text-[clamp(0.56rem,1.24svh,0.78rem)] font-medium uppercase leading-relaxed tracking-[0.14em] text-[#FFF6E5]">
                    {wedding.card.venueLines.join(" · ")}
                  </p>
                </motion.div>

                {/* 9. Fine gold divider */}
                <motion.div
                  {...revealLine(4.4)}
                  aria-hidden="true"
                  className="my-[clamp(0.4rem,1.35svh,0.9rem)] h-px w-36 bg-[#F0CE82]/75 shadow-[0_1px_6px_rgba(0,0,0,0.65)]"
                />

                {/* 10. R.S.V.P. footer */}
                <motion.div {...revealLine(4.75)} className="space-y-0.5">
                  <a
                    href="#rsvp"
                    className="inline-block font-display text-[clamp(0.72rem,1.7svh,1rem)] font-bold uppercase tracking-[0.26em] text-[#F0CE82] transition-colors hover:text-[#FFF6E5]"
                  >
                    R.S.V.P.
                  </a>
                  <p className="font-display text-[clamp(0.58rem,1.28svh,0.8rem)] font-semibold uppercase tracking-[0.16em] text-[#FFF6E5]">
                    {wedding.card.rsvpHosts}{" "}
                    <span className="font-normal text-[#F3E5CE]">
                      {wedding.card.rsvpFooter}
                    </span>
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ==================================================================
          LAYER 3: Click-to-Open Full-Width Palace Entrance & Brass-Hinged Doors
          - Closed: solid full-width royal palace doorway (zero corridor peeking!)
          - On click: ONLY the two carved double-door leaves swing open inward,
            then the arch frame zooms forward past the camera into the tunnel.
         ================================================================== */}
      <div
        aria-hidden={doorsOpen}
        className={`absolute inset-0 z-30 overflow-hidden ${
          doorsOpen ? "pointer-events-none" : "pointer-events-auto cursor-pointer"
        }`}
      >
        {/* ---- DESKTOP / LAPTOP WIDE (1344 × 756, 16:9) ---- */}
        <motion.div
          initial={{ scale: 1, opacity: 1 }}
          animate={{
            scale: doorsOpen ? 3.55 : 1,
            opacity: doorsOpen ? 0 : 1,
          }}
          transition={{
            scale: {
              duration: 2.1,
              delay: doorsOpen ? 0.55 : 0,
              ease: [0.42, 0.02, 0.22, 1],
            },
            opacity: {
              duration: 0.55,
              delay: doorsOpen ? 2.0 : 0,
              ease: "easeOut",
            },
          }}
          style={{ transformOrigin: "49.96% 56.48%" }}
          className="absolute inset-0 hidden items-center justify-center md:flex will-change-transform"
        >
          <div
            className="palace-perspective relative shrink-0"
            style={{
              width: "max(100cqw, calc(100cqh * 1344 / 756))",
              height: "max(100cqh, calc(100cqw * 756 / 1344))",
            }}
          >
            {/* Left carved ivory-and-gold double door leaf (hinged on real brass pins) */}
            <motion.div
              initial={{ rotateY: 0, filter: "brightness(1)" }}
              animate={{
                rotateY: doorsOpen ? -112 : 0,
                filter: doorsOpen ? "brightness(0.68)" : "brightness(1)",
              }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                left: "38.467%",
                top: "24.074%",
                width: "11.533%",
                height: "64.815%",
                transformOrigin: "left center",
                backfaceVisibility: "hidden",
              }}
              className="absolute z-10 will-change-transform"
            >
              <Image
                src="/images/palace-wide-door-left.png"
                alt=""
                fill
                preload
                quality={95}
                sizes="15vw"
                className="object-fill"
              />
            </motion.div>

            {/* Right carved ivory-and-gold double door leaf (hinged on real brass pins) */}
            <motion.div
              initial={{ rotateY: 0, filter: "brightness(1)" }}
              animate={{
                rotateY: doorsOpen ? 112 : 0,
                filter: doorsOpen ? "brightness(0.68)" : "brightness(1)",
              }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                left: "50.000%",
                top: "24.074%",
                width: "11.458%",
                height: "64.815%",
                transformOrigin: "right center",
                backfaceVisibility: "hidden",
              }}
              className="absolute z-10 will-change-transform"
            >
              <Image
                src="/images/palace-wide-door-right.png"
                alt=""
                fill
                preload
                quality={95}
                sizes="15vw"
                className="object-fill"
              />
            </motion.div>

            {/* Stationary full-width palace wall, chandelier, crimson rose arch & hollow doorway */}
            <Image
              src="/images/palace-wide-arch-frame.png"
              alt="Grand royal palace entrance with chandelier, crimson rose arch, velvet drapes, and closed carved ivory-and-gold double doors"
              fill
              preload
              quality={95}
              sizes="100vw"
              className="pointer-events-none z-20 object-fill select-none"
            />
          </div>
        </motion.div>

        {/* ---- MOBILE / PORTRAIT (756 × 1344, 9:16) ---- */}
        <motion.div
          initial={{ scale: 1, opacity: 1 }}
          animate={{
            scale: doorsOpen ? 3.2 : 1,
            opacity: doorsOpen ? 0 : 1,
          }}
          transition={{
            scale: {
              duration: 2.05,
              delay: doorsOpen ? 0.55 : 0,
              ease: [0.42, 0.02, 0.22, 1],
            },
            opacity: {
              duration: 0.55,
              delay: doorsOpen ? 1.95 : 0,
              ease: "easeOut",
            },
          }}
          style={{ transformOrigin: "49.55% 56.4%" }}
          className="absolute inset-0 flex items-center justify-center md:hidden will-change-transform"
        >
          <div
            className="palace-perspective relative shrink-0"
            style={{
              width: "max(100cqw, calc(100cqh * 756 / 1344))",
              height: "max(100cqh, calc(100cqw * 1344 / 756))",
            }}
          >
            {/* Left double door leaf */}
            <motion.div
              initial={{ rotateY: 0, filter: "brightness(1)" }}
              animate={{
                rotateY: doorsOpen ? -112 : 0,
                filter: doorsOpen ? "brightness(0.68)" : "brightness(1)",
              }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                left: "27.12%",
                top: "26.19%",
                width: "22.49%",
                height: "60.42%",
                transformOrigin: "left center",
                backfaceVisibility: "hidden",
              }}
              className="absolute z-10 will-change-transform"
            >
              <Image
                src="/images/palace-door-left.png"
                alt=""
                fill
                preload
                quality={95}
                sizes="30vw"
                className="object-fill"
              />
            </motion.div>

            {/* Right double door leaf */}
            <motion.div
              initial={{ rotateY: 0, filter: "brightness(1)" }}
              animate={{
                rotateY: doorsOpen ? 112 : 0,
                filter: doorsOpen ? "brightness(0.68)" : "brightness(1)",
              }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                left: "49.60%",
                top: "26.19%",
                width: "22.35%",
                height: "60.42%",
                transformOrigin: "right center",
                backfaceVisibility: "hidden",
              }}
              className="absolute z-10 will-change-transform"
            >
              <Image
                src="/images/palace-door-right.png"
                alt=""
                fill
                preload
                quality={95}
                sizes="30vw"
                className="object-fill"
              />
            </motion.div>

            {/* Stationary portrait palace archway frame */}
            <Image
              src="/images/palace-arch-frame.png"
              alt="Royal palace archway with crystal chandelier, crimson roses, hanging lanterns, and closed carved ivory-and-gold double doors"
              fill
              preload
              quality={95}
              sizes="100vw"
              className="pointer-events-none z-20 object-fill select-none"
            />
          </div>
        </motion.div>
      </div>

      {/* Eye-catching royal gold Save the Date / View Card button */}
      {showParchment && (
        <div
          className="absolute inset-x-0 bottom-6 z-40 flex items-center justify-center px-4"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.button
            type="button"
            onClick={toggleSaveTheDate}
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#FFF1C7]/85 px-8 py-3 font-display text-[11px] font-bold uppercase tracking-[0.26em] text-[#2B060A] ring-1 ring-[#F0CE82]/55 ring-offset-2 ring-offset-[#260408]/55 transition-shadow duration-300 hover:shadow-[0_14px_38px_-6px_rgba(240,206,130,0.75)]"
            style={{
              background:
                "linear-gradient(135deg, #FCE7B2 0%, #D9AC5B 45%, #B88635 78%, #E6C174 100%)",
              boxShadow:
                "0 10px 28px -6px rgba(240,206,130,0.52), 0 4px 14px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,252,240,0.85), inset 0 -1px 2px rgba(90,56,12,0.35)",
            }}
          >
            {/* Subtle sweeping metallic shimmer */}
            <motion.span
              aria-hidden="true"
              initial={{ x: "-130%" }}
              animate={{ x: "230%" }}
              transition={{
                duration: 1.35,
                repeat: Infinity,
                repeatDelay: 2.6,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
            />

            <CalendarHeart
              className="relative z-10 h-4 w-4 text-[#5C0D14] transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="relative z-10">
              {stage === "save-the-date" ? "View Card" : "Save the Date"}
            </span>
          </motion.button>
        </div>
      )}
    </section>
  );
}
