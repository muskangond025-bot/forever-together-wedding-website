"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, ExternalLink, MapPin, Sparkles } from "lucide-react";
import type { WeddingEvent } from "@/data/wedding";

interface ScrollCardProps {
  event: WeddingEvent;
  /** Stagger delay in seconds so the 3 scrolls unroll in a gentle wave */
  delay?: number;
}

const UNROLL_DURATION = 1.9;
const UNROLL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Smooth Real Top-to-Bottom Unrolling Parchment Scroll Card
 * ---------------------------------------------------------------------------
 * Always resets to rolled shut when scrolled away. Every time you enter
 * `#events`, it pauses briefly closed, then rolls smoothly downward to reveal
 * the entire uncut scroll image and event details.
 */
export function ScrollCard({ event, delay = 0 }: ScrollCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  // No `once: true` so the scroll resets closed and replays on every visit
  const inView = useInView(wrapperRef, { amount: 0.22 });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!inView) {
      const closeId = window.setTimeout(() => setIsOpen(false), 0);
      return () => window.clearTimeout(closeId);
    }

    // Hold briefly closed so visitors clearly see it start rolled, then unroll
    const openId = window.setTimeout(
      () => setIsOpen(true),
      350 + delay * 1000
    );
    return () => window.clearTimeout(openId);
  }, [inView, delay]);

  return (
    <div
      ref={wrapperRef}
      onClick={() => setIsOpen((prev) => !prev)}
      title={isOpen ? "Click to roll up" : "Click to unroll"}
      className="group w-full max-w-[390px] cursor-pointer"
    >
      <article className="relative aspect-[736/1192] w-full transition-transform duration-500 ease-out group-hover:-translate-y-1 [filter:drop-shadow(0_22px_34px_rgba(24,48,80,0.28))]">
        {/* Full uncut parchment scroll image revealed smoothly from TOP to BOTTOM */}
        <motion.div
          initial={{ clipPath: "inset(0% 0% 88.5% 0%)" }}
          animate={{
            clipPath: isOpen
              ? "inset(0% 0% 0% 0%)"
              : "inset(0% 0% 88.5% 0%)",
          }}
          transition={{
            duration: UNROLL_DURATION,
            ease: UNROLL_EASE,
          }}
          className="absolute inset-0 will-change-[clip-path]"
        >
          <Image
            src="/images/event-scroll.png"
            alt=""
            fill
            quality={95}
            sizes="(max-width: 768px) 92vw, 390px"
            aria-hidden="true"
            className="pointer-events-none select-none object-contain object-center"
          />

          {/* Event content safely positioned inside the clear blue parchment zone:
              clears top cylinder (>14%), bottom cylinder (>15%), and right pink roses (>41%) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 10 }}
            transition={{
              duration: 0.75,
              delay: isOpen ? 0.85 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex h-full w-full flex-col justify-between pl-[9%] pr-[41%] pt-[15.5%] pb-[17.5%] text-left"
            style={{ textShadow: "0 1px 6px rgba(10, 28, 52, 0.55)" }}
          >
            {/* Top block: time, title, venue, divider, description */}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD6DE]/60 bg-[#0F2A4A]/40 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#FFF4F6] backdrop-blur-[2px]">
                <Clock className="h-3 w-3 shrink-0 text-[#FFD6DE]" aria-hidden="true" />
                {event.time}
              </span>

              <h3 className="mt-3.5 font-serif text-[clamp(1.4rem,2vw,1.82rem)] font-semibold leading-[1.08] text-[#FFFBF2]">
                {event.title}
              </h3>

              <p className="mt-1 font-serif italic text-[clamp(0.88rem,1.1vw,1.02rem)] leading-snug text-[#FFD6DE]">
                {event.venue}
              </p>

              <div className="my-3 h-px w-10 bg-[#F4D594]/75" />

              <p className="text-[11.5px] sm:text-[12px] leading-[1.55] text-[#F2F6FA]/95">
                {event.description}
              </p>
            </div>

            {/* Bottom block: address, attire, View Map CTA */}
            <div className="space-y-2.5">
              <div className="space-y-1 text-[10.5px] leading-snug text-[#F6F9FC]/92">
                <p className="flex items-start gap-1.5">
                  <MapPin
                    className="mt-0.5 h-3 w-3 shrink-0 text-[#F4D594]"
                    aria-hidden="true"
                  />
                  <span>{event.address}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Sparkles
                    className="h-3 w-3 shrink-0 text-[#FFD6DE]"
                    aria-hidden="true"
                  />
                  <span>{event.attire}</span>
                </p>
              </div>

              <a
                href={event.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD6DE]/80 bg-[#FFFBF2] px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#183E6B] shadow-md transition-all duration-300 hover:bg-[#FFD6DE] hover:border-[#FFD6DE]"
              >
                <span>View Map</span>
                <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Moving 3D blue roller cylinder that physically unrolls the parchment downward
            and dissolves smoothly into the real bottom roll once finished */}
        <motion.div
          aria-hidden="true"
          initial={{ top: "9%", opacity: 1 }}
          animate={{
            top: isOpen ? "87.5%" : "9%",
            opacity: isOpen ? 0 : 1,
          }}
          transition={{
            top: {
              duration: UNROLL_DURATION,
              ease: UNROLL_EASE,
            },
            opacity: {
              duration: 0.35,
              delay: isOpen ? UNROLL_DURATION - 0.15 : 0,
            },
          }}
          className="pointer-events-none absolute inset-x-[2.5%] z-20 h-[9.5%] rounded-full shadow-[0_12px_22px_rgba(6,20,38,0.52)]"
          style={{
            background:
              "linear-gradient(180deg, #0D2B4E 0%, #3E7AB8 22%, #68A2DA 34%, #255F99 66%, #0B2542 100%)",
          }}
        >
          {/* Highlight sheen across the rolling cylinder */}
          <div className="absolute inset-x-4 top-[22%] h-[16%] rounded-full bg-white/30 blur-[1px]" />
          {/* Left & right dark scroll roll hollow ends */}
          <span className="absolute inset-y-[10%] left-1 w-3 rounded-full bg-[#06182C]/90" />
          <span className="absolute inset-y-[10%] right-1 w-3 rounded-full bg-[#06182C]/90" />
        </motion.div>
      </article>
    </div>
  );
}
