/**
 * ---------------------------------------------------------------------------
 * Royal Mughal Palace Architectural & Floral SVG Components
 * ---------------------------------------------------------------------------
 * Matches the reference wedding invitation video palette:
 * - Deep crimson velvet drapes (#7A0D18 / #4A070D)
 * - Soft ivory/champagne sheer tie-backs (#F5EBE0 / #E9D5C9)
 * - Antique gold scalloped Mughal (ogee) arch & classical columns (#C9A052)
 * - Warm glowing Moroccan gold lanterns (#FFD27D / #F5A642)
 * - Crimson & ivory rose garlands with dark olive foliage (#2D3B22)
 */

interface LanternProps {
  className?: string;
  chainHeight?: number;
  variant?: "slow" | "alt";
  /** Unique ID prefix so multiple lanterns never share SVG gradient IDs */
  id?: string;
}

/** Hanging gold Moroccan lantern with warm flickering amber bloom */
export function HangingLantern({
  className = "",
  chainHeight = 64,
  variant = "slow",
  id = "lantern",
}: LanternProps) {
  const glassId = `lanternGlass-${id}`;
  return (
    <div
      className={`pointer-events-none select-none flex flex-col items-center ${
        variant === "slow" ? "animate-lantern-slow" : "animate-lantern-alt"
      } ${className}`}
      aria-hidden="true"
    >
      {/* Delicate gold chain */}
      <div
        className="w-px bg-gradient-to-b from-gold-deep via-gold to-gold-light"
        style={{ height: `${chainHeight}px` }}
      />
      {/* Lantern body + radial amber glow */}
      <div className="relative flex items-center justify-center">
        <div
          className="animate-candle-glow absolute h-20 w-20 rounded-full blur-xl sm:h-24 sm:w-24"
          style={{
            background:
              "radial-gradient(circle, rgba(255,210,125,0.68) 0%, rgba(245,166,66,0.28) 48%, rgba(245,166,66,0) 76%)",
          }}
        />
        <svg
          viewBox="0 0 44 74"
          fill="none"
          className="relative h-14 w-9 drop-shadow-[0_4px_10px_rgba(90,56,12,0.32)] sm:h-[4.6rem] sm:w-11"
        >
          {/* Top ring */}
          <circle cx="22" cy="5" r="3" stroke="#C9A052" strokeWidth="1.4" />
          {/* Dome cap */}
          <path
            d="M12 24 C12 14, 18 11, 22 8 C26 11, 32 14, 32 24 Z"
            fill="#C9A052"
            stroke="#9A7434"
            strokeWidth="0.9"
          />
          <rect x="9" y="23" width="26" height="3.5" rx="1.2" fill="#DFB96E" stroke="#9A7434" strokeWidth="0.8" />
          {/* Warm glowing glass chamber */}
          <path
            d="M11 26.5 L33 26.5 L30.5 54 L13.5 54 Z"
            fill={`url(#${glassId})`}
            stroke="#9A7434"
            strokeWidth="1.2"
          />
          {/* Moroccan filigree lattice */}
          <path
            d="M22 26.5 V54 M16.5 26.5 L17.5 54 M27.5 26.5 L26.5 54 M12.5 39 H31.5"
            stroke="#9A7434"
            strokeOpacity="0.65"
            strokeWidth="0.9"
          />
          <path
            d="M14.5 34 Q22 27.5 29.5 34"
            stroke="#9A7434"
            strokeWidth="1"
            fill="none"
          />
          {/* Candle flame core */}
          <ellipse cx="22" cy="43" rx="3.2" ry="6.2" fill="#FFF8DC" opacity="0.95" />
          <ellipse cx="22" cy="45" rx="1.8" ry="3.2" fill="#FFD27D" />
          {/* Bottom pedestal & finial */}
          <rect x="11" y="54" width="22" height="3.5" rx="1.2" fill="#C9A052" stroke="#9A7434" strokeWidth="0.8" />
          <path d="M15 57.5 L22 65 L29 57.5 Z" fill="#B58B3F" stroke="#9A7434" strokeWidth="0.8" />
          <circle cx="22" cy="68" r="2.2" fill="#DFB96E" />
          <defs>
            <linearGradient id={glassId} x1="22" y1="26" x2="22" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE6A8" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#FFD27D" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E69B3A" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

/** Lush crimson & ivory rose cluster crowning the Mughal arch */
export function RoyalFloralSwag({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 155"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id="cRose" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#B8242F" />
          <stop offset="55%" stopColor="#8A111A" />
          <stop offset="100%" stopColor="#4A070D" />
        </radialGradient>
        <radialGradient id="iRose" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#FFFBF4" />
          <stop offset="60%" stopColor="#F2E2D4" />
          <stop offset="100%" stopColor="#D7BEA8" />
        </radialGradient>
        <linearGradient id="darkLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#445636" />
          <stop offset="100%" stopColor="#1D2816" />
        </linearGradient>
      </defs>

      {/* Hanging trailing burgundy amaranthus / vines */}
      <path d="M122 68 Q106 112 96 144" stroke="#6B0F17" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      <path d="M138 72 Q128 106 122 132" stroke="#4A070D" strokeWidth="2" strokeLinecap="round" opacity="0.72" />
      <path d="M598 68 Q614 112 624 144" stroke="#6B0F17" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      <path d="M582 72 Q592 106 598 132" stroke="#4A070D" strokeWidth="2" strokeLinecap="round" opacity="0.72" />

      {/* Dark olive-green foliage base */}
      {[
        "M90 66 C48 44 26 70 40 94 C72 88 86 78 90 66Z",
        "M148 54 C112 18 76 34 86 64 C118 68 138 62 148 54Z",
        "M218 44 C188 8 150 18 156 48 C184 58 206 54 218 44Z",
        "M290 36 C268 4 226 10 228 40 C258 50 278 46 290 36Z",
        "M360 32 C340 2 308 8 308 38 C332 48 350 42 360 32Z",
        "M360 32 C380 2 412 8 412 38 C388 48 370 42 360 32Z",
        "M430 36 C452 4 494 10 492 40 C462 50 442 46 430 36Z",
        "M502 44 C532 8 570 18 564 48 C536 58 514 54 502 44Z",
        "M572 54 C608 18 644 34 634 64 C602 68 582 62 572 54Z",
        "M630 66 C672 44 694 70 680 94 C648 88 634 78 630 66Z",
        "M188 68 C166 96 188 118 214 98 C210 80 200 72 188 68Z",
        "M532 68 C554 96 532 118 506 98 C510 80 520 72 532 68Z",
        "M332 54 C318 82 342 96 360 76 C352 62 342 56 332 54Z",
        "M388 54 C402 82 378 96 360 76 C368 62 378 56 388 54Z",
      ].map((d, i) => (
        <path key={i} d={d} fill="url(#darkLeaf)" opacity={0.94 - (i % 3) * 0.08} />
      ))}

      {/* Crimson & ivory garden roses arranged symmetrically */}
      {[
        { x: 112, y: 74, r: 19, t: "c" },
        { x: 152, y: 62, r: 22, t: "i" },
        { x: 194, y: 52, r: 24, t: "c" },
        { x: 240, y: 46, r: 20, t: "i" },
        { x: 282, y: 40, r: 25, t: "c" },
        { x: 326, y: 36, r: 22, t: "i" },
        { x: 360, y: 44, r: 28, t: "c" },
        { x: 394, y: 36, r: 22, t: "i" },
        { x: 438, y: 40, r: 25, t: "c" },
        { x: 480, y: 46, r: 20, t: "i" },
        { x: 526, y: 52, r: 24, t: "c" },
        { x: 568, y: 62, r: 22, t: "i" },
        { x: 608, y: 74, r: 19, t: "c" },
        // Lower accent blooms
        { x: 136, y: 84, r: 14, t: "c" },
        { x: 218, y: 72, r: 14, t: "c" },
        { x: 312, y: 62, r: 15, t: "c" },
        { x: 408, y: 62, r: 15, t: "c" },
        { x: 502, y: 72, r: 14, t: "c" },
        { x: 584, y: 84, r: 14, t: "c" },
      ].map((rose, i) => (
        <g key={i}>
          <circle
            cx={rose.x}
            cy={rose.y}
            r={rose.r}
            fill={rose.t === "c" ? "url(#cRose)" : "url(#iRose)"}
          />
          <circle
            cx={rose.x - rose.r * 0.12}
            cy={rose.y - rose.r * 0.12}
            r={rose.r * 0.54}
            fill={rose.t === "c" ? "#5E0A11" : "#E6CEBA"}
            opacity="0.65"
          />
          <path
            d={`M${rose.x - rose.r * 0.34} ${rose.y} C${rose.x - rose.r * 0.14} ${rose.y - rose.r * 0.34}, ${rose.x + rose.r * 0.24} ${rose.y - rose.r * 0.28}, ${rose.x + rose.r * 0.22} ${rose.y + rose.r * 0.12}`}
            stroke={rose.t === "c" ? "#E2959A" : "#C9A052"}
            strokeOpacity="0.48"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}

      {/* Baby's breath delicate gold-ivory dots */}
      {[
        [100, 56], [174, 34], [258, 28], [340, 18], [380, 18], [462, 28], [546, 34], [620, 56],
        [94, 96], [626, 96], [234, 68], [486, 68],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2.8" fill="#FFF8EB" opacity="0.92" />
      ))}
    </svg>
  );
}

/** Smaller side column vertical rose spray */
export function ColumnFloralSpray({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 110 210"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        side === "right" ? "-scale-x-100" : ""
      } ${className}`}
    >
      <defs>
        <radialGradient id={`scRose-${side}`} cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#B8242F" />
          <stop offset="60%" stopColor="#8A111A" />
          <stop offset="100%" stopColor="#4A070D" />
        </radialGradient>
        <radialGradient id={`siRose-${side}`} cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#FFFBF4" />
          <stop offset="65%" stopColor="#F2E2D4" />
          <stop offset="100%" stopColor="#D7BEA8" />
        </radialGradient>
      </defs>
      {/* Trailing vines */}
      <path d="M40 20 Q28 70 46 112 Q64 152 38 194" stroke="#2D3B22" strokeWidth="2.2" fill="none" opacity="0.82" />
      <path d="M46 112 Q78 134 72 178" stroke="#6B0F17" strokeWidth="1.6" fill="none" opacity="0.65" />
      {/* Dark leaves */}
      {[
        "M38 42 C8 32 6 58 32 64 Z",
        "M42 74 C76 58 84 82 54 92 Z",
        "M38 106 C6 98 10 128 36 132 Z",
        "M46 134 C80 124 84 152 52 156 Z",
        "M42 158 C18 164 20 186 44 182 Z",
      ].map((d, i) => (
        <path key={i} d={d} fill="#2D3B22" opacity={0.9 - (i % 2) * 0.12} />
      ))}
      {/* Roses */}
      {[
        { x: 42, y: 66, r: 19, t: "c" },
        { x: 56, y: 94, r: 16, t: "i" },
        { x: 38, y: 118, r: 22, t: "c" },
        { x: 58, y: 142, r: 14, t: "c" },
        { x: 38, y: 152, r: 13, t: "i" },
      ].map((r, i) => (
        <g key={i}>
          <circle cx={r.x} cy={r.y} r={r.r} fill={`url(#${r.t === "c" ? "scRose" : "siRose"}-${side})`} />
          <circle cx={r.x - 2} cy={r.y - 2} r={r.r * 0.45} fill={r.t === "c" ? "#5E0A11" : "#E6CEBA"} opacity="0.6" />
        </g>
      ))}
      <circle cx="24" cy="86" r="2.6" fill="#FFF8EB" />
      <circle cx="68" cy="116" r="2.4" fill="#FFF8EB" />
      <circle cx="52" cy="172" r="2.2" fill="#FFF8EB" />
    </svg>
  );
}

