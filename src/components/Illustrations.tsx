type IllProps = { className?: string };

export function NileScene({ className }: IllProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7eb6c9" />
          <stop offset="100%" stopColor="#d4c4a8" />
        </linearGradient>
        <linearGradient id="desert" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9a66b" />
          <stop offset="100%" stopColor="#a67c45" />
        </linearGradient>
      </defs>
      <rect width="640" height="280" fill="url(#sky)" />
      <path
        d="M0 160 Q80 140 160 155 T320 150 T480 160 T640 145 L640 280 L0 280 Z"
        fill="url(#desert)"
      />
      <path
        d="M290 0 C300 40 280 80 295 120 C310 160 285 200 300 280 L250 280 C240 200 260 160 245 120 C230 80 250 40 240 0 Z"
        fill="#2f6f6a"
        opacity="0.9"
      />
      <path
        d="M300 0 C308 50 292 90 305 140 C318 190 295 230 308 280 L278 280 C270 220 288 180 278 140 C268 100 282 50 275 0 Z"
        fill="#3d8a82"
      />
      <ellipse cx="320" cy="60" rx="90" ry="40" fill="#4a9a6a" opacity="0.85" />
      <path
        d="M250 55 Q320 20 390 55 Q320 90 250 55"
        fill="#5cb87a"
        opacity="0.7"
      />
      <rect x="300" y="95" width="14" height="10" fill="#5a4030" rx="1" />
      <text
        x="318"
        y="103"
        fill="#2a2a2a"
        fontSize="9"
        fontFamily="Georgia, serif"
      >
        Memphis
      </text>
      <rect x="310" y="175" width="14" height="10" fill="#5a4030" rx="1" />
      <text
        x="328"
        y="183"
        fill="#2a2a2a"
        fontSize="9"
        fontFamily="Georgia, serif"
      >
        Thebe
      </text>
      <path
        d="M40 200 Q70 185 100 200 Q70 215 40 200"
        fill="#b8956a"
        opacity="0.5"
      />
      <path
        d="M520 190 Q560 170 600 195 Q560 210 520 190"
        fill="#b8956a"
        opacity="0.45"
      />
    </svg>
  );
}

export function HunterCamp({ className }: IllProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="640" height="260" fill="#c5d4c0" />
      <ellipse cx="320" cy="230" rx="280" ry="40" fill="#8f9f7a" />
      <path d="M120 180 L200 80 L280 180 Z" fill="#6b5344" />
      <path d="M140 180 L200 100 L260 180 Z" fill="#8a6a50" />
      <path
        d="M200 100 L200 180"
        stroke="#4a3528"
        strokeWidth="3"
      />
      <circle cx="340" cy="195" r="18" fill="#e07a3d" opacity="0.9" />
      <circle cx="340" cy="195" r="10" fill="#f0c14a" />
      <rect x="300" y="170" width="4" height="30" fill="#3a2a20" />
      <rect x="376" y="170" width="4" height="30" fill="#3a2a20" />
      <ellipse cx="320" cy="168" rx="6" ry="3" fill="#c45c3a" />
      <ellipse cx="360" cy="168" rx="6" ry="3" fill="#c45c3a" />
      <g fill="#4a3a2a">
        <circle cx="290" cy="200" r="8" />
        <rect x="284" y="208" width="12" height="22" rx="3" />
        <circle cx="390" cy="198" r="8" />
        <rect x="384" y="206" width="12" height="24" rx="3" />
        <circle cx="430" cy="205" r="6" />
        <rect x="425" y="211" width="10" height="18" rx="2" />
      </g>
      <path
        d="M480 140 L480 100 M460 110 L500 110 M470 120 L490 105"
        stroke="#5a4030"
        strokeWidth="2"
      />
      <rect x="500" y="100" width="40" height="50" fill="#7a5a40" opacity="0.7" />
      <line
        x1="505"
        y1="110"
        x2="535"
        y2="110"
        stroke="#c45c3a"
        strokeWidth="2"
      />
      <line
        x1="505"
        y1="120"
        x2="535"
        y2="120"
        stroke="#c45c3a"
        strokeWidth="2"
      />
      <line
        x1="505"
        y1="130"
        x2="535"
        y2="130"
        stroke="#c45c3a"
        strokeWidth="2"
      />
    </svg>
  );
}

export function FarmVillage({ className }: IllProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="640" height="260" fill="#d9c9a8" />
      <path d="M0 160 L640 160 L640 260 L0 260 Z" fill="#9aaa6a" />
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect
              x={80 + i * 55}
              y={110}
              width={50}
              height={50}
              fill="#b8956a"
              stroke="#6b5344"
            />
            <rect
              x={80 + i * 55}
              y={100}
              width={50}
              height={12}
              fill="#8a6a50"
            />
            <rect
              x={95 + i * 55}
              y={100}
              width={6}
              height={20}
              fill="#4a3528"
            />
          </g>
        ))}
      </g>
      <ellipse cx="450" cy="200" rx="50" ry="20" fill="#7a9a5a" />
      <circle cx="430" cy="195" r="6" fill="#5a4030" />
      <circle cx="450" cy="192" r="6" fill="#5a4030" />
      <circle cx="470" cy="196" r="6" fill="#5a4030" />
      <path
        d="M520 180 Q560 160 600 185"
        stroke="#6b8a4a"
        strokeWidth="8"
        fill="none"
      />
      <rect x="40" y="180" width="80" height="40" fill="#c4b070" stroke="#6b5344" />
      <path
        d="M45 195 H115 M45 205 H115"
        stroke="#6b8a4a"
        strokeWidth="2"
      />
    </svg>
  );
}

