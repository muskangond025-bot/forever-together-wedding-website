import Image from "next/image";
import { Sparkles } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Reveal } from "./Reveal";

const MEN_BULLETS = [
  "Tailored suits, linen blazers, or classic bandhgala & kurta-jacket sets",
  "Breathable wool blends, fine linen, raw silk, or crisp woven cotton",
  "Polished tan or espresso loafers, classic oxfords, or handcrafted juttis",
];

const WOMEN_BULLETS = [
  "Floor-length or midi gowns, embroidered sarees, or flowing silk lehengas",
  "Chiffon, organza, satin, or lightweight silk with graceful movement",
  "Block heels, dressy wedges, or embellished flats suited for garden lawns",
];

const AVOID_COLORS = [
  { name: "White", hex: "#FAF9F7", darkX: true },
  { name: "Ivory", hex: "#EFE4CF", darkX: true },
  { name: "Bright Red", hex: "#9B0A10", darkX: false },
  { name: "Neon Pink", hex: "#EA99A8", darkX: true },
  { name: "Light Blue", hex: "#AEC0CC", darkX: true },
];

/** Deterministic delicate ruby & gold sparkle dust matching the uploaded poster corners */
const SPARKLES = [
  { left: "66%", top: "4%", size: 4, op: 0.7 },
  { left: "73%", top: "8%", size: 3, op: 0.85 },
  { left: "79%", top: "5%", size: 5, op: 0.6 },
  { left: "86%", top: "10%", size: 3.5, op: 0.9 },
  { left: "92%", top: "6%", size: 4.5, op: 0.75 },
  { left: "82%", top: "17%", size: 3, op: 0.7 },
  { left: "90%", top: "18%", size: 4, op: 0.8 },
  { left: "74%", top: "14%", size: 2.5, op: 0.65 },
  { left: "8%", top: "84%", size: 3.5, op: 0.75 },
  { left: "14%", top: "90%", size: 4.5, op: 0.85 },
  { left: "22%", top: "87%", size: 3, op: 0.7 },
  { left: "10%", top: "94%", size: 5, op: 0.6 },
  { left: "28%", top: "93%", size: 3.5, op: 0.8 },
  { left: "19%", top: "80%", size: 2.5, op: 0.65 },
  { left: "6%", top: "76%", size: 3, op: 0.6 },
];

/**
 * Exact Crimson, Brushed-Gold Frame & Floral Sparkle Dress Code Poster (`#details`)
 * ---------------------------------------------------------------------------
 * Rebuilds the uploaded poster design natively with ZERO cropping of its
 * gold bars or corner blooms at any viewport size:
 * - Exact sampled velvety crimson-to-burgundy diagonal gradient (#B71D25 → #710E13 → #470509)
 * - Raised 4-sided metallic brushed-gold rectangular frame (exact proportions)
 * - Real sliced crimson star-flower & gold-fern corners (`dress-corner-tl.png`, `dress-corner-br.png`)
 * - Soft sparkle dust matching the uploaded artwork
 */
