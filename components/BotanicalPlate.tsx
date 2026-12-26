import type { PlateVariant } from "@/data/wedding";

interface BotanicalPlateProps {
  variant: PlateVariant;
  className?: string;
}

/**
 * Bespoke fine-art botanical SVG plates inspired by museum-pressed wedding
 * stationery. Replace any item in `data/wedding.ts` with a real photo `src`
 * inside `public/images/` whenever you're ready to swap in your own photos.
 */
export function BotanicalPlate({
  variant,
  className = "",
}: BotanicalPlateProps) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#F7F1E8] ${className}`}
      aria-hidden="true"
    >
      {variant === "couple" && <CoupleArchPlate />}
      {variant === "bouquet" && <BouquetPlate />}
      {variant === "table" && <TablePlate />}
      {variant === "cake" && <CakePlate />}
      {variant === "courtyard" && <CourtyardPlate />}
      {/* Delicate inset stationery border */}
      <div className="pointer-events-none absolute inset-3 rounded-lg border border-gold/30" />
    </div>
  );
}

function CoupleArchPlate() {
  return (
    <svg viewBox="0 0 360 460" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skyWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF4EC" />
          <stop offset="52%" stopColor="#F4E3E1" />
          <stop offset="100%" stopColor="#E6ECE3" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="46%" r="38%">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F4DFDC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sageGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#94A68E" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#5C6F5A" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="360" height="460" fill="url(#skyWash)" />
      <circle cx="180" cy="210" r="145" fill="url(#sunGlow)" />

      {/* Tall arched garden portal */}
      <path
        d="M84 420 V192 A96 96 0 0 1 276 192 V420"
        stroke="#AD8A56"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        fill="rgba(255,252,247,0.52)"
      />
      <path
        d="M96 420 V194 A84 84 0 0 1 264 194 V420"
        stroke="#AD8A56"
        strokeOpacity="0.32"
        strokeWidth="0.9"
        fill="none"
      />

      {/* Climbing sage foliage around the arch */}
      {[
        "M80 250 C52 232 54 198 78 190 C90 214 88 236 80 250Z",
        "M84 188 C60 162 72 128 96 128 C98 154 94 176 84 188Z",
        "M106 132 C94 102 118 82 142 96 C132 118 118 128 106 132Z",
        "M280 250 C308 232 306 198 282 190 C270 214 272 236 280 250Z",
        "M276 188 C300 162 288 128 264 128 C262 154 266 176 276 188Z",
        "M254 132 C266 102 242 82 218 96 C228 118 242 128 254 132Z",
        "M148 92 C164 68 196 68 212 92 C192 104 168 104 148 92Z",
      ].map((d, idx) => (
        <path key={idx} d={d} fill="url(#sageGrad)" opacity={0.82 - (idx % 2) * 0.12} />
      ))}

      {/* Crown of blush garden roses on the arch */}
      {[
        { cx: 180, cy: 96, r: 22, c: "#EFCFD2" },
        { cx: 148, cy: 108, r: 17, c: "#F7E6E4" },
        { cx: 212, cy: 108, r: 17, c: "#F7E6E4" },
        { cx: 120, cy: 132, r: 14, c: "#E3B9BE" },
        { cx: 240, cy: 132, r: 14, c: "#E3B9BE" },
        { cx: 92, cy: 168, r: 12, c: "#F3DDDC" },
        { cx: 268, cy: 168, r: 12, c: "#F3DDDC" },
      ].map((rose, i) => (
        <g key={i}>
          <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill={rose.c} opacity="0.92" />
          <circle cx={rose.cx} cy={rose.cy} r={rose.r * 0.56} fill="#D1939B" opacity="0.52" />
          <circle cx={rose.cx - 2} cy={rose.cy - 2} r={rose.r * 0.25} fill="#FFFDF9" opacity="0.7" />
        </g>
      ))}

      {/* Garden path perspective */}
      <path
        d="M150 320 L114 420 H246 L210 320 Z"
        fill="#ECE4D7"
        opacity="0.88"
      />
      <path
        d="M168 320 L152 420 M192 320 L208 420"
        stroke="#AD8A56"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Minimalist romantic Botanical Monogram Silhouette */}
      <g transform="translate(180, 250)">
        <circle cx="0" cy="0" r="46" stroke="#AD8A56" strokeOpacity="0.4" strokeWidth="1" fill="rgba(255,252,247,0.68)" />
        <text
          x="0"
          y="-2"
          textAnchor="middle"
          fill="#2B2422"
          style={{ fontFamily: "var(--font-script), cursive", fontSize: "34px" }}
        >
          Forever
        </text>
        <text
          x="0"
          y="22"
          textAnchor="middle"
          fill="#864551"
          style={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: "12px", letterSpacing: "0.28em" }}
        >
          EST. 2021
        </text>
      </g>

      {/* Subtle meadow base */}
      <path
        d="M0 398 Q90 384 180 398 T360 394 V460 H0 Z"
        fill="#DDE5D9"
        opacity="0.6"
      />
      <text
        x="180"
        y="436"
        textAnchor="middle"
        fill="#665B56"
        style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: "9px", letterSpacing: "0.32em" }}
      >
        BOTANICAL PLATE NO. 01
      </text>
    </svg>
  );
}

