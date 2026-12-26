interface FloralCornerProps {
  /** Which corner the bouquet frames */
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  /** Optional unique prefix when multiple corners with the same position appear on one page */
  idPrefix?: string;
  className?: string;
}

const POSITION_CLASSES: Record<FloralCornerProps["position"], string> = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0 -scale-x-100",
  "bottom-left": "bottom-0 left-0 -scale-y-100",
  "bottom-right": "bottom-0 right-0 -scale-x-100 -scale-y-100",
};

/**
 * Reusable fine-art botanical watercolor corner spray.
 * Crafted as a lightweight vector so it stays razor-sharp on every screen
 * and matches the exact ivory, blush, sage, and gold palette.
 */
export function FloralCorner({
  position,
  idPrefix,
  className = "",
}: FloralCornerProps) {
  const key = idPrefix ?? position;
  const roseId = `roseBloom-${key}`;
  const peonyId = `peonyBloom-${key}`;
  const sageId = `sageLeaf-${key}`;
  const eucId = `eucalyptusLeaf-${key}`;

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute w-44 h-44 sm:w-64 sm:h-64 md:w-80 md:h-80 opacity-90 ${POSITION_CLASSES[position]} ${className}`}
    >
      <defs>
        <radialGradient id={roseId} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FDF6F6" />
          <stop offset="48%" stopColor="#EFCFD2" />
          <stop offset="100%" stopColor="#D4A0A7" stopOpacity="0.88" />
        </radialGradient>
        <radialGradient id={peonyId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="60%" stopColor="#F6E5E1" />
          <stop offset="100%" stopColor="#E3BFC1" stopOpacity="0.9" />
        </radialGradient>
        <linearGradient id={sageId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94A58F" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#5D705B" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={eucId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B4C1AE" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#72856F" stopOpacity="0.82" />
        </linearGradient>
      </defs>

      {/* Delicate sweeping gold stems */}
      <path
        d="M-6 20 C 48 34, 118 24, 198 14 C 234 10, 268 18, 294 34"
        stroke="#AD8A56"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M14 -6 C 28 52, 22 124, 14 202 C 10 238, 18 268, 34 292"
        stroke="#AD8A56"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M28 28 C 74 62, 112 96, 144 142"
        stroke="#AD8A56"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Sage & eucalyptus foliage along top edge */}
      <path
        d="M106 24 C 122 4, 148 4, 162 20 C 142 32, 120 32, 106 24 Z"
        fill={`url(#${sageId})`}
      />
      <path
        d="M168 18 C 186 0, 212 2, 224 18 C 204 30, 182 28, 168 18 Z"
        fill={`url(#${eucId})`}
      />
      <path
        d="M222 18 C 238 6, 258 10, 268 24 C 250 32, 232 28, 222 18 Z"
        fill={`url(#${sageId})`}
        opacity="0.7"
      />
      <path
        d="M126 30 C 138 48, 158 58, 178 52 C 162 36, 144 28, 126 30 Z"
        fill={`url(#${eucId})`}
      />

      {/* Sage & eucalyptus foliage along left edge */}
      <path
        d="M24 106 C 4 122, 4 148, 20 162 C 32 142, 32 120, 24 106 Z"
        fill={`url(#${sageId})`}
      />
      <path
        d="M18 168 C 0 186, 2 212, 18 224 C 30 204, 28 182, 18 168 Z"
        fill={`url(#${eucId})`}
      />
      <path
        d="M18 222 C 6 238, 10 258, 24 268 C 32 250, 28 232, 18 222 Z"
        fill={`url(#${sageId})`}
        opacity="0.7"
      />
      <path
        d="M32 124 C 52 136, 62 158, 54 178 C 38 162, 30 142, 32 124 Z"
        fill={`url(#${eucId})`}
      />

      {/* Inner diagonal foliage */}
      <path
        d="M84 82 C 108 66, 134 72, 144 96 C 122 108, 98 102, 84 82 Z"
        fill={`url(#${sageId})`}
        opacity="0.82"
      />
      <path
        d="M78 88 C 64 114, 70 138, 94 146 C 104 124, 98 100, 78 88 Z"
        fill={`url(#${eucId})`}
        opacity="0.8"
      />

      {/* Leaf veins for fine-art detail */}
      <path
        d="M110 24 Q 134 16 158 20 M24 110 Q 16 134 20 158 M88 86 Q 116 86 140 96"
        stroke="#4F614D"
        strokeOpacity="0.28"
        strokeWidth="0.8"
        strokeLinecap="round"
      />

      {/* Small baby's breath / gold buds */}
      <circle cx="248" cy="14" r="3" fill="#FFFDF9" stroke="#AD8A56" strokeOpacity="0.45" strokeWidth="0.8" />
      <circle cx="274" cy="24" r="2.6" fill="#F2DFE0" />
      <circle cx="288" cy="36" r="2" fill="#D9C5A3" />
      <circle cx="14" cy="248" r="3" fill="#FFFDF9" stroke="#AD8A56" strokeOpacity="0.45" strokeWidth="0.8" />
      <circle cx="24" cy="274" r="2.6" fill="#F2DFE0" />
      <circle cx="36" cy="288" r="2" fill="#D9C5A3" />
      <circle cx="152" cy="128" r="3" fill="#FFFDF9" stroke="#AD8A56" strokeOpacity="0.5" strokeWidth="0.8" />
      <circle cx="138" cy="146" r="2.2" fill="#E8C7CA" />

      {/* Main layered blush garden rose */}
      <g transform="translate(52, 52)">
        <ellipse cx="0" cy="-16" rx="22" ry="18" fill={`url(#${roseId})`} transform="rotate(-14)" />
        <ellipse cx="18" cy="-4" rx="22" ry="17" fill={`url(#${roseId})`} transform="rotate(28)" />
        <ellipse cx="12" cy="16" rx="21" ry="17" fill={`url(#${roseId})`} transform="rotate(70)" />
        <ellipse cx="-14" cy="14" rx="21" ry="17" fill={`url(#${roseId})`} transform="rotate(-48)" />
        <ellipse cx="-18" cy="-6" rx="21" ry="17" fill={`url(#${roseId})`} transform="rotate(-82)" />
        {/* Inner cupped petals */}
        <path
          d="M-12 -6 C -6 -16, 10 -16, 14 -4 C 16 6, 8 15, -4 14 C -14 12, -16 2, -12 -6 Z"
          fill="#EBC6C9"
          fillOpacity="0.92"
        />
        <path
          d="M-7 -2 C -2 -9, 7 -8, 8 0 C 9 6, 3 10, -3 8 C -8 6, -9 2, -7 -2 Z"
          fill="#C98A93"
          fillOpacity="0.72"
        />
        <path
          d="M-4 0 C -2 -4, 4 -4, 5 1 C 5 4, 1 6, -2 5"
          stroke="#8E4E59"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Secondary ivory peony (upper right of cluster) */}
      <g transform="translate(116, 44) scale(0.76)">
        <ellipse cx="0" cy="-14" rx="20" ry="15" fill={`url(#${peonyId})`} />
        <ellipse cx="16" cy="2" rx="19" ry="15" fill={`url(#${peonyId})`} transform="rotate(35)" />
        <ellipse cx="-2" cy="14" rx="20" ry="15" fill={`url(#${peonyId})`} transform="rotate(-20)" />
        <ellipse cx="-16" cy="0" rx="18" ry="14" fill={`url(#${peonyId})`} transform="rotate(-55)" />
        <circle cx="0" cy="1" r="7" fill="#E8C9B0" fillOpacity="0.6" />
        <circle cx="0" cy="1" r="2.2" fill="#AD8A56" fillOpacity="0.65" />
      </g>

      {/* Secondary ivory peony (lower left of cluster) */}
      <g transform="translate(42, 114) scale(0.72)">
        <ellipse cx="0" cy="-14" rx="20" ry="15" fill={`url(#${peonyId})`} />
        <ellipse cx="16" cy="2" rx="19" ry="15" fill={`url(#${peonyId})`} transform="rotate(42)" />
        <ellipse cx="-2" cy="14" rx="20" ry="15" fill={`url(#${peonyId})`} transform="rotate(-12)" />
        <ellipse cx="-16" cy="0" rx="18" ry="14" fill={`url(#${peonyId})`} transform="rotate(-52)" />
        <circle cx="0" cy="1" r="7" fill="#E8C9B0" fillOpacity="0.6" />
        <circle cx="0" cy="1" r="2.2" fill="#AD8A56" fillOpacity="0.65" />
      </g>

      {/* Small dusty rose bud on top */}
      <g transform="translate(198, 28) rotate(32) scale(0.45)">
        <path
          d="M0 -18 C 14 -8, 16 10, 0 18 C -16 10, -14 -8, 0 -18 Z"
          fill="#D9A3AA"
        />
        <path
          d="M-8 14 C -4 2, 4 2, 8 14"
          stroke="#72856F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Small dusty rose bud on left */}
      <g transform="translate(28, 198) rotate(-52) scale(0.45)">
        <path
          d="M0 -18 C 14 -8, 16 10, 0 18 C -16 10, -14 -8, 0 -18 Z"
          fill="#D9A3AA"
        />
        <path
          d="M-8 14 C -4 2, 4 2, 8 14"
          stroke="#72856F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * Delicate circular botanical monogram crest used in the hero & footer.
 */
export function FloralCrest({ monogram }: { monogram: string }) {
  return (
    <div className="relative inline-flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32">
      <svg
        viewBox="0 0 140 140"
        fill="none"
        aria-hidden="true"
        className="w-full h-full"
      >
        <circle
          cx="70"
          cy="70"
          r="52"
          stroke="#AD8A56"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <circle
          cx="70"
          cy="70"
          r="46"
          stroke="#AD8A56"
          strokeOpacity="0.28"
          strokeWidth="0.7"
          strokeDasharray="2 3"
        />
        {/* Top leaf crown */}
        <path
          d="M52 22 C 58 14, 65 14, 70 20 C 75 14, 82 14, 88 22 C 80 26, 74 26, 70 22 C 66 26, 60 26, 52 22 Z"
          fill="#8FA08B"
          fillOpacity="0.75"
        />
        <circle cx="70" cy="18" r="2.4" fill="#D4A0A7" />
        {/* Bottom tiny blossom */}
        <path
          d="M56 118 C 62 124, 66 124, 70 120 C 74 124, 78 124, 84 118"
          stroke="#AD8A56"
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <circle cx="70" cy="122" r="2" fill="#D4A0A7" />
      </svg>
      <span className="absolute font-serif text-2xl sm:text-[1.75rem] tracking-[0.14em] text-ink font-medium pl-[0.14em]">
        {monogram}
      </span>
    </div>
  );
}
