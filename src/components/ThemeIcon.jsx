// Theme-based line icons for NTUIA pages.
// Stroke: deep navy (currentColor) with one saffron accent detail per icon.
// No emoji, no abbreviations — every icon is a real inline SVG drawing.

const paths = {
  exchange: (
    <>
      <path d="M4 7h13M13 3l4 4-4 4" />
      <path d="M20 17H7M11 13l-4 4 4 4" className="theme-icon__accent" />
    </>
  ),
  sim: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" className="theme-icon__accent" />
      <rect x="10" y="7" width="4" height="5" rx="1" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18" className="theme-icon__accent" />
      <path d="M7 15h4" />
    </>
  ),
  bike: (
    <>
      <circle cx="6" cy="17" r="3.5" />
      <circle cx="18" cy="17" r="3.5" />
      <path d="M6 17 10 9h5l3 8M10 9 8.5 6H6M15 9l-1.5-3H11" className="theme-icon__accent" />
    </>
  ),
  plane: (
    <>
      <path d="M3 11 21 4l-5 16-4-6-6 3 2-5-5-1Z" />
      <path d="m12 14 9-10" className="theme-icon__accent" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" className="theme-icon__accent" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="6" width="16" height="14" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" className="theme-icon__accent" />
      <path d="m9 16 2 2 4-4" />
    </>
  ),
  bag: (
    <>
      <rect x="5" y="8" width="14" height="12" rx="2" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" className="theme-icon__accent" />
      <path d="M5 13h14" />
    </>
  ),
  passport: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <circle cx="12" cy="10" r="3" className="theme-icon__accent" />
      <path d="M9 17h6" />
    </>
  ),
  stamp: (
    <>
      <path d="M12 4a3 3 0 0 1 3 3c0 2-1 3-1 5h-4c0-2-1-3-1-5a3 3 0 0 1 3-3Z" />
      <path d="M5 16h14M4 20h16" className="theme-icon__accent" />
    </>
  ),
  letter: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="m4 7 8 6 8-6" className="theme-icon__accent" />
    </>
  ),
  diploma: (
    <>
      <path d="M6 4h13v13H8a2 2 0 0 1-2-2V4Z" />
      <path d="M6 15a2 2 0 0 1 2 2" />
      <circle cx="15" cy="13" r="2" className="theme-icon__accent" />
      <path d="m14 15-1 4 2-1.5L17 19l-1-4" className="theme-icon__accent" />
    </>
  ),
  health: (
    <>
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
      <path d="M12 8v6M9 11h6" className="theme-icon__accent" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <circle cx="12" cy="14" r="3.5" className="theme-icon__accent" />
      <path d="M8 8l1.5-3h5L16 8" />
    </>
  ),
  money: (
    <>
      <rect x="3" y="7" width="18" height="11" rx="2" />
      <circle cx="12" cy="12.5" r="2.5" className="theme-icon__accent" />
      <path d="M6.5 10.5h.01M17.5 15h.01" />
    </>
  ),
  medicine: (
    <>
      <rect x="4" y="9" width="16" height="7" rx="3.5" transform="rotate(-35 12 12.5)" />
      <path d="m10 8 4 7" className="theme-icon__accent" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8Z" />
      <path d="M12 17v4" className="theme-icon__accent" />
    </>
  ),
  home: (
    <>
      <path d="m4 11 8-7 8 7" />
      <path d="M6 10v10h12V10" />
      <path d="M10 20v-5h4v5" className="theme-icon__accent" />
    </>
  ),
  bed: (
    <>
      <path d="M3 18v-8M3 14h18v4M3 16h18" />
      <path d="M6 14v-2h6v2" className="theme-icon__accent" />
      <path d="M21 14v-1a3 3 0 0 0-3-3h-6" />
    </>
  ),
  university: (
    <>
      <path d="m3 9 9-5 9 5" />
      <path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18" />
      <circle cx="12" cy="8" r="1" className="theme-icon__accent" />
    </>
  ),
  food: (
    <>
      <path d="M4 13h16a8 8 0 0 1-16 0Z" />
      <path d="M8 9c0-2 2-2 2-4M13 9c0-2 2-2 2-4" className="theme-icon__accent" />
      <path d="M8 21h8" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5" />
      <path d="M16 5.5a3.5 3.5 0 0 1 0 6M18.5 15c1.7.8 2.5 2.4 2.5 5" className="theme-icon__accent" />
    </>
  ),
  idcard: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8.5" cy="11" r="2" className="theme-icon__accent" />
      <path d="M5.5 16.5c.6-1.6 1.6-2.4 3-2.4s2.4.8 3 2.4M14.5 9.5H18M14.5 13H18" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11M7.5 11 12 15.5 16.5 11" className="theme-icon__accent" />
      <path d="M5 20h14" />
    </>
  ),
  bank: (
    <>
      <path d="m3 9 9-5 9 5H3Z" />
      <path d="M5 12v6M10 12v6M14 12v6M19 12v6M3 21h18" />
      <circle cx="12" cy="8" r="1" className="theme-icon__accent" />
    </>
  ),
  book: (
    <>
      <path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1V4Z" />
      <path d="M5 19a1 1 0 0 1 1-1h13" className="theme-icon__accent" />
      <path d="M9 8h6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 5.5V11c0 4.5 3 8 7 10 4-2 7-5.5 7-10V5.5L12 3Z" />
      <path d="m9 11.5 2 2 4-4.5" className="theme-icon__accent" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" className="theme-icon__accent" />
    </>
  ),
  jacket: (
    <>
      <path d="M9 4 4 7l2 4 2-1v10h8V10l2 1 2-4-5-3a3 3 0 0 1-6 0Z" />
      <path d="M12 7v13" className="theme-icon__accent" />
    </>
  ),
  spice: (
    <>
      <path d="M8 7h8M9 7V5h6v2l1 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9l1-3Z" />
      <path d="M8.5 14h7" className="theme-icon__accent" />
    </>
  ),
  bottle: (
    <>
      <path d="M10 3h4M11 3v4l-2 3v9a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-9l-2-3V3" />
      <path d="M9.5 14h5" className="theme-icon__accent" />
    </>
  ),
  utensils: (
    <>
      <path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 10v11" />
      <path d="M17 3c-1.8 2-2.5 4.5-2.5 7 0 1.7.8 2.5 2.5 2.5V21M17 3v9.5" className="theme-icon__accent" />
    </>
  ),
  umbrella: (
    <>
      <path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9Z" />
      <path d="M12 12v6a3 3 0 0 0 6 0" className="theme-icon__accent" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5A2.6 2.6 0 1 1 12 12.6V14" className="theme-icon__accent" />
      <path d="M12 17.2h.01" />
    </>
  ),
  checklist: (
    <>
      <rect x="6" y="4" width="13" height="17" rx="2" />
      <path d="m9 10 1.5 1.5L13.5 8M9 16l1.5 1.5L13.5 14" className="theme-icon__accent" />
      <path d="M15.5 10H17M15.5 16H17" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
      <path d="M8 12h2.5l1-2 1.5 3.5 1-1.5H16" className="theme-icon__accent" />
    </>
  ),
  hands: (
    <>
      <path d="M7 11.5 12 16l5-4.5" />
      <path d="M12 16v4" className="theme-icon__accent" />
      <path d="M5 4h4l3 3 3-3h4v7l-7 6-7-6V4Z" />
    </>
  ),
}

export default function ThemeIcon({ name, label, className = '' }) {
  const drawing = paths[name] || paths.question
  return (
    <svg
      className={`theme-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : 'true'}
      focusable="false"
    >
      {label ? <title>{label}</title> : null}
      {drawing}
    </svg>
  )
}