function BouquetPlate() {
  return (
    <svg viewBox="0 0 360 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bqBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCF8F3" />
          <stop offset="100%" stopColor="#F2E4E2" />
        </linearGradient>
      </defs>
      <rect width="360" height="450" fill="url(#bqBg)" />

      {/* Flowing stems */}
      <g stroke="#647762" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.72">
        <path d="M180 232 C176 286 168 332 152 384" />
        <path d="M180 232 C180 288 182 340 180 392" />
        <path d="M180 232 C186 286 196 332 210 382" />
        <path d="M172 232 C160 282 142 326 132 362" />
        <path d="M188 232 C200 280 218 324 228 358" />
      </g>

      {/* Flowing champagne silk ribbon */}
      <path
        d="M150 288 C168 278 194 278 210 290 C194 300 166 300 150 288 Z"
        fill="#E8D8C2"
        stroke="#AD8A56"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M172 292 C148 330 132 356 112 396 M188 292 C210 332 232 358 248 398"
        stroke="#DFCCB1"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M172 292 C148 330 132 356 112 396 M188 292 C210 332 232 358 248 398"
        stroke="#AD8A56"
        strokeOpacity="0.3"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Eucalyptus halo leaves */}
      {[
        { d: "M176 200 C118 182 92 140 108 106 C140 124 166 158 176 200Z", c: "#889B83" },
        { d: "M186 200 C244 182 270 140 254 106 C222 124 196 158 186 200Z", c: "#73876F" },
        { d: "M162 216 C100 228 74 202 74 166 C112 164 142 184 162 216Z", c: "#A0B19B" },
        { d: "M198 216 C260 228 286 202 286 166 C248 164 218 184 198 216Z", c: "#A0B19B" },
        { d: "M180 184 C162 126 170 86 184 68 C198 86 204 128 180 184Z", c: "#8EA089" },
      ].map((leaf, i) => (
        <path key={i} d={leaf.d} fill={leaf.c} opacity="0.78" />
      ))}

      {/* Lush peony & garden rose cluster */}
      {[
        { cx: 180, cy: 176, r: 42, o: "#F7E9E6", i: "#D69AA3" },
        { cx: 134, cy: 204, r: 32, o: "#EFCFD2", i: "#B76E79" },
        { cx: 226, cy: 204, r: 32, o: "#EFCFD2", i: "#C27E89" },
        { cx: 180, cy: 226, r: 30, o: "#FFFBF5", i: "#DFB8BE" },
        { cx: 148, cy: 146, r: 24, o: "#FAF0EC", i: "#D9A9AF" },
        { cx: 214, cy: 146, r: 24, o: "#F2D5D8", i: "#BC7A85" },
      ].map((f, i) => (
        <g key={i}>
          <circle cx={f.cx} cy={f.cy} r={f.r} fill={f.o} opacity="0.95" />
          <circle cx={f.cx} cy={f.cy} r={f.r * 0.64} fill={f.i} opacity="0.4" />
          <circle cx={f.cx + 2} cy={f.cy - 2} r={f.r * 0.36} fill="#FFFDF9" opacity="0.65" />
          <circle cx={f.cx} cy={f.cy} r={f.r * 0.14} fill="#AD8A56" opacity="0.45" />
        </g>
      ))}
    </svg>
  );
}

