/**
 * Luxury Vogue-style minimalist fashion-sketch plates for the wedding
 * dress code guide (For Her & For Him). Soft watercolor silk washes paired
 * with crisp fine-art ink lines and antique gold accents.
 */

export function WomenAttireIllustration() {
  return (
    <svg
      viewBox="0 0 220 290"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-64 w-auto sm:h-72 select-none"
    >
      <defs>
        <linearGradient id="gownWash" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6BEC2" />
          <stop offset="48%" stopColor="#C88E96" />
          <stop offset="100%" stopColor="#8F4C57" />
        </linearGradient>
        <linearGradient id="shawlWash" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F4E2D0" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#DFBFA0" stopOpacity="0.65" />
        </linearGradient>
        <radialGradient id="haloPink" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#F6DFE2" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F6DFE2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft romantic aura behind silhouette */}
      <circle cx="110" cy="140" r="96" fill="url(#haloPink)" />

      {/* Flowing sheer champagne stole / dupatta behind shoulders */}
      <path
        d="M84 82 C62 110, 48 158, 56 226 C64 216, 72 204, 78 192 C72 154, 76 116, 92 88 Z"
        fill="url(#shawlWash)"
        stroke="#B88E4A"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      <path
        d="M136 82 C158 112, 174 160, 166 228 C158 218, 150 206, 144 192 C150 154, 144 116, 128 88 Z"
        fill="url(#shawlWash)"
        stroke="#B88E4A"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />

      {/* Minimalist hanger / neckline elegance */}
      <path
        d="M110 38 C110 32, 118 32, 118 37 C118 41, 110 43, 110 48"
        stroke="#AD8A56"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M78 66 L110 48 L142 66"
        stroke="#AD8A56"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Fitted silk bodice / blouse with delicate sweetheart neckline */}
      <path
        d="M88 68 C96 74, 104 72, 110 66 C116 72, 124 74, 132 68 L128 114 C118 118, 102 118, 92 114 Z"
        fill="url(#gownWash)"
        stroke="#4D2A2F"
        strokeWidth="1.1"
      />

      {/* Antique gold zari waist belt */}
      <path
        d="M91 114 C104 118, 116 118, 129 114"
        stroke="#D4AE62"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="110" cy="117" r="3" fill="#FFF7DF" stroke="#AD8A56" strokeWidth="1" />

      {/* Floor-length pleated flowing silk skirt */}
      <path
        d="M92 116 C76 154, 62 204, 54 252 C74 260, 146 260, 166 252 C158 204, 144 154, 128 116 Z"
        fill="url(#gownWash)"
        stroke="#4D2A2F"
        strokeWidth="1.1"
      />

      {/* Soft vertical silk drape ink lines */}
      <g stroke="#FFF6F0" strokeOpacity="0.42" strokeWidth="1.1" fill="none">
        <path d="M100 119 C92 162, 84 206, 78 254" />
        <path d="M110 120 C110 162, 110 206, 110 256" />
        <path d="M120 119 C128 162, 136 206, 142 254" />
      </g>

      {/* Intricate gold embroidered hem border */}
      <path
        d="M57 242 C82 250, 138 250, 163 242"
        stroke="#E4C178"
        strokeWidth="3.5"
        fill="none"
      />
      <path
        d="M59 235 C83 243, 137 243, 161 235"
        stroke="#E4C178"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        fill="none"
      />

      {/* Delicate pearl clutch accent (bottom right) */}
      <g transform="translate(154, 218)">
        <rect
          x="0"
          y="0"
          width="32"
          height="20"
          rx="4"
          fill="#FAF2E4"
          stroke="#AD8A56"
          strokeWidth="1.1"
        />
        <path d="M2 2 L16 12 L30 2" stroke="#AD8A56" strokeWidth="0.9" fill="none" />
        <circle cx="16" cy="12" r="2.2" fill="#E4C178" />
      </g>

      {/* Small pair of delicate gold drop earrings floating top right */}
      <g transform="translate(164, 84)" stroke="#AD8A56" strokeWidth="1" fill="#F2E2CC">
        <circle cx="0" cy="0" r="2.2" />
        <path d="M0 2 L-4 10 L0 14 L4 10 Z" />
        <circle cx="12" cy="4" r="2.2" />
        <path d="M12 6 L8 14 L12 18 L16 14 Z" />
      </g>

      {/* Tiny botanical sprig bottom left */}
      <path
        d="M36 250 C34 234, 42 224, 50 218 M40 238 C30 236, 28 228, 34 226 M44 230 C52 228, 54 220, 48 220"
        stroke="#647762"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MenAttireIllustration() {
  return (
    <svg
      viewBox="0 0 220 290"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-64 w-auto sm:h-72 select-none"
    >
      <defs>
        <linearGradient id="suitWash" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#81927E" />
          <stop offset="52%" stopColor="#5B6E59" />
          <stop offset="100%" stopColor="#3B493A" />
        </linearGradient>
        <linearGradient id="shirtWash" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#EBE0CE" />
        </linearGradient>
        <radialGradient id="haloSage" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#E1E8DD" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E1E8DD" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft sage editorial halo */}
      <circle cx="110" cy="140" r="96" fill="url(#haloSage)" />

      {/* Classic wooden & brass hanger */}
      <path
        d="M110 38 C110 32, 118 32, 118 37 C118 41, 110 43, 110 48"
        stroke="#AD8A56"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M72 68 L110 48 L148 68"
        stroke="#AD8A56"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Crisp cream tailored trousers peeking beneath jacket */}
      <path
        d="M84 186 H136 L132 254 H114 L110 212 L106 254 H88 Z"
        fill="url(#shirtWash)"
        stroke="#4B433B"
        strokeWidth="1.1"
      />

      {/* Tailored sage-olive jacket / bandhgala body */}
      <path
        d="M70 72 C82 64, 96 62, 110 64 C124 62, 138 64, 150 72 L162 152 L144 156 L138 112 L138 198 C122 204, 98 204, 82 198 L82 112 L76 156 L58 152 Z"
        fill="url(#suitWash)"
        stroke="#2C352B"
        strokeWidth="1.15"
      />

      {/* Crisp cream inner shirt collar V-shape */}
      <path
        d="M96 64 L110 108 L124 64 Z"
        fill="url(#shirtWash)"
        stroke="#4B433B"
        strokeWidth="0.9"
      />

      {/* Sculpted lapels */}
      <path
        d="M96 64 L88 92 L110 116 L132 92 L124 64"
        stroke="#2C352B"
        strokeWidth="1.1"
        fill="none"
      />

      {/* Antique gold silk tie / subtle Nehru placket */}
      <path d="M110 74 L110 198" stroke="#D9B770" strokeWidth="1.8" opacity="0.82" />
      {[124, 140, 156, 172].map((by) => (
        <circle key={by} cx="110" cy={by} r="2.2" fill="#E8C984" stroke="#7A5A22" strokeWidth="0.7" />
      ))}

      {/* Folded blush-rose silk pocket square matching the wedding palette */}
      <path
        d="M122 104 L132 96 L136 105 Z"
        fill="#E6B6BD"
        stroke="#8C4852"
        strokeWidth="0.8"
      />
      <line x1="120" y1="106" x2="138" y2="106" stroke="#2C352B" strokeWidth="1.2" />

      {/* Minimalist lapel boutonniere */}
      <circle cx="88" cy="96" r="4.2" fill="#B76E79" />
      <circle cx="88" cy="96" r="1.6" fill="#FFF7DF" />
      <path d="M88 100 L86 108" stroke="#D9E3D5" strokeWidth="1" />

      {/* Subtle jacket pocket welts */}
      <line x1="88" y1="158" x2="102" y2="158" stroke="#2C352B" strokeWidth="1" strokeOpacity="0.65" />
      <line x1="118" y1="158" x2="132" y2="158" stroke="#2C352B" strokeWidth="1" strokeOpacity="0.65" />

      {/* Sleek leather loafers silhouette at bottom right */}
      <g transform="translate(148, 236)">
        <path
          d="M0 14 Q10 6 28 8 Q38 10 40 16 Q20 18 0 16 Z"
          fill="#6E442A"
          stroke="#3E2415"
          strokeWidth="0.9"
        />
        <line x1="14" y1="10" x2="22" y2="10" stroke="#C89F5C" strokeWidth="1.2" />
      </g>

      {/* Classic wristwatch floating left side */}
      <g transform="translate(34, 186)" stroke="#AD8A56" strokeWidth="1.1">
        <rect x="4" y="0" width="8" height="28" rx="2" fill="#6E442A" />
        <circle cx="8" cy="14" r="7.5" fill="#FFFDF9" stroke="#AD8A56" strokeWidth="1.3" />
        <line x1="8" y1="14" x2="8" y2="9.5" stroke="#3E2415" strokeWidth="1" />
        <line x1="8" y1="14" x2="11.5" y2="14" stroke="#3E2415" strokeWidth="1" />
      </g>
    </svg>
  );
}
