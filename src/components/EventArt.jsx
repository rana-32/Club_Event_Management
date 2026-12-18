export default function EventArt({ kind }) {
  if (kind === "garden") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-emerald-300 via-green-500 to-teal-700">
        <svg
          viewBox="0 0 400 220"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BFE8A8" />
              <stop offset="100%" stopColor="#3D8B4E" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#gardenSky)" />
          <circle cx="330" cy="42" r="28" fill="#FFF3B0" opacity="0.85" />
          <path
            d="M0 150 Q90 100 180 140 T400 120 V220 H0 Z"
            fill="#2F7A43"
          />
          <path
            d="M0 180 Q110 140 220 170 T400 155 V220 H0 Z"
            fill="#1F5A33"
          />
          {[60, 130, 210, 290, 350].map((x, i) => (
            <g key={x} transform={`translate(${x} ${150 + (i % 2) * 18})`}>
              <path
                d="M0 0 C-22 -28 -10 -48 0 -58 C10 -48 22 -28 0 0 Z"
                fill="#7CCF6A"
              />
              <path
                d="M-18 -14 C-30 -24 -32 -38 -24 -44 C-14 -38 -12 -24 -18 -14 Z"
                fill="#A5E28F"
              />
            </g>
          ))}
          <g transform="translate(120 120)">
            <circle cx="0" cy="0" r="11" fill="#F4C7A1" />
            <path d="M-18 34 C-18 10 18 10 18 34 Z" fill="#F59E0B" />
          </g>
          <g transform="translate(250 128)">
            <circle cx="0" cy="0" r="10" fill="#F4C7A1" />
            <path d="M-17 32 C-17 10 17 10 17 32 Z" fill="#2563EB" />
          </g>
          {[40, 90, 170, 305, 345].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={120 + (i % 3) * 28}
              r="3.5"
              fill={i % 2 ? "#FDE68A" : "#FCA5A5"}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (kind === "wildlife") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-sky-700 via-cyan-800 to-slate-900">
        <svg
          viewBox="0 0 400 220"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="400" height="220" fill="#0F4C75" />
          <rect width="400" height="120" fill="url(#waterGrad)" />
          <defs>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B6CA8" />
              <stop offset="100%" stopColor="#0B3C5D" />
            </linearGradient>
          </defs>
          <g transform="translate(200 105)">
            <path
              d="M-120 -28 Q-70 -78 -10 -18 L0 10 L-12 12 Q-58 -22 -112 -10 Z"
              fill="#7C4A2D"
            />
            <path
              d="M120 -56 Q64 -94 12 -20 L0 10 L14 10 Q58 -48 114 -30 Z"
              fill="#8B5A36"
            />
            <path
              d="M-118 -26 Q-64 -70 -14 -16 M120 -54 Q68 -84 16 -18"
              stroke="#D9A66C"
              strokeWidth="5"
              fill="none"
              opacity="0.7"
            />
            <ellipse cx="0" cy="0" rx="42" ry="30" fill="#6B3F27" />
            <path d="M-30 -26 Q0 -64 30 -26 Q12 -38 0 -28 Q-12 -38 -30 -26Z" fill="#D6C2A8" />
            <circle cx="30" cy="-16" r="19" fill="#D8C2A4" />
            <path d="M42 -26 L72 -18 L42 -6 Z" fill="#F2B84B" />
            <circle cx="34" cy="-21" r="4" fill="#1E1B18" />
            <path
              d="M-36 8 Q-64 34 -86 28 M-28 14 Q-48 48 -74 52 M34 10 Q58 36 82 32"
              stroke="#F1F5F9"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path d="M-6 28 L6 62 L22 58 L14 22 Z" fill="#F2B84B" />
          </g>
          {[40, 110, 300, 360].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={30 + i * 18}
              r={i % 2 ? 2 : 1.5}
              fill="#FFFFFF"
              opacity="0.55"
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-900">
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="70" cy="45" r="34" fill="#60A5FA" opacity="0.2" />
        <circle cx="340" cy="180" r="46" fill="#818CF8" opacity="0.2" />
        <path
          d="M60 110 L140 110 M340 110 L260 110"
          stroke="#93C5FD"
          strokeWidth="6"
          opacity="0.55"
          strokeLinecap="round"
        />
        <path d="M120 110 L152 78 M120 110 L152 142" stroke="#93C5FD" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        <path d="M280 110 L248 78 M280 110 L248 142" stroke="#93C5FD" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
      </svg>
      <div className="relative flex items-center gap-2">
        <span className="text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_16px_rgba(15,23,42,0.5)]">
          C++
        </span>
      </div>
    </div>
  );
}