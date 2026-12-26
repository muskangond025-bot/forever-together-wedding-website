"use client";

import { motion } from "framer-motion";

interface BloomingPeonyProps {
  /** True while the flower should be blooming open; false resets tightly to bud */
  bloomed: boolean;
}

const OUTER_PETALS = [0, 45, 90, 135, 180, 225, 270, 315];
const MID_PETALS = [22, 82, 142, 202, 262, 322];
const INNER_PETALS = [0, 72, 144, 216, 288];
const SPARKS = [
  { x: -58, y: -38, d: 0.7 },
  { x: 56, y: -42, d: 0.85 },
  { x: -64, y: 18, d: 0.95 },
  { x: 64, y: 20, d: 0.78 },
  { x: -24, y: -62, d: 1.05 },
  { x: 28, y: -58, d: 0.92 },
];

/**
 * Animated Watercolor Peony: Bud -> Full Bloom
 * ---------------------------------------------------------------------------
 * Starts as a tight rosebud cradled inside dark sage sepals. When `bloomed`
 * turns true, the sepals fold outward, 3 concentric rings of watercolor blush
 * and crimson-rose petals unfurl smoothly, and a shimmering golden stamen
 * heart opens with gentle drifting sparkles.
 */
export function BloomingPeony({ bloomed }: BloomingPeonyProps) {
  return (
    <div
      className="relative mx-auto flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44"
      aria-hidden="true"
    >
      {/* Soft warm radial glow expanding behind the blooming flower */}
      <motion.div
        animate={{
          scale: bloomed ? 1.25 : 0.45,
          opacity: bloomed ? 0.7 : 0.15,
        }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,214,224,0.85) 0%, rgba(244,186,198,0.35) 55%, transparent 78%)",
        }}
      />

      <svg viewBox="-100 -100 200 200" className="relative h-full w-full overflow-visible">
        <defs>
          <radialGradient id="pOuter" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#FFF4F6" />
            <stop offset="56%" stopColor="#F5BAC6" />
            <stop offset="100%" stopColor="#DF839A" />
          </radialGradient>
          <radialGradient id="pMid" cx="50%" cy="34%" r="70%">
            <stop offset="0%" stopColor="#FBE0E6" />
            <stop offset="54%" stopColor="#E692A7" />
            <stop offset="100%" stopColor="#BA4F6B" />
          </radialGradient>
          <radialGradient id="pInner" cx="50%" cy="38%" r="68%">
            <stop offset="0%" stopColor="#F5BCC9" />
            <stop offset="55%" stopColor="#CA5875" />
            <stop offset="100%" stopColor="#8A243C" />
          </radialGradient>
          <linearGradient id="sepalLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C9074" />
            <stop offset="100%" stopColor="#4A5C45" />
          </linearGradient>
        </defs>

        {/* ---- Green calyx sepals folding open as bud blooms ---- */}
        {[-1, 1].map((side) => (
          <motion.path
            key={side}
            d="M0 16 C -14 4, -18 -18, 0 -30 C 18 -18, 14 4, 0 16 Z"
            fill="url(#sepalLeaf)"
            style={{ transformOrigin: "0px 10px" }}
            animate={{
              rotate: bloomed ? side * 128 : side * 16,
              scale: bloomed ? 1.02 : 0.86,
              opacity: bloomed ? 0.85 : 1,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {/* ---- OUTER RING: 8 lush blush watercolor petals ---- */}
        {OUTER_PETALS.map((angle, i) => (
          <motion.g
            key={`o-${angle}`}
            style={{ transformOrigin: "0px 0px" }}
            animate={{
              rotate: bloomed ? angle : angle * 0.08,
              scale: bloomed ? 1 : 0.28,
              opacity: bloomed ? 0.96 : 0.45,
            }}
            transition={{
              duration: 1.75,
              delay: bloomed ? 0.35 + (i % 4) * 0.06 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <path
              d="M0 0 C -20 -12, -26 -48, 0 -64 C 26 -48, 20 -12, 0 0 Z"
              fill="url(#pOuter)"
              stroke="#D87D95"
              strokeOpacity="0.28"
              strokeWidth="0.9"
            />
          </motion.g>
        ))}

        {/* ---- MIDDLE RING: 6 deep coral-rose petals ---- */}
        {MID_PETALS.map((angle, i) => (
          <motion.g
            key={`m-${angle}`}
            style={{ transformOrigin: "0px 0px" }}
            animate={{
              rotate: bloomed ? angle : angle * 0.06,
              scale: bloomed ? 1 : 0.32,
              opacity: bloomed ? 0.95 : 0.72,
            }}
            transition={{
              duration: 1.55,
              delay: bloomed ? 0.58 + (i % 3) * 0.06 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <path
              d="M0 0 C -17 -10, -21 -38, 0 -50 C 21 -38, 17 -10, 0 0 Z"
              fill="url(#pMid)"
              stroke="#A33E58"
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />
          </motion.g>
        ))}

        {/* ---- INNER RING: 5 cupped crimson heart petals (forms bud when closed!) ---- */}
        {INNER_PETALS.map((angle, i) => (
          <motion.g
            key={`i-${angle}`}
            style={{ transformOrigin: "0px 2px" }}
            animate={{
              rotate: bloomed ? angle : (i - 2) * 5,
              scale: bloomed ? 1 : 0.72,
              y: bloomed ? 0 : -4,
            }}
            transition={{
              duration: 1.45,
              delay: bloomed ? 0.78 + i * 0.05 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <path
              d="M0 2 C -12 -6, -15 -26, 0 -34 C 15 -26, 12 -6, 0 2 Z"
              fill="url(#pInner)"
              stroke="#7A1D35"
              strokeOpacity="0.32"
              strokeWidth="0.8"
            />
          </motion.g>
        ))}

        {/* ---- Golden stamen center revealed only as the flower blooms ---- */}
        <motion.g
          style={{ transformOrigin: "0px 0px" }}
          animate={{
            scale: bloomed ? 1 : 0,
            opacity: bloomed ? 1 : 0,
          }}
          transition={{
            duration: 0.9,
            delay: bloomed ? 1.15 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <circle cx="0" cy="0" r="10.5" fill="#F2CA6E" fillOpacity="0.92" />
          <circle cx="0" cy="0" r="6" fill="#C2812D" fillOpacity="0.85" />
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={Math.cos(rad) * 13}
                cy={Math.sin(rad) * 13}
                r="1.9"
                fill="#FFF4CE"
                stroke="#C2812D"
                strokeWidth="0.6"
              />
            );
          })}
        </motion.g>

        {/* ---- Soft golden pollen sparkles drifting out on bloom ---- */}
        {SPARKS.map((sp, i) => (
          <motion.circle
            key={i}
            cx={0}
            cy={0}
            r="2.4"
            fill="#FFF2C6"
            animate={{
              x: bloomed ? sp.x : 0,
              y: bloomed ? sp.y : 0,
              opacity: bloomed ? [0, 0.95, 0.45] : 0,
              scale: bloomed ? [0.2, 1.2, 0.8] : 0,
            }}
            transition={{
              duration: 1.6,
              delay: bloomed ? sp.d : 0,
              ease: "easeOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

