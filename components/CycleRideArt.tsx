"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

/**
 * 2-bone inverse kinematics solver for a natural bicycle pedaling leg.
 * Keeps the groom's foot locked exactly onto the rotating pedal while
 * bending the knee forward realistically at every scroll position.
 */
function solveKnee(
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  thighLen: number,
  shinLen: number
): { x: number; y: number } {
  const dx = footX - hipX;
  const dy = footY - hipY;
  const dist = Math.max(0.001, Math.min(thighLen + shinLen - 0.5, Math.hypot(dx, dy)));
  const a = (thighLen * thighLen - shinLen * shinLen + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, thighLen * thighLen - a * a));
  const midX = hipX + (a * dx) / dist;
  const midY = hipY + (a * dy) / dist;
  // Bend knee forward (to the right in side-profile facing right)
  return {
    x: midX + (h * dy) / dist,
    y: midY - (h * dx) / dist,
  };
}

/**
 * ---------------------------------------------------------------------------
 * Handcrafted Luxury Editorial Bride & Groom Bicycle Sprite
 * ---------------------------------------------------------------------------
 * Real scroll-synchronized physics:
 * - Precision 2-bone IK front & rear legs locked onto rotating crank pedals
 * - Spinning 10-spoke wheels & brass chainring
 * - Animated sheer crimson-and-gold bridal dupatta
 * - Glowing vintage brass headlamp + ruby tail light at dusk/night
 */

