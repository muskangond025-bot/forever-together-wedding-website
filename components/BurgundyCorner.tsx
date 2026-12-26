interface BurgundyCornerProps {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}

const POS_CLASS: Record<BurgundyCornerProps["position"], string> = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0 -scale-x-100",
  "bottom-left": "bottom-0 left-0 -scale-y-100",
  "bottom-right": "bottom-0 right-0 -scale-x-100 -scale-y-100",
};

/**
 * Deep burgundy floral corner bouquet matching the classic wedding dress code
 * poster aesthetic (#3B080E, #63111B, dark olive-plum foliage & gold twigs).
 */
export function BurgundyCorner({
  position,
  className = "",
}: BurgundyCornerProps) {
  const id = `bgc-${position}`;
  return (
    <svg
      viewBox="0 0 210 210"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 ${POS_CLASS[position]} ${className}`}
    >
      <defs>
        <radialGradient id={`${id}-rose`} cx="45%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#851D2B" />
          <stop offset="52%" stopColor="#4F0B14" />
          <stop offset="100%" stopColor="#260408" />
        </radialGradient>
        <radialGradient id={`${id}-rose2`} cx="45%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#9A2A37" />
          <stop offset="60%" stopColor="#5C1019" />
          <stop offset="100%" stopColor="#2E060B" />
        </radialGradient>
        <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5E352F" />
          <stop offset="100%" stopColor="#2B1413" />
        </linearGradient>
      </defs>

      {/* Delicate antique gold sprigs */}
      <path
        d="M12 18 Q84 28 168 10 M18 12 Q28 84 10 168 M24 24 Q72 64 114 98"
        stroke="#B58E4C"
        strokeOpacity="0.62"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="152" cy="12" r="2.2" fill="#B58E4C" opacity="0.7" />
      <circle cx="12" cy="152" r="2.2" fill="#B58E4C" opacity="0.7" />
      <circle cx="118" cy="100" r="2" fill="#D4AF6A" opacity="0.75" />

      {/* Dark plum-olive foliage */}
      {[
        "M74 18 C92 0 116 4 126 20 C106 30 86 28 74 18Z",
        "M120 16 C136 2 158 6 168 20 C148 28 130 26 120 16Z",
        "M18 74 C0 92 4 116 20 126 C30 106 28 86 18 74Z",
        "M16 120 C2 136 6 158 20 168 C28 148 26 130 16 120Z",
        "M58 58 C84 44 108 54 112 76 C88 86 68 78 58 58Z",
        "M58 58 C44 84 54 108 76 112 C86 88 78 68 58 58Z",
      ].map((d, idx) => (
        <path
          key={idx}
          d={d}
          fill={`url(#${id}-leaf)`}
          opacity={0.92 - (idx % 2) * 0.1}
        />
      ))}

      {/* Main layered dark burgundy peony */}
      <g transform="translate(38, 38)">
        <circle cx="0" cy="-14" r="19" fill={`url(#${id}-rose)`} />
        <circle cx="14" cy="-2" r="18" fill={`url(#${id}-rose2)`} />
        <circle cx="6" cy="14" r="18" fill={`url(#${id}-rose)`} />
        <circle cx="-12" cy="12" r="17" fill={`url(#${id}-rose2)`} />
        <circle cx="-15" cy="-4" r="17" fill={`url(#${id}-rose)`} />
        <circle cx="0" cy="0" r="11" fill="#3B060D" opacity="0.88" />
        <path
          d="M-6 -2 C-2 -8 6 -7 7 0 C7 5 1 8 -4 5"
          stroke="#C26E77"
          strokeOpacity="0.48"
          strokeWidth="1"
          fill="none"
        />
      </g>

      {/* Secondary smaller burgundy roses */}
      <g transform="translate(88, 28) scale(0.62)">
        <circle cx="0" cy="0" r="22" fill={`url(#${id}-rose2)`} />
        <circle cx="0" cy="0" r="11" fill="#2E050A" opacity="0.7" />
        <path d="M-7 -1 C-3 -7 6 -6 6 1" stroke="#CE7E87" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
      </g>
      <g transform="translate(28, 88) scale(0.58)">
        <circle cx="0" cy="0" r="22" fill={`url(#${id}-rose)`} />
        <circle cx="0" cy="0" r="11" fill="#2E050A" opacity="0.7" />
        <path d="M-7 -1 C-3 -7 6 -6 6 1" stroke="#CE7E87" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
      </g>

      {/* Small baby's breath accents */}
      <circle cx="110" cy="40" r="2.6" fill="#EBD7C7" opacity="0.85" />
      <circle cx="40" cy="110" r="2.4" fill="#EBD7C7" opacity="0.85" />
      <circle cx="96" cy="84" r="2.2" fill="#D4AF6A" opacity="0.72" />
    </svg>
  );
}