/**
 * Ornate single palace door leaf (left or right) rendered with ivory recessed
 * panels, fine raised gold damask scrollwork, scalloped arch top, and long
 * vertical antique gold handle.
 */
export function PalaceDoorPanel({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div
      className={`relative h-full w-full overflow-hidden border-gold/70 bg-gradient-to-b from-[#F8ECD9] via-[#F2E2C7] to-[#E6D0B0] shadow-[inset_0_0_42px_rgba(154,116,52,0.28)] ${
        isLeft ? "border-r-2" : "border-l-2"
      }`}
    >
      {/* Fine gold border framing the door leaf */}
      <svg
        viewBox="0 0 260 640"
        preserveAspectRatio="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`goldTrim-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6C57E" />
            <stop offset="50%" stopColor="#B98E43" />
            <stop offset="100%" stopColor="#DFB96E" />
          </linearGradient>
        </defs>
        {/* Outer gold frame */}
        <rect x="14" y="18" width="232" height="604" fill="none" stroke={`url(#goldTrim-${side})`} strokeWidth="2.5" opacity="0.72" />
        <rect x="22" y="26" width="216" height="588" fill="none" stroke={`url(#goldTrim-${side})`} strokeWidth="1" opacity="0.5" />

        {/* Upper arched panel molding */}
        <path
          d="M36 330 V168 Q36 72 130 56 Q224 72 224 168 V330 Z"
          fill="#EFE0C6"
          stroke={`url(#goldTrim-${side})`}
          strokeWidth="2.6"
        />
        <path
          d="M48 318 V172 Q48 92 130 78 Q212 92 212 172 V318 Z"
          fill="#F6E9D2"
          stroke="#C9A052"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
        {/* Delicate gold damask scrollwork inside upper arch */}
        <path
          d="M130 112 C110 132 108 164 130 184 C152 164 150 132 130 112 Z
             M130 184 C104 202 104 236 130 256 C156 236 156 202 130 184 Z
             M130 148 C96 140 78 164 88 194 C104 188 118 176 130 148 Z
             M130 148 C164 140 182 164 172 194 C156 188 142 176 130 148 Z
             M92 276 Q130 242 168 276"
          stroke="#C9A052"
          strokeOpacity="0.62"
          strokeWidth="1.4"
          fill="none"
        />
        <circle cx="130" cy="148" r="7" fill="none" stroke="#C9A052" strokeOpacity="0.72" strokeWidth="1.3" />
        <circle cx="130" cy="220" r="9" fill="none" stroke="#C9A052" strokeOpacity="0.65" strokeWidth="1.3" />

        {/* Lower rectangular panel molding */}
        <rect
          x="36"
          y="366"
          width="188"
          height="218"
          fill="#EFE0C6"
          stroke={`url(#goldTrim-${side})`}
          strokeWidth="2.6"
        />
        <rect
          x="48"
          y="378"
          width="164"
          height="194"
          fill="#F6E9D2"
          stroke="#C9A052"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
        {/* Lower damask motif */}
        <path
          d="M130 406 C106 436 106 474 130 504 C154 474 154 436 130 406 Z
             M130 455 C96 446 78 468 88 494 M130 455 C164 446 182 468 172 494
             M82 536 Q130 504 178 536"
          stroke="#C9A052"
          strokeOpacity="0.58"
          strokeWidth="1.4"
          fill="none"
        />
        <circle cx="130" cy="455" r="8" fill="none" stroke="#C9A052" strokeOpacity="0.68" strokeWidth="1.3" />
      </svg>

      {/* Ornate vertical antique gold door handle near center seam */}
      <div
        aria-hidden="true"
        className={`absolute top-1/2 -translate-y-1/2 flex flex-col items-center ${
          isLeft ? "right-4 sm:right-6" : "left-4 sm:left-6"
        }`}
      >
        <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#F0D38E] via-[#C9A052] to-[#8B6524] shadow-md" />
        <span className="h-24 w-2 sm:h-32 sm:w-2.5 rounded-full bg-gradient-to-r from-[#8B6524] via-[#E8C97E] to-[#9A7434] shadow-[0_4px_12px_rgba(90,56,12,0.45)]" />
        <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#F0D38E] via-[#C9A052] to-[#8B6524] shadow-md" />
      </div>
    </div>
  );
}