function TablePlate() {
  return (
    <svg viewBox="0 0 360 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tbBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5ECE1" />
          <stop offset="65%" stopColor="#E6ECE3" />
          <stop offset="100%" stopColor="#DCE3D7" />
        </linearGradient>
        <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F3D9A6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="450" fill="url(#tbBg)" />

      {/* Warm candle halos */}
      <circle cx="122" cy="148" r="50" fill="url(#glow1)" />
      <circle cx="238" cy="148" r="50" fill="url(#glow1)" />
      <circle cx="180" cy="128" r="58" fill="url(#glow1)" />

      {/* Taper candles */}
      {[
        { x: 120, y: 162, h: 128 },
        { x: 178, y: 142, h: 148 },
        { x: 236, y: 162, h: 128 },
      ].map((c, i) => (
        <g key={i}>
          <rect x={c.x - 4} y={c.y} width="8" height={c.h} rx="3" fill="#FFFDF9" stroke="#E2D3C0" />
          <path
            d={`M${c.x} ${c.y - 18} C${c.x + 6} ${c.y - 8} ${c.x + 5} ${c.y - 2} ${c.x} ${c.y - 2} C${c.x - 5} ${c.y - 2} ${c.x - 6} ${c.y - 8} ${c.x} ${c.y - 18}Z`}
            fill="#E3B36B"
          />
          {/* Gold candlestick stem */}
          <rect x={c.x - 2} y={c.y + c.h} width="4" height="32" fill="#AD8A56" opacity="0.85" />
          <ellipse cx={c.x} cy={c.y + c.h + 32} rx="14" ry="4" fill="#AD8A56" opacity="0.7" />
        </g>
      ))}

      {/* Ivory linen table */}
      <path d="M24 316 H336 V450 H24 Z" fill="#FCF9F4" stroke="#E2D5C2" />
      <path d="M24 342 H336" stroke="#AD8A56" strokeOpacity="0.22" strokeWidth="1" />

      {/* Lush low floral runner */}
      <path
        d="M52 316 C86 286 124 294 152 308 C176 276 206 276 226 308 C258 286 290 296 312 316 Z"
        fill="#7E917A"
        opacity="0.78"
      />
      {[
        { cx: 92, cy: 306, r: 16, c: "#F2D7DA" },
        { cx: 146, cy: 298, r: 21, c: "#FFFDF8" },
        { cx: 184, cy: 292, r: 23, c: "#EFCFD2" },
        { cx: 224, cy: 302, r: 19, c: "#F7E6E4" },
        { cx: 268, cy: 308, r: 15, c: "#E5C0C5" },
      ].map((b, i) => (
        <g key={i}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.c} opacity="0.96" />
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.48} fill="#C68790" opacity="0.4" />
        </g>
      ))}

      {/* Minimal plate silhouettes */}
      <ellipse cx="180" cy="390" rx="58" ry="18" fill="#F4ECE1" stroke="#AD8A56" strokeOpacity="0.45" />
      <ellipse cx="180" cy="390" rx="38" ry="11" fill="none" stroke="#AD8A56" strokeOpacity="0.28" />
    </svg>
  );
}