export function BicycleCoupleSprite({
  wheelRotation,
  bobY,
  scrollYProgress,
  headlightOpacity,
}: {
  wheelRotation: MotionValue<number>;
  bobY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
  headlightOpacity?: MotionValue<number>;
}) {
  // Crank center & geometry
  const CX = 152;
  const CY = 186;
  const CRANK_R = 16;
  const HIP_X = 163;
  const HIP_Y = 121;
  const THIGH = 42;
  const SHIN = 43;

  // Front pedal angle (radians) — 4 full smooth revolutions synced to scroll
  const frontCrankDeg = useTransform(scrollYProgress, [0, 1], [0, 1440]);
  const frontLegPath = useTransform(scrollYProgress, (p) => {
    const rad = p * Math.PI * 8;
    const fx = CX + Math.cos(rad) * CRANK_R;
    const fy = CY + Math.sin(rad) * CRANK_R;
    const knee = solveKnee(HIP_X, HIP_Y, fx, fy, THIGH, SHIN);
    return `M${HIP_X} ${HIP_Y} L${knee.x.toFixed(1)} ${knee.y.toFixed(1)} L${fx.toFixed(1)} ${fy.toFixed(1)}`;
  });
  const frontShoeTransform = useTransform(scrollYProgress, (p) => {
    const rad = p * Math.PI * 8;
    const fx = CX + Math.cos(rad) * CRANK_R;
    const fy = CY + Math.sin(rad) * CRANK_R;
    return `translate(${fx.toFixed(1)}px, ${fy.toFixed(1)}px)`;
  });
  const frontPedalPos = {
    x: useTransform(scrollYProgress, (p) => CX + Math.cos(p * Math.PI * 8) * CRANK_R),
    y: useTransform(scrollYProgress, (p) => CY + Math.sin(p * Math.PI * 8) * CRANK_R),
  };

  // Back pedal angle (180° opposite phase!)
  const backLegPath = useTransform(scrollYProgress, (p) => {
    const rad = p * Math.PI * 8 + Math.PI;
    const bx = CX + Math.cos(rad) * CRANK_R;
    const by = CY + Math.sin(rad) * CRANK_R;
    const knee = solveKnee(HIP_X - 2, HIP_Y, bx, by, THIGH, SHIN);
    return `M${HIP_X - 2} ${HIP_Y} L${knee.x.toFixed(1)} ${knee.y.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)}`;
  });
  const backShoeTransform = useTransform(scrollYProgress, (p) => {
    const rad = p * Math.PI * 8 + Math.PI;
    const bx = CX + Math.cos(rad) * CRANK_R;
    const by = CY + Math.sin(rad) * CRANK_R;
    return `translate(${bx.toFixed(1)}px, ${by.toFixed(1)}px)`;
  });
  const backPedalPos = {
    x: useTransform(scrollYProgress, (p) => CX + Math.cos(p * Math.PI * 8 + Math.PI) * CRANK_R),
    y: useTransform(scrollYProgress, (p) => CY + Math.sin(p * Math.PI * 8 + Math.PI) * CRANK_R),
  };

  return (
    <motion.div
      style={{ y: bobY }}
      className="relative w-[224px] sm:w-[280px] md:w-[328px] select-none will-change-transform"
    >
      {/* Realistic soft asphalt ground shadow under both tires */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-[14%] right-[12%] h-4 rounded-full bg-[#141614]/52 blur-[5px]"
      />

      {/* Warm golden vintage headlamp beam lighting the road at dusk & night */}
      {headlightOpacity && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: headlightOpacity }}
          className="pointer-events-none absolute bottom-[28%] left-[72%] h-24 w-56 origin-left"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,226,158,0.68) 0%, rgba(255,214,128,0.22) 55%, transparent 100%)",
              clipPath: "polygon(0% 34%, 100% 0%, 100% 100%, 0% 62%)",
              filter: "blur(6px)",
            }}
          />
        </motion.div>
      )}

      <svg
        viewBox="0 0 340 245"
        fill="none"
        className="relative h-auto w-full overflow-visible"
      >
        <defs>
          <filter id="premiumDrop" x="-15%" y="-15%" width="135%" height="135%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="4.5"
              floodColor="#1a1612"
              floodOpacity="0.28"
            />
          </filter>
          <linearGradient id="crimsonSilk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B51E2A" />
            <stop offset="44%" stopColor="#860D17" />
            <stop offset="100%" stopColor="#48060C" />
          </linearGradient>
          <linearGradient id="crimsonSheer" x1="0%" y1="0%" x2="100%" y2="40%">
            <stop offset="0%" stopColor="#CE313E" stopOpacity="0.74" />
            <stop offset="58%" stopColor="#9B1520" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#6D0D15" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="ivorySilk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCF6EA" />
            <stop offset="52%" stopColor="#EAD8BA" />
            <stop offset="100%" stopColor="#C8AC84" />
          </linearGradient>
          <linearGradient id="ivoryShade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DAC4A2" />
            <stop offset="100%" stopColor="#AA8F69" />
          </linearGradient>
          <linearGradient id="goldZari" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A6F2B" />
            <stop offset="45%" stopColor="#F0CE82" />
            <stop offset="100%" stopColor="#B0843B" />
          </linearGradient>
          <linearGradient id="skinWarm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2CBA7" />
            <stop offset="65%" stopColor="#DDA47C" />
            <stop offset="100%" stopColor="#C1845D" />
          </linearGradient>
          <linearGradient id="bikeCream" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF9EF" />
            <stop offset="50%" stopColor="#EBDCC4" />
            <stop offset="100%" stopColor="#C3AD8D" />
          </linearGradient>
          <linearGradient id="leather" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#935737" />
            <stop offset="100%" stopColor="#482515" />
          </linearGradient>
        </defs>

        <g filter="url(#premiumDrop)">
          {/* ---- Flowing sheer crimson-and-gold bridal dupatta ---- */}
          <motion.path
            d="M128 74 C98 84, 62 76, 26 98 C12 106, 8 118, 18 124 C46 116, 78 106, 114 108 C120 94, 126 84, 128 74 Z"
            fill="url(#crimsonSheer)"
            animate={{
              d: [
                "M128 74 C98 84, 62 76, 26 98 C12 106, 8 118, 18 124 C46 116, 78 106, 114 108 C120 94, 126 84, 128 74 Z",
                "M128 74 C96 72, 60 88, 22 86 C8 85, 6 100, 16 110 C44 104, 78 96, 114 106 C120 94, 126 84, 128 74 Z",
                "M128 74 C98 84, 62 76, 26 98 C12 106, 8 118, 18 124 C46 116, 78 106, 114 108 C120 94, 126 84, 128 74 Z",
              ],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M124 80 C94 88, 60 82, 22 104"
            stroke="url(#goldZari)"
            strokeWidth="1.9"
            strokeDasharray="3.5 2.5"
            fill="none"
            animate={{ opacity: [0.68, 1, 0.68] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M114 106 C80 104, 48 114, 18 122"
            stroke="url(#goldZari)"
            strokeWidth="1.6"
            strokeDasharray="3 2"
            fill="none"
            opacity="0.85"
          />

          {/* ---- BACK PEDALING LEG (behind frame, shaded for realistic 3D depth) ---- */}
          <motion.path
            d={backLegPath}
            stroke="url(#ivoryShade)"
            strokeWidth="11.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <motion.g style={{ transform: backShoeTransform }}>
            <rect x="-7" y="-2" width="14" height="3.5" rx="1.5" fill="#3B322C" />
            <path d="M-8 -1 Q2 -6 11 -1 Q5 4 -8 2 Z" fill="#5D321C" />
          </motion.g>

          {/* ---- Rear wheel (scroll-driven precision spoke rotation) ---- */}
          <motion.g style={{ rotate: wheelRotation, transformOrigin: "88px 188px" }}>
            <circle cx="88" cy="188" r="39" stroke="#221E1C" strokeWidth="6.2" />
            <circle cx="88" cy="188" r="34.5" stroke="#EFE6D8" strokeWidth="2.8" />
            <circle cx="88" cy="188" r="31.5" stroke="#B7A790" strokeWidth="1.1" />
            {Array.from({ length: 12 }).map((_, idx) => {
              const rad = (idx * 15 * Math.PI) / 180;
              return (
                <line
                  key={idx}
                  x1={88 - Math.cos(rad) * 31}
                  y1={188 - Math.sin(rad) * 31}
                  x2={88 + Math.cos(rad) * 31}
                  y2={188 + Math.sin(rad) * 31}
                  stroke="#9C9589"
                  strokeWidth="0.9"
                />
              );
            })}
            <circle cx="88" cy="188" r="6" fill="url(#goldZari)" stroke="#5A3F1A" strokeWidth="1" />
          </motion.g>
          {/* Rear fender & ruby night reflector/taillight */}
          <path
            d="M46 184 A43 43 0 0 1 124 162"
            stroke="url(#bikeCream)"
            strokeWidth="5.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="48" cy="172" r="2.8" fill="#D42A32" />
          {headlightOpacity && (
            <motion.circle
              cx="48"
              cy="172"
              r="7.5"
              fill="#FF4A54"
              style={{ opacity: headlightOpacity }}
              className="blur-[3px]"
            />
          )}

          {/* ---- Front wheel (scroll-driven precision spoke rotation) ---- */}
          <motion.g style={{ rotate: wheelRotation, transformOrigin: "242px 188px" }}>
            <circle cx="242" cy="188" r="39" stroke="#221E1C" strokeWidth="6.2" />
            <circle cx="242" cy="188" r="34.5" stroke="#EFE6D8" strokeWidth="2.8" />
            <circle cx="242" cy="188" r="31.5" stroke="#B7A790" strokeWidth="1.1" />
            {Array.from({ length: 12 }).map((_, idx) => {
              const rad = (idx * 15 * Math.PI) / 180;
              return (
                <line
                  key={idx}
                  x1={242 - Math.cos(rad) * 31}
                  y1={188 - Math.sin(rad) * 31}
                  x2={242 + Math.cos(rad) * 31}
                  y2={188 + Math.sin(rad) * 31}
                  stroke="#9C9589"
                  strokeWidth="0.9"
                />
              );
            })}
            <circle cx="242" cy="188" r="6" fill="url(#goldZari)" stroke="#5A3F1A" strokeWidth="1" />
          </motion.g>
          <path
            d="M204 164 A43 43 0 0 1 283 182"
            stroke="url(#bikeCream)"
            strokeWidth="5.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* ---- Vintage cream steel bicycle frame ---- */}
          <g
            stroke="url(#bikeCream)"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <path d="M88 188 L152 186 L216 120 L122 124 Z" />
            <path d="M152 186 L168 114" />
            <path d="M242 188 L212 104 L204 92" />
            <path d="M88 188 L122 124" />
          </g>
          {/* Antique gold pinstripes */}
          <g stroke="#B88E45" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.72">
            <path d="M152 186 L216 120" />
            <path d="M122 124 L216 120" />
          </g>
          {/* Chain guard & spinning brass chainring */}
          <path d="M88 188 Q120 176 154 186" stroke="#CBB18B" strokeWidth="4" fill="none" />
          <motion.g style={{ rotate: frontCrankDeg, transformOrigin: "152px 186px" }}>
            <circle cx="152" cy="186" r="10.5" fill="#EFE4D2" stroke="#B88E45" strokeWidth="1.8" />
            <line x1="152" y1="176" x2="152" y2="196" stroke="#B88E45" strokeWidth="1.2" />
            <line x1="142" y1="186" x2="162" y2="186" stroke="#B88E45" strokeWidth="1.2" />
          </motion.g>
          <circle cx="152" cy="186" r="3.5" fill="#5A3F1A" />

          {/* Swept handlebars, brown leather grip & brass bell */}
          <path
            d="M204 92 Q196 80 178 86"
            stroke="#59524C"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
          <rect
            x="172"
            y="83"
            width="14"
            height="6"
            rx="3"
            fill="url(#leather)"
            transform="rotate(-12 178 86)"
          />
          <circle cx="198" cy="79" r="3.8" fill="url(#goldZari)" />

          {/* Vintage brass headlamp */}
          <path d="M214 106 L228 106" stroke="#59524C" strokeWidth="2.6" />
          <ellipse cx="231" cy="107" rx="5.5" ry="6.5" fill="url(#goldZari)" stroke="#5A3F1A" strokeWidth="1" />
          <ellipse cx="234" cy="107" rx="2.4" ry="4.8" fill="#FFF3C8" />

          {/* Woven wicker floral basket */}
          <path d="M222 92 L258 92 L253 118 L226 118 Z" fill="#C9A26B" stroke="#8F6A3B" strokeWidth="1.4" />
          <path
            d="M225 100 H255 M226 109 H254 M234 92 L235 118 M246 92 L245 118"
            stroke="#9A7442"
            strokeWidth="1"
            opacity="0.7"
          />
          <path d="M226 92 C218 82 224 74 234 84 Z M250 92 C258 80 264 84 256 94 Z" fill="#3B5332" />
          <circle cx="232" cy="88" r="6.5" fill="#9E1822" />
          <circle cx="243" cy="85" r="7" fill="#FAF0E2" />
          <circle cx="252" cy="89" r="6" fill="#C22B37" />
          <circle cx="238" cy="91" r="4.5" fill="#DFB0B6" />

          {/* Rear leather luggage seat & groom saddle */}
          <rect x="92" y="132" width="46" height="8" rx="4" fill="url(#leather)" />
          <path d="M156 115 Q168 110 182 115" stroke="url(#leather)" strokeWidth="7" strokeLinecap="round" />

          {/* ---- BRIDE (seated gracefully, rich crimson & antique gold lehenga) ---- */}
          <path
            d="M110 100 C96 122, 68 148, 72 175 C94 182, 134 178, 146 154 C142 132, 138 112, 132 98 Z"
            fill="url(#crimsonSilk)"
          />
          <path
            d="M114 114 C104 134, 92 156, 90 176 M124 112 C118 134, 114 156, 114 176 M132 116 C132 136, 132 154, 132 169"
            stroke="#DF8C94"
            strokeOpacity="0.24"
            strokeWidth="2"
            fill="none"
          />
          {/* Intricate gold zari hem + embroidered motifs */}
          <path
            d="M73 166 C96 174, 130 170, 144 151"
            stroke="url(#goldZari)"
            strokeWidth="4.6"
            fill="none"
          />
          <path
            d="M74 160 C97 167, 128 164, 142 146"
            stroke="url(#goldZari)"
            strokeWidth="1.4"
            strokeDasharray="3 2.5"
            fill="none"
          />
          <circle cx="96" cy="148" r="1.6" fill="#E8C77B" opacity="0.72" />
          <circle cx="110" cy="142" r="1.6" fill="#E8C77B" opacity="0.72" />
          <circle cx="122" cy="150" r="1.6" fill="#E8C77B" opacity="0.72" />
          <circle cx="104" cy="158" r="1.6" fill="#E8C77B" opacity="0.72" />
          {/* Bridal mojari slipper */}
          <path d="M132 172 Q144 176 146 170" stroke="#D4A94E" strokeWidth="4.5" strokeLinecap="round" />
          {/* Fitted crimson blouse & sculpted arm resting on groom */}
          <path d="M112 72 Q126 66 138 72 L134 104 L110 102 Z" fill="url(#crimsonSilk)" />
          <path d="M126 78 C142 82, 158 78, 170 76" stroke="url(#skinWarm)" strokeWidth="7.5" strokeLinecap="round" />
          {/* Layered gold bangles */}
          <line x1="160" y1="74" x2="160" y2="81" stroke="url(#goldZari)" strokeWidth="2.6" />
          <line x1="163" y1="74" x2="163" y2="80" stroke="#F0CE82" strokeWidth="1.5" />
          <rect x="120" y="61" width="9" height="14" rx="4" fill="url(#skinWarm)" />
          <path d="M118 72 Q126 80 135 72" stroke="url(#goldZari)" strokeWidth="2.5" fill="none" />
          <path
            d="M114 48 C116 36, 134 36, 138 48 C140 53, 142 54, 140 56 C138 58, 139 62, 134 65 C127 68, 117 65, 114 58 Z"
            fill="url(#skinWarm)"
          />
          <path d="M132 49 Q136 47.5 138 49" stroke="#2B1C16" strokeWidth="1.1" fill="none" />
          <ellipse cx="135" cy="52" rx="1.6" ry="1.2" fill="#231612" />
          <circle cx="131" cy="58" r="2.8" fill="#C9646F" opacity="0.35" />
          <path d="M135 61 Q138 62 139 60.5" stroke="#9F2430" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path
            d="M114 48 C112 34, 132 30, 140 43 C130 40, 122 44, 119 56 C115 54, 114 51, 114 48 Z"
            fill="#1E1412"
          />
          <circle cx="109" cy="51" r="9" fill="#1E1412" />
          <path
            d="M110 42 C116 44, 118 52, 114 58"
            stroke="#FFF9EE"
            strokeWidth="3.5"
            strokeDasharray="2.5 3"
            strokeLinecap="round"
          />
          <circle cx="123" cy="58" r="2.3" fill="url(#goldZari)" />
          <path d="M123 60 L121 65 H125 Z" fill="url(#goldZari)" />
          <circle cx="138" cy="45" r="1.9" fill="url(#goldZari)" />

          {/* ---- GROOM (front, tailored ivory-cream silk sherwani) ---- */}
          {/* Rotating back crank arm */}
          <motion.line
            x1={CX}
            y1={CY}
            x2={backPedalPos.x}
            y2={backPedalPos.y}
            stroke="#7C7064"
            strokeWidth="3.4"
            strokeLinecap="round"
          />

          {/* Tailored sherwani jacket body */}
          <path
            d="M154 68 C168 62, 184 64, 192 74 L182 138 C168 140, 156 138, 150 132 Z"
            fill="url(#ivorySilk)"
          />
          {/* Subtle gold-embroidered shoulder stole */}
          <path
            d="M158 70 Q170 84 156 124"
            stroke="url(#goldZari)"
            strokeWidth="3.2"
            strokeOpacity="0.65"
            fill="none"
          />
          {/* Crisp Nehru collar, gold placket & buttons */}
          <path d="M168 66 L176 134" stroke="url(#goldZari)" strokeWidth="2.2" />
          {[78, 88, 98, 108].map((by) => (
            <circle key={by} cx="171.5" cy={by} r="1.5" fill="#9D7330" />
          ))}
          <path d="M179 84 L184 80 L187 86 Z" fill="#9E1822" />

          {/* ---- FRONT PEDALING LEG (live 2-bone IK synced 1:1 with crank pedal!) ---- */}
          <motion.path
            d={frontLegPath}
            stroke="url(#ivorySilk)"
            strokeWidth="12.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Rotating front crank arm */}
          <motion.line
            x1={CX}
            y1={CY}
            x2={frontPedalPos.x}
            y2={frontPedalPos.y}
            stroke="#595047"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          {/* Pedal & tan leather loafer locked to front crank */}
          <motion.g style={{ transform: frontShoeTransform }}>
            <rect x="-7" y="1" width="14" height="3.8" rx="1.6" fill="#2C2622" />
            <path d="M-9 -1 Q2 -6 12 -1 Q6 4 -9 2 Z" fill="url(#leather)" />
            <path d="M-6 0 H5" stroke="#D9B07C" strokeWidth="1" opacity="0.55" />
          </motion.g>

          {/* Tailored sleeve reaching handlebar */}
          <path
            d="M174 78 L194 94 L180 88"
            stroke="url(#ivorySilk)"
            strokeWidth="10.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="178" cy="87" r="4.8" fill="url(#skinWarm)" />

          {/* Groom neck & sculpted profile */}
          <rect x="167" y="56" width="10" height="14" rx="4" fill="url(#skinWarm)" />
          <path
            d="M160 44 C162 31, 182 31, 186 44 C188 49, 191 51, 188 53 C186 55, 187 60, 180 62 C172 64, 162 61, 160 53 Z"
            fill="url(#skinWarm)"
          />
          <path d="M179 44 Q183 42.5 186 44" stroke="#2D1E18" strokeWidth="1.4" fill="none" />
          <ellipse cx="182.5" cy="47.5" rx="1.6" ry="1.3" fill="#231612" />
          <path
            d="M175 56 C178 60, 184 61, 187 56"
            stroke="#3B2A22"
            strokeOpacity="0.28"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M181 56.5 Q185 57.5 186.5 55.5" stroke="#5A3324" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path
            d="M159 46 C157 26, 180 22, 190 36 C192 40, 188 42, 185 40 C178 36, 168 38, 164 52 C161 51, 159 49, 159 46 Z"
            fill="#241815"
          />
          <path
            d="M164 33 C172 28, 182 29, 186 35"
            stroke="#4A362E"
            strokeWidth="1.3"
            fill="none"
            opacity="0.65"
          />
        </g>
      </svg>
    </motion.div>
  );
}

/** Cute trailing white stitched-felt cat */
export function FeltCat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 54" fill="none" className={className} aria-hidden="true">
      <path d="M12 36 Q4 26 10 18" stroke="#f5eee1" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="28" cy="36" rx="16" ry="11" fill="#f7f1e6" stroke="#d8cbb4" strokeWidth="1" />
      <circle cx="44" cy="24" r="10.5" fill="#f7f1e6" stroke="#d8cbb4" strokeWidth="1" />
      <path d="M36 17 L39 8 L45 14 Z" fill="#f7f1e6" stroke="#d8cbb4" strokeWidth="1" />
      <path d="M46 14 L51 8 L53 17 Z" fill="#f7f1e6" stroke="#d8cbb4" strokeWidth="1" />
      <circle cx="48" cy="23" r="1.5" fill="#46574c" />
      <circle cx="41" cy="23" r="1.5" fill="#46574c" />
      <circle cx="45" cy="27" r="1.3" fill="#c8503f" />
      <rect x="20" y="42" width="6" height="8" rx="3" fill="#f7f1e6" />
      <rect x="31" y="42" width="6" height="8" rx="3" fill="#f7f1e6" />
    </svg>
  );
}

/** Puffy layered wool cloud */
export function FeltCloud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 74" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 60 H152 C164 60 172 52 172 42 C172 32 163 24 152 24 C148 12 134 4 118 6 C108 -2 88 0 78 12 C62 8 46 18 44 32 C30 32 18 40 18 50 C18 56 22 60 28 60 Z"
        fill="#f7f3ea"
        stroke="#ddd4c2"
        strokeWidth="1.5"
      />
      <path
        d="M34 52 H146"
        stroke="#d8ccb7"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

/** Round stitched-felt olive tree */
export function FeltTree({ className = "", tint = "#889668" }: { className?: string; tint?: string }) {
  return (
    <svg viewBox="0 0 80 120" fill="none" className={className} aria-hidden="true">
      <rect x="36" y="64" width="8" height="54" rx="4" fill="#4f3e34" />
      <circle cx="40" cy="48" r="28" fill={tint} />
      <circle cx="33" cy="40" r="14" fill="#fffdf6" opacity="0.16" />
      <circle
        cx="40"
        cy="48"
        r="23"
        stroke="#fff9ee"
        strokeOpacity="0.28"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
    </svg>
  );
}

/** Vintage dark-iron street lamp that glows warmly at dusk & night */
export function VintageLamp({
  className = "",
  glowOpacity,
}: {
  className?: string;
  glowOpacity: MotionValue<number>;
}) {
  return (
    <div className={`relative flex flex-col items-center ${className}`} aria-hidden="true">
      {/* Warm dusk/night light halo */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute -top-6 h-28 w-28 rounded-full blur-xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,218,142,0.88) 0%, rgba(235,168,82,0.28) 55%, transparent 78%)",
          }}
        />
      </motion.div>
      <svg viewBox="0 0 36 160" fill="none" className="relative h-40 w-9 sm:h-48 sm:w-10">
        <path d="M10 18 L18 6 L26 18 Z" fill="#3a332f" />
        <rect x="11" y="18" width="14" height="20" rx="2" fill="#f7e3ab" stroke="#3a332f" strokeWidth="2.2" />
        <rect x="15" y="38" width="6" height="114" fill="#3a332f" />
        <rect x="9" y="148" width="18" height="8" rx="3" fill="#3a332f" />
      </svg>
    </div>
  );
}

/** Ivory stitched felt daisy for foreground parallax */
export function FeltDaisy({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 78" fill="none" className={className} aria-hidden="true">
      <path d="M27 32 Q24 54 27 78" stroke="#3d4f43" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="18" cy="58" rx="8" ry="4" fill="#6b806e" transform="rotate(-24 18 58)" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="27"
          cy="14"
          rx="4.8"
          ry="9.5"
          fill="#f8f2e6"
          stroke="#dfd3be"
          strokeWidth="0.7"
          transform={`rotate(${deg} 27 25)`}
        />
      ))}
      <circle cx="27" cy="25" r="7" fill="#e88b3a" />
      <circle cx="27" cy="25" r="4.5" stroke="#fff3da" strokeWidth="1" strokeDasharray="1.5 2.2" opacity="0.7" />
    </svg>
  );
}