export function DetailsSection() {
  return (
    <section
      id="details"
      className="relative bg-cream/65 px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* ---- Exact Crimson, Gold Frame & Floral Sparkle Poster ---- */}
        <Reveal>
          <div
            className="relative overflow-hidden rounded-lg px-8 py-20 sm:px-16 sm:py-24 md:px-20 shadow-[0_34px_86px_-22px_rgba(44,4,8,0.68)]"
            style={{
              background:
                "radial-gradient(circle at 86% 8%, #B71D25 0%, #8C131A 28%, transparent 62%), radial-gradient(circle at 12% 92%, #470509 0%, #3A0407 32%, transparent 66%), radial-gradient(ellipse at 50% 48%, #7E1117 0%, #59090E 65%, #3B0407 100%)",
            }}
          >
            {/* Delicate champagne & ruby glitter bokeh matching top-right & bottom-left corners */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {SPARKLES.map((s, idx) => (
                <span
                  key={idx}
                  className="absolute rounded-full bg-[#FFF2CE] shadow-[0_0_8px_rgba(255,224,158,0.9)]"
                  style={{
                    left: s.left,
                    top: s.top,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    opacity: s.op,
                  }}
                />
              ))}
            </div>

            {/* Raised 4-sided metallic brushed-gold rectangular frame (exact uncropped bars) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[22px] sm:inset-[38px] md:inset-[48px] shadow-[0_8px_28px_rgba(18,1,3,0.58),inset_0_0_24px_rgba(22,1,4,0.34)]"
              style={{
                borderWidth: "4px",
                borderStyle: "solid",
                borderImage:
                  "linear-gradient(135deg, #F8E2A5 0%, #C69A4B 24%, #8E6526 52%, #EED083 78%, #A57832 100%) 1",
              }}
            />

            {/* Exact real top-left crimson star-flower & gold-fern cluster */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-10 w-[160px] sm:w-[240px] md:w-[280px] aspect-[470/540]"
            >
              <Image
                src="/images/dress-corner-tl.png"
                alt=""
                fill
                quality={95}
                sizes="280px"
                className="object-contain object-left-top select-none"
              />
            </div>

            {/* Exact real bottom-right crimson star-flower & gold-fern cluster */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 z-10 w-[170px] sm:w-[255px] md:w-[295px] aspect-[506/538]"
            >
              <Image
                src="/images/dress-corner-br.png"
                alt=""
                fill
                quality={95}
                sizes="295px"
                className="object-contain object-right-bottom select-none"
              />
            </div>

            {/* Poster Content */}
            <div
              className="relative z-20 text-center"
              style={{
                textShadow:
                  "0 2px 12px rgba(24, 2, 5, 0.85), 0 0 3px rgba(24, 2, 5, 0.65)",
              }}
            >
              {/* Poster Title */}
              <h2 className="font-display text-3xl sm:text-5xl md:text-[3.4rem] font-semibold uppercase tracking-[0.14em] text-[#F7DF9E]">
                Dress Code
              </h2>

              <p className="mt-2 font-display text-sm sm:text-lg font-semibold uppercase tracking-[0.28em] text-[#FFF6E5]">
                {wedding.dressCode.title}
              </p>

              {/* Ornate gold hairline divider */}
              <div
                aria-hidden="true"
                className="mx-auto my-3.5 flex items-center justify-center gap-3 text-[#F2D084]"
              >
                <span className="h-px w-12 bg-[#F2D084]/75" />
                <Sparkles className="h-3.5 w-3.5" />
                <span className="h-px w-12 bg-[#F2D084]/75" />
              </div>

              <p className="mx-auto max-w-xl font-serif text-base sm:text-lg leading-relaxed text-[#FFF7EB]/95">
                {wedding.dressCode.description}
              </p>

              {/* ---- FOR HIM | vertical gold line | FOR HER ---- */}
              <div className="relative mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10 items-start">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 bg-[#F2D084]/55 lg:block"
                />

                {/* LEFT: FOR HIM */}
                <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-5 lg:pr-6">
                  <div className="sm:col-span-6 text-center sm:text-left">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold uppercase tracking-[0.16em] text-[#F7DF9E]">
                      For Him
                    </h3>
                    <div className="mx-auto sm:mx-0 mt-2 h-px w-20 bg-[#F2D084]/75" />
                    <ul className="mt-5 space-y-3 text-left font-serif text-[15.5px] leading-snug text-[#FFF7EB]">
                      {MEN_BULLETS.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5DC9B]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="sm:col-span-6 flex justify-center">
                    <div className="relative h-[300px] sm:h-[340px] aspect-[212/637] [filter:drop-shadow(0_0_20px_rgba(255,232,188,0.34))_drop-shadow(0_14px_24px_rgba(0,0,0,0.62))]">
                      <Image
                        src="/images/dress-man.png"
                        alt="Gentleman dressed in a tailored dark suit, crisp white shirt, black tie, and dress shoes"
                        fill
                        quality={95}
                        sizes="180px"
                        className="object-contain object-bottom"
                      />
                    </div>
                  </div>
                </div>

                {/* RIGHT: FOR HER */}
                <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-5 lg:pl-6">
                  <div className="order-2 sm:order-1 sm:col-span-6 flex justify-center">
                    <div className="relative h-[300px] sm:h-[340px] aspect-[260/633] [filter:drop-shadow(0_0_20px_rgba(255,232,188,0.34))_drop-shadow(0_14px_24px_rgba(0,0,0,0.62))]">
                      <Image
                        src="/images/dress-woman.png"
                        alt="Lady dressed in a deep burgundy flowing evening gown with gold clutch and heeled sandals"
                        fill
                        quality={95}
                        sizes="200px"
                        className="object-contain object-bottom"
                      />
                    </div>
                  </div>

                  <div className="order-1 sm:order-2 sm:col-span-6 text-center sm:text-left">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold uppercase tracking-[0.16em] text-[#F7DF9E]">
                      For Her
                    </h3>
                    <div className="mx-auto sm:mx-0 mt-2 h-px w-20 bg-[#F2D084]/75" />
                    <ul className="mt-5 space-y-3 text-left font-serif text-[15.5px] leading-snug text-[#FFF7EB]">
                      {WOMEN_BULLETS.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5DC9B]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* ---- SUGGESTED COLOR PALETTE ---- */}
              <div className="mt-14">
                <div className="flex items-center justify-center gap-4">
                  <span className="h-px flex-1 max-w-[140px] bg-[#F2D084]/65" />
                  <p className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#F7DF9E]">
                    Suggested Color Palette
                  </p>
                  <span className="h-px flex-1 max-w-[140px] bg-[#F2D084]/65" />
                </div>

                <div className="mt-7 flex flex-wrap items-start justify-center gap-6 sm:gap-9">
                  {wedding.dressCode.swatches.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="flex flex-col items-center gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="h-14 w-14 sm:h-16 sm:w-16 rounded-full border-2 border-[#F7DF9E]/80 shadow-[0_10px_22px_-6px_rgba(0,0,0,0.55)]"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="font-serif text-sm font-semibold text-[#FFF7EB]">
                        {swatch.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ---- COLORS TO AVOID ---- */}
              <div className="mt-12">
                <div className="flex items-center justify-center gap-4">
                  <span className="h-px flex-1 max-w-[140px] bg-[#F2D084]/65" />
                  <p className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#F7DF9E]">
                    Colors to Avoid
                  </p>
                  <span className="h-px flex-1 max-w-[140px] bg-[#F2D084]/65" />
                </div>

                <div className="mt-6 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
                  {AVOID_COLORS.map((color) => (
                    <div
                      key={color.name}
                      className="flex flex-col items-center gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-[#F7DF9E]/75 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.5)]"
                        style={{ backgroundColor: color.hex }}
                      >
                        <svg
                          viewBox="0 0 28 28"
                          className={`h-6 w-6 ${
                            color.darkX ? "text-[#2A0E12]" : "text-[#FFF6E5]"
                          }`}
                          fill="none"
                        >
                          <path
                            d="M5 5 L23 23 M23 5 L5 23"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      <span className="font-serif text-xs sm:text-[13px] font-medium text-[#FFF7EB]">
                        {color.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Poster couple & date sign-off */}
              <div className="mt-12">
                <p className="font-script text-4xl sm:text-5xl text-[#F7DF9E]">
                  {wedding.couple.first} &amp; {wedding.couple.second}
                </p>
                <p className="mt-1 font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FFF6E5]">
                  &hearts; {wedding.dateDisplay} &hearts;
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
