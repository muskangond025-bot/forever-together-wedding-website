"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Images } from "lucide-react";
import { wedding } from "@/data/wedding";
import { FloralDivider } from "./FloralDivider";

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): CountdownValues {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/** Deterministic breeze-blown petals falling from the top flowers down to the top rim of the 4 countdown cards */
const PETALS = [
  { left: "26%", delay: 0.0, dur: 6.2, size: 15, wind: 26, rot: 220, endTop: "47%", tone: "from-[#FFF2F5] via-[#F5AFC0] to-[#DC738C]" },
  { left: "31%", delay: 1.8, dur: 7.4, size: 12, wind: -22, rot: -195, endTop: "46%", tone: "from-[#FFEBF0] via-[#F7BECA] to-[#E2859C]" },
  { left: "36%", delay: 3.1, dur: 6.8, size: 14, wind: 34, rot: 260, endTop: "47%", tone: "from-[#FFF4F6] via-[#F3A8BA] to-[#D46782]" },
  { left: "41%", delay: 0.8, dur: 7.9, size: 11, wind: -18, rot: 185, endTop: "46%", tone: "from-[#FFEFF3] via-[#F8C2CE] to-[#E0879E]" },
  { left: "46%", delay: 2.5, dur: 6.5, size: 14, wind: 28, rot: -230, endTop: "47%", tone: "from-[#FFF2F5] via-[#F4AEBF] to-[#D9718B]" },
  { left: "51%", delay: 4.0, dur: 7.2, size: 13, wind: -26, rot: 245, endTop: "47%", tone: "from-[#FFEBF0] via-[#F7BBC8] to-[#DE7F97]" },
  { left: "56%", delay: 1.3, dur: 6.9, size: 15, wind: 30, rot: -215, endTop: "46%", tone: "from-[#FFF4F7] via-[#F5B0C2] to-[#DB728C]" },
  { left: "61%", delay: 3.6, dur: 7.6, size: 12, wind: -20, rot: 270, endTop: "47%", tone: "from-[#FFEFF2] via-[#F8C4D0] to-[#E38AA1]" },
  { left: "66%", delay: 0.4, dur: 6.4, size: 14, wind: 24, rot: -250, endTop: "46%", tone: "from-[#FFF1F5] via-[#F3A8BA] to-[#D56A84]" },
  { left: "70%", delay: 2.9, dur: 7.5, size: 11, wind: -28, rot: 210, endTop: "47%", tone: "from-[#FFEBF0] via-[#F6B9C7] to-[#DC7B93]" },
  { left: "34%", delay: 5.0, dur: 7.0, size: 13, wind: 20, rot: -180, endTop: "47%", tone: "from-[#FFF3F6] via-[#F5AFC0] to-[#D96F89]" },
  { left: "58%", delay: 4.7, dur: 6.6, size: 12, wind: -32, rot: 235, endTop: "46%", tone: "from-[#FFF0F4] via-[#F7BCC9] to-[#E08198]" },
];

/**
 * Luxury porcelain-blush split-flap card with double gold bezel, sculpted
 * brushed-gold inlaid center seam, cylindrical brass hinge capsules, and
 * smooth 3D mechanical flip animation.
 */
function FlipUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="group relative flex h-[5rem] min-w-[4.7rem] sm:h-[7.2rem] sm:min-w-[7.4rem] md:h-[8.8rem] md:min-w-[9.1rem] items-center justify-center rounded-[1.15rem] border border-[#C89B4D]/60 bg-gradient-to-b from-[#FFFDFD]/96 via-[#FDF2F4]/94 to-[#F6E1E5]/95 px-3 sm:px-4 shadow-[0_24px_46px_-18px_rgba(142,58,76,0.34),0_6px_16px_-8px_rgba(142,58,76,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-[3px]"
        style={{ perspective: "700px" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[0.85rem] border border-[#DFBC76]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 top-1 h-[calc(50%-4px)] rounded-t-[0.85rem] bg-gradient-to-b from-white/75 via-white/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 bottom-1 h-[calc(50%-4px)] rounded-b-[0.85rem] bg-gradient-to-b from-[#E5C2C8]/18 to-transparent"
        />

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ rotateX: -72, opacity: 0.35, scale: 0.96 }}
            animate={{ rotateX: 0, opacity: 1, scale: 1 }}
            exit={{ rotateX: 72, opacity: 0.15, scale: 0.96 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-0 select-none font-serif text-3xl sm:text-5xl md:text-[4rem] font-semibold leading-none tracking-[-0.01em] text-[#3E1D25] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]"
            style={{
              transformOrigin: "center center",
              fontVariantNumeric: "lining-nums tabular-nums",
            }}
          >
            {value}
          </motion.span>
        </AnimatePresence>

        {/* Premium inlaid brushed-gold center split line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[6px] top-1/2 z-10 flex -translate-y-1/2 flex-col"
        >
          <span className="h-[1px] w-full bg-[#6E4D1F]/22" />
          <span
            className="h-[2px] w-full shadow-[0_0_6px_rgba(217,172,91,0.45)]"
            style={{
              background:
                "linear-gradient(90deg, rgba(168,122,50,0.45) 0%, #F7DF9E 22%, #C79543 50%, #F7DF9E 78%, rgba(168,122,50,0.45) 100%)",
            }}
          />
          <span className="h-[1px] w-full bg-white/75" />
        </div>

        {/* Left & right sculpted brushed-gold cylindrical hinges */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[2px] top-1/2 z-20 flex h-5 w-[7px] sm:h-7 sm:w-[9px] -translate-y-1/2 flex-col items-center justify-between rounded-full border border-[#8E6627]/55 py-[2px] shadow-[0_2px_4px_rgba(62,29,37,0.32),inset_0_1px_1px_rgba(255,252,235,0.85)]"
          style={{
            background:
              "linear-gradient(180deg, #F6DC9D 0%, #C49343 32%, #8F6422 54%, #E8C576 82%, #A67930 100%)",
          }}
        >
          <span className="h-[2px] w-[2px] rounded-full bg-[#FFF7DF]/90" />
          <span className="h-[2px] w-[2px] rounded-full bg-[#5C3D12]/60" />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[2px] top-1/2 z-20 flex h-5 w-[7px] sm:h-7 sm:w-[9px] -translate-y-1/2 flex-col items-center justify-between rounded-full border border-[#8E6627]/55 py-[2px] shadow-[0_2px_4px_rgba(62,29,37,0.32),inset_0_1px_1px_rgba(255,252,235,0.85)]"
          style={{
            background:
              "linear-gradient(180deg, #F6DC9D 0%, #C49343 32%, #8F6422 54%, #E8C576 82%, #A67930 100%)",
          }}
        >
          <span className="h-[2px] w-[2px] rounded-full bg-[#FFF7DF]/90" />
          <span className="h-[2px] w-[2px] rounded-full bg-[#5C3D12]/60" />
        </span>
      </div>

      <span className="mt-3.5 sm:mt-4 font-display text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7D2E3F]">
        {label}
      </span>
    </div>
  );
}

/**
 * Full-bleed light-pink floral countdown banner with an opening wall of
 * 3 fanned luxury pre-wedding frames (punched transparent photo windows).
 * Once scrolled into view (or clicked), the frames gracefully part & clear
 * away to reveal the live January 1, 2027 countdown underneath.
 */
export function FlipCountdown() {
  const sectionRef = useRef<HTMLDivElement>(null);
  // Wait until most of the section is clearly visible on screen, and re-arm when scrolled away
  const inView = useInView(sectionRef, { amount: 0.55 });
  const [time, setTime] = useState<CountdownValues | null>(null);
  const [framesCleared, setFramesCleared] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  // Live countdown ticker
  useEffect(() => {
    const update = () => setTime(getTimeLeft(wedding.dateIso));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Reset frames when scrolled away, hold for 3.8s once in view, then smoothly clear away
  useEffect(() => {
    if (!inView) {
      const resetId = window.setTimeout(() => {
        setFramesCleared(false);
      }, 0);
      return () => window.clearTimeout(resetId);
    }

    if (framesCleared) return;
    const bumpId = window.setTimeout(() => setCycleKey((k) => k + 1), 0);
    const clearId = window.setTimeout(() => {
      setFramesCleared(true);
    }, 3800);

    return () => {
      window.clearTimeout(bumpId);
      window.clearTimeout(clearId);
    };
  }, [inView, framesCleared]);

  const fmt = (val: number | undefined) =>
    val === undefined ? "--" : String(val).padStart(2, "0");

  const frames = wedding.preWeddingFrames;

  return (
    <div
      ref={sectionRef}
      className="relative flex min-h-[580px] sm:min-h-[640px] md:min-h-[700px] w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_48%,#FCE0E7_0%,#F6C9D5_58%,#EBB3C3_100%)] px-5 py-20 sm:px-8 sm:py-24 text-center"
    >
      {/* Static floral frame — zero zoom in/out — blended onto the rosy pink canvas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/countdown-floral-bg.jpg"
          alt=""
          fill
          quality={95}
          sizes="100vw"
          className="hidden md:block object-cover object-center mix-blend-multiply opacity-95"
        />
        <Image
          src="/images/countdown-floral-portrait.jpg"
          alt=""
          fill
          quality={95}
          sizes="100vw"
          className="md:hidden object-cover object-center mix-blend-multiply opacity-95"
        />
      </div>

      {/* Breeze-blown rose petals falling from top flowers down onto the countdown card rims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {PETALS.map((petal, idx) => (
          <motion.span
            key={idx}
            initial={{ top: "-4%", x: 0, rotate: 0, opacity: 0 }}
            animate={{
              top: ["-4%", "14%", "32%", petal.endTop],
              x: [0, petal.wind * 0.6, -petal.wind * 0.35, petal.wind * 0.5],
              rotate: [0, petal.rot * 0.4, petal.rot * 0.72, petal.rot],
              opacity: [0, 0.92, 0.88, 0],
            }}
            transition={{
              duration: petal.dur,
              delay: petal.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute block rounded-tl-full rounded-br-full bg-gradient-to-br ${petal.tone} shadow-[0_2px_6px_rgba(142,58,76,0.22)]`}
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 0.72}px`,
            }}
          />
        ))}
      </div>

      {/* Underlying live countdown */}
      <div className="relative z-10 mx-auto max-w-4xl px-2">
        <p className="font-script text-3xl sm:text-4xl md:text-[2.9rem] leading-none text-[#8F2F43]">
          Counting Down
        </p>

        <h2 className="mt-2 font-display text-2xl sm:text-4xl md:text-[2.85rem] font-semibold uppercase tracking-[0.22em] text-[#3E1D25]">
          Coming Soon
        </h2>

        <FloralDivider className="mt-4 sm:mt-5" />

        <div
          aria-label="Countdown to January 1, 2027"
          className="mx-auto mt-9 sm:mt-11 grid max-w-fit grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5 md:gap-7 justify-items-center"
        >
          <FlipUnit value={fmt(time?.days)} label="Days" />
          <FlipUnit value={fmt(time?.hours)} label="Hours" />
          <FlipUnit value={fmt(time?.minutes)} label="Minutes" />
          <FlipUnit value={fmt(time?.seconds)} label="Seconds" />
        </div>

        <p
          className="mx-auto mt-9 sm:mt-11 inline-block max-w-lg rounded-full bg-[#FFF7F9]/75 px-5 py-2 font-serif italic text-base sm:text-lg font-medium leading-relaxed text-[#3A1822] shadow-[0_6px_18px_-10px_rgba(110,36,52,0.3)] backdrop-blur-[3px]"
        >
          Every moment brings us closer to{" "}
          <span className="not-italic font-bold text-[#7D1E31]">
            January 1, 2027
          </span>{" "}
          — celebrating {wedding.couple.first} &amp; {wedding.couple.second}.
        </p>
      </div>

      {/* ==================================================================
          OPENING WALL OF 3 PRE-WEDDING FRAMES (parts away to reveal countdown)
         ================================================================== */}
      <div
        onClick={() => setFramesCleared(true)}
        aria-hidden={framesCleared}
        className={`absolute inset-0 z-30 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_50%,rgba(62,18,26,0.42),rgba(42,10,16,0.68))] transition-opacity duration-700 ${
          framesCleared
            ? "pointer-events-none opacity-0"
            : "cursor-pointer opacity-100"
        }`}
      >
        <div className="relative flex w-full max-w-6xl items-center justify-center px-4">
          {frames.map((frame, index) => {
            // Left glides left, Center lifts upward, Right glides right
            const exitTarget =
              index === 0
                ? { x: "-135%", y: "10%", rotate: -22, opacity: 0 }
                : index === 1
                ? { x: "0%", y: "-125%", rotate: 0, opacity: 0, scale: 0.9 }
                : { x: "135%", y: "10%", rotate: 22, opacity: 0 };

            const resting =
              index === 0
                ? { x: "8%", y: "4%", rotate: -8, opacity: 1, scale: 0.92 }
                : index === 1
                ? { x: "0%", y: "-2%", rotate: 0, opacity: 1, scale: 1.04 }
                : { x: "-8%", y: "4%", rotate: 8, opacity: 1, scale: 0.92 };

            return (
              <motion.div
                key={frame.id}
                initial={resting}
                animate={framesCleared ? exitTarget : resting}
                transition={{
                  duration: 1.05,
                  delay: framesCleared ? (index === 1 ? 0 : 0.08) : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative shrink-0 overflow-hidden rounded-lg shadow-[0_32px_70px_-14px_rgba(24,4,8,0.72)] ${
                  index === 1
                    ? "z-20 aspect-[736/1104] w-[56vw] max-w-[330px] sm:w-[34vw] md:w-[340px]"
                    : index === 0
                    ? "z-10 hidden sm:block aspect-[600/893] w-[28vw] max-w-[290px] md:w-[300px]"
                    : "z-10 hidden sm:block aspect-[736/1318] w-[24vw] max-w-[250px] md:w-[255px]"
                }`}
              >
                {/* Pre-wedding couple photo tucked strictly behind the transparent window */}
                <div
                  className="absolute overflow-hidden"
                  style={{
                    left: frame.window.left,
                    top: frame.window.top,
                    width: frame.window.width,
                    height: frame.window.height,
                  }}
                >
                  <Image
                    src={frame.photoSrc}
                    alt={frame.alt}
                    fill
                    sizes="340px"
                    className="object-cover object-center"
                  />
                </div>

                {/* Real rose / pearl / gold frame PNG overlapping cleanly above the photo edges */}
                <Image
                  src={frame.frameSrc}
                  alt=""
                  fill
                  sizes="360px"
                  className="relative z-10 object-cover object-center"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Subtle hint + golden progress line while frames are showing */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center gap-2 px-4">
          <p className="text-center font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FFF4DE]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Pre-Wedding Memories · Revealing Countdown
          </p>
          {inView && !framesCleared && (
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/25">
              <motion.div
                key={cycleKey}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 3.8, ease: "linear" }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-[#F2D28B]"
              />
            </div>
          )}
        </div>
      </div>

      {/* Subtle button to bring the pre-wedding frames back anytime */}
      {framesCleared && (
        <button
          type="button"
          onClick={() => setFramesCleared(false)}
          className="absolute bottom-5 right-5 z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C89B4D]/55 bg-[#FFFDF9]/85 px-4 py-1.5 font-display text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6E2736] shadow-sm backdrop-blur-sm transition-colors hover:border-[#8F2F43] hover:bg-[#FFFDF9]"
        >
          <Images className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View Frames</span>
        </button>
      )}
    </div>
  );
}