function CakePlate() {
  return (
    <svg viewBox="0 0 360 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="360" height="450" fill="#F8F2EA" />
      <circle cx="180" cy="210" r="142" fill="#F2E2E2" opacity="0.48" />

      {/* Top tier */}
      <rect x="132" y="132" width="96" height="82" rx="6" fill="#FFFDF9" stroke="#E4D7C7" strokeWidth="1.2" />
      {/* Middle tier */}
      <rect x="102" y="214" width="156" height="94" rx="6" fill="#FCF8F1" stroke="#E4D7C7" strokeWidth="1.2" />
      {/* Cake pedestal */}
      <ellipse cx="180" cy="312" rx="108" ry="12" fill="#E8DCCB" />
      <path d="M164 316 L152 372 H208 L196 316 Z" fill="#EFE4D6" stroke="#CBB9A1" strokeOpacity="0.55" />
      <ellipse cx="180" cy="374" rx="46" ry="9" fill="#E1D2BE" />

      {/* Soft gold seam lines */}
      <line x1="132" y1="214" x2="228" y2="214" stroke="#AD8A56" strokeOpacity="0.45" strokeWidth="1.4" />
      <line x1="102" y1="308" x2="258" y2="308" stroke="#AD8A56" strokeOpacity="0.35" strokeWidth="1.2" />

      {/* Pressed botanical garlands on cake */}
      <path
        d="M178 134 C166 106 146 102 138 118 C154 128 168 132 178 134Z"
        fill="#7E917A"
        opacity="0.82"
      />
      <path
        d="M182 134 C196 104 218 102 224 118 C208 128 194 132 182 134Z"
        fill="#92A58E"
        opacity="0.8"
      />
      <circle cx="180" cy="126" r="18" fill="#EFCFD2" />
      <circle cx="180" cy="126" r="10" fill="#C98A93" opacity="0.48" />
      <circle cx="158" cy="134" r="12" fill="#F7E8E6" />
      <circle cx="202" cy="134" r="12" fill="#F7E8E6" />

      {/* Side floral cascade */}
      <path
        d="M122 222 C136 248 158 268 188 278"
        stroke="#6F836C"
        strokeWidth="1.6"
        strokeOpacity="0.65"
        fill="none"
      />
      <ellipse cx="136" cy="240" rx="14" ry="7" fill="#8FA08B" opacity="0.72" transform="rotate(32 136 240)" />
      <ellipse cx="164" cy="264" rx="14" ry="7" fill="#7D9179" opacity="0.72" transform="rotate(16 164 264)" />
      <circle cx="118" cy="218" r="18" fill="#EFCFD2" opacity="0.95" />
      <circle cx="118" cy="218" r="9" fill="#C3828C" opacity="0.45" />
      <circle cx="144" cy="222" r="13" fill="#FFFDF9" />
      <circle cx="184" cy="284" r="14" fill="#F2D7DA" />
      <circle cx="202" cy="292" r="9" fill="#E4BFC3" />
    </svg>
  );
}

function CourtyardPlate() {
  return (
    <svg viewBox="0 0 360 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="twilight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3D3439" />
          <stop offset="56%" stopColor="#655359" />
          <stop offset="100%" stopColor="#8E7275" />
        </linearGradient>
        <radialGradient id="fairyGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#EBC680" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="450" fill="url(#twilight)" />

      {/* Crescent moon */}
      <circle cx="272" cy="86" r="18" fill="#F7EAD0" opacity="0.88" />
      <circle cx="280" cy="81" r="16" fill="#4C4045" />

      {/* Stone courtyard arch silhouette */}
      <path
        d="M44 450 V192 A136 136 0 0 1 316 192 V450 H272 V200 A92 92 0 0 0 88 200 V450 Z"
        fill="#2C2526"
        opacity="0.5"
      />

      {/* Draped twinkling string lights */}
      {[
        "M20 120 Q180 198 340 120",
        "M16 172 Q180 242 344 172",
        "M42 224 Q180 278 318 224",
      ].map((d, idx) => (
        <path
          key={idx}
          d={d}
          stroke="#F4E2B8"
          strokeOpacity="0.45"
          strokeWidth="1"
          fill="none"
        />
      ))}

      {[
        { x: 56, y: 135 },
        { x: 102, y: 150 },
        { x: 152, y: 158 },
        { x: 208, y: 158 },
        { x: 258, y: 150 },
        { x: 304, y: 135 },
        { x: 76, y: 192 },
        { x: 130, y: 205 },
        { x: 180, y: 208 },
        { x: 230, y: 205 },
        { x: 284, y: 192 },
        { x: 112, y: 244 },
        { x: 180, y: 251 },
        { x: 248, y: 244 },
      ].map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={pt.y} r="14" fill="url(#fairyGlow)" />
          <circle cx={pt.x} cy={pt.y} r="2.6" fill="#FFF7DC" />
        </g>
      ))}

      {/* Glowing courtyard lanterns */}
      {[122, 238].map((lx) => (
        <g key={lx}>
          <circle cx={lx} cy="368" r="32" fill="url(#fairyGlow)" opacity="0.65" />
          <rect
            x={lx - 11}
            y="352"
            width="22"
            height="32"
            rx="3"
            fill="#F3D9A6"
            fillOpacity="0.72"
            stroke="#D9BC84"
          />
          <path d={`M${lx - 14} 352 L${lx} 342 L${lx + 14} 352 Z`} fill="#2C2526" opacity="0.82" />
        </g>
      ))}

      {/* Courtyard floor reflection */}
      <rect x="0" y="384" width="360" height="66" fill="#2A2324" opacity="0.4" />
    </svg>
  );
}
