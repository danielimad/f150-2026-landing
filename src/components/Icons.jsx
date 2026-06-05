// Lightweight inline SVG icons. Each accepts a className for sizing/color.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
}

export function BoltIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  )
}

export function TowIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M3 17h11v-5H3z" />
      <path d="M14 14h4l3 3v0a0 0 0 0 1 0 0h-7" />
      <circle cx="7" cy="18.5" r="1.6" />
      <circle cx="17.5" cy="18.5" r="1.6" />
      <path d="M3 12V8h6l3 4" />
    </svg>
  )
}

export function GaugeIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 13.5 16 9" />
      <circle cx="12" cy="13" r="0.6" fill="currentColor" />
      <path d="M4 18a8 8 0 1 1 16 0" />
      <path d="M4 18h16" />
    </svg>
  )
}

export function ScreenIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M9 20h6M12 16v4" />
      <path d="M7 8h6M7 11h4" />
    </svg>
  )
}

export function ShieldIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3 5 6v5c0 4.4 3 8 7 10 4-2 7-5.6 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function LeafIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M5 19c0-8 6-13 14-13 0 8-5 14-13 14a8 8 0 0 1-1 0Z" />
      <path d="M5 19c2-5 5-7 9-8" />
    </svg>
  )
}

export function WrenchIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M15 5a4 4 0 0 0-5.2 5.2L4 16v4h4l5.8-5.8A4 4 0 0 0 19 9l-2.5 2.5L14 9l2.5-2.5A4 4 0 0 0 15 5Z" />
    </svg>
  )
}

export function CompassIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  )
}

export function ArrowRight({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function CheckIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="m5 12 4 4 10-10" />
    </svg>
  )
}

export function MenuIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