export function PyramidLayers({ className }: IllProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="400" height="280" fill="#e6dcc8" />
      <polygon points="200,30 320,90 80,90" fill="#2f5f7a" />
      <polygon points="200,90 340,140 60,140" fill="#3d7a6a" />
      <polygon points="200,140 360,190 40,190" fill="#8a5a2b" />
      <polygon points="200,190 380,240 20,240" fill="#a67c45" />
      <polygon points="200,240 390,270 10,270" fill="#6b5344" />
      <text x="200" y="70" textAnchor="middle" fill="#f5f0e6" fontSize="12">
        Farao
      </text>
      <text x="200" y="122" textAnchor="middle" fill="#f5f0e6" fontSize="11">
        Bestuurders / priesters
      </text>
      <text x="200" y="172" textAnchor="middle" fill="#f5f0e6" fontSize="11">
        Schrijvers / bouwmeesters
      </text>
      <text x="200" y="222" textAnchor="middle" fill="#f5f0e6" fontSize="11">
        Boeren / ambachtslieden
      </text>
      <text x="200" y="262" textAnchor="middle" fill="#f5f0e6" fontSize="11">
        Slaven
      </text>
    </svg>
  );
}

export function FloodStages({ className }: IllProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 660 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="660" height="200" fill="#ebe4d4" />
      {/* stage 1 */}
      <rect x="20" y="40" width="180" height="120" fill="#d4c4a8" rx="4" />
      <path d="M30 130 H190" stroke="#8a6a50" strokeWidth="4" />
      <rect x="30" y="70" width="160" height="60" fill="#3d8a9a" opacity="0.85" />
      <text x="110" y="175" textAnchor="middle" fill="#4a3f35" fontSize="12">
        Overstroming
      </text>
      {/* stage 2 */}
      <rect x="240" y="40" width="180" height="120" fill="#d4c4a8" rx="4" />
      <path d="M250 130 H410" stroke="#8a6a50" strokeWidth="4" />
      <rect x="250" y="100" width="160" height="30" fill="#3d8a9a" opacity="0.7" />
      <rect x="250" y="115" width="160" height="15" fill="#6b8a4a" opacity="0.8" />
      <text x="330" y="175" textAnchor="middle" fill="#4a3f35" fontSize="12">
        Slib blijft achter
      </text>
      {/* stage 3 */}
      <rect x="460" y="40" width="180" height="120" fill="#d4c4a8" rx="4" />
      <path d="M470 130 H630" stroke="#8a6a50" strokeWidth="4" />
      <rect x="475" y="90" width="40" height="40" fill="#5cb87a" />
      <rect x="525" y="90" width="40" height="40" fill="#5cb87a" />
      <rect x="575" y="90" width="40" height="40" fill="#5cb87a" />
      <path
        d="M470 100 H630 M495 90 V130 M545 90 V130 M595 90 V130"
        stroke="#3d8a9a"
        strokeWidth="2"
      />
      <text x="550" y="175" textAnchor="middle" fill="#4a3f35" fontSize="12">
        Irrigatie + akkers
      </text>
    </svg>
  );
}

export function HeroBanner({ className }: IllProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3a4c" />
          <stop offset="55%" stopColor="#3d6b5a" />
          <stop offset="100%" stopColor="#c9a66b" />
        </linearGradient>
      </defs>
      <rect width="1200" height="420" fill="url(#heroSky)" />
      <circle cx="920" cy="90" r="48" fill="#f0d9a0" opacity="0.9" />
      <path
        d="M0 280 Q200 240 400 270 T800 260 T1200 290 L1200 420 L0 420 Z"
        fill="#8a6a45"
        opacity="0.55"
      />
      <path
        d="M0 320 Q300 290 600 330 T1200 310 L1200 420 L0 420 Z"
        fill="#6b5344"
        opacity="0.45"
      />
      <path
        d="M560 0 C575 80 550 160 570 240 C590 320 555 380 575 420 L520 420 C505 360 535 300 520 240 C505 180 525 80 510 0 Z"
        fill="#2a6f6f"
        opacity="0.85"
      />
      <path
        d="M200 340 L260 220 L320 340 Z"
        fill="#d4c4a8"
        opacity="0.35"
      />
      <path
        d="M860 350 L900 280 L940 350 Z"
        fill="#d4c4a8"
        opacity="0.3"
      />
    </svg>
  );
}
