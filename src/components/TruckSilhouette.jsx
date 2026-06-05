// A stylized side-profile of a pickup truck rendered entirely in SVG so the
// hero has bold imagery with zero external image dependencies.
export default function TruckSilhouette({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 360"
      role="img"
      aria-label="2026 Ford F-150 side profile"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b3641" />
          <stop offset="55%" stopColor="#1a222b" />
          <stop offset="100%" stopColor="#0d131a" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4aa3ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1f7fe6" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="rim" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3a4856" />
          <stop offset="70%" stopColor="#1d252e" />
          <stop offset="100%" stopColor="#0a0e14" />
        </radialGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1f7fe6" stopOpacity="0" />
          <stop offset="50%" stopColor="#1f7fe6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#1f7fe6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Glow under the truck */}
      <rect x="60" y="300" width="780" height="3" fill="url(#ground)" />
      <ellipse cx="450" cy="305" rx="360" ry="22" fill="#1f7fe6" opacity="0.08" />

      {/* Body */}
      <path
        d="M70 250
           L70 210
           Q70 198 84 196
           L150 190
           L210 140
           Q220 128 240 128
           L470 128
           Q486 128 494 140
           L540 192
           L820 210
           Q840 213 840 232
           L840 250
           Q840 258 832 258
           L795 258
           Q792 224 760 224
           Q728 224 725 258
           L300 258
           Q297 224 265 224
           Q233 224 230 258
           L78 258
           Q70 258 70 250 Z"
        fill="url(#body)"
        stroke="#3a4856"
        strokeWidth="1.5"
      />

      {/* Cab glass */}
      <path
        d="M236 138 L300 138 L300 184 L210 184 Z"
        fill="url(#glass)"
      />
      <path
        d="M316 138 L462 138 Q474 138 480 148 L516 184 L316 184 Z"
        fill="url(#glass)"
      />
      <line x1="308" y1="136" x2="308" y2="184" stroke="#0a0e14" strokeWidth="6" />

      {/* Bed line / character crease */}
      <line x1="548" y1="196" x2="822" y2="212" stroke="#4aa3ff" strokeWidth="2" opacity="0.5" />
      <line x1="80" y1="222" x2="824" y2="222" stroke="#0a0e14" strokeWidth="2" opacity="0.6" />

      {/* Grille hint + headlight */}
      <rect x="824" y="216" width="14" height="20" rx="3" fill="#4aa3ff" opacity="0.85" />
      <rect x="70" y="206" width="10" height="14" rx="2" fill="#e2e7ec" opacity="0.5" />

      {/* Door handles */}
      <rect x="250" y="200" width="26" height="5" rx="2.5" fill="#0a0e14" />
      <rect x="380" y="200" width="26" height="5" rx="2.5" fill="#0a0e14" />

      {/* Wheels */}
      {[265, 760].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="258" r="44" fill="#0a0e14" />
          <circle cx={cx} cy="258" r="43" fill="none" stroke="#2b3641" strokeWidth="2" />
          <circle cx={cx} cy="258" r="26" fill="url(#rim)" stroke="#4c5d6e" strokeWidth="1.5" />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i * 60 * Math.PI) / 180
            return (
              <line
                key={i}
                x1={cx}
                y1="258"
                x2={cx + Math.cos(a) * 24}
                y2={258 + Math.sin(a) * 24}
                stroke="#0a0e14"
                strokeWidth="4"
              />
            )
          })}
          <circle cx={cx} cy="258" r="5" fill="#4aa3ff" />
        </g>
      ))}
    </svg>
  )
}
