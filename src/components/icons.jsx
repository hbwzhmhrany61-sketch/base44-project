const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Svg({ size = 18, children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...stroke}
      {...props}
    >
      {children}
    </svg>
  )
}

// `icon-arrow` lets the RTL stylesheet mirror the arrows (see base.css).
export const ArrowRight = (props) => (
  <Svg className="icon-arrow" {...props}>
    <path d="M4 12h15" />
    <path d="M13.5 6.5 19 12l-5.5 5.5" />
  </Svg>
)

export const ArrowLeft = (props) => (
  <Svg className="icon-arrow" {...props}>
    <path d="M20 12H5" />
    <path d="M10.5 6.5 5 12l5.5 5.5" />
  </Svg>
)

export const ArrowUpRight = (props) => (
  <Svg className="icon-arrow" {...props}>
    <path d="M7 17 17 7" />
    <path d="M8.5 7H17v8.5" />
  </Svg>
)

export const Phone = (props) => (
  <Svg {...props}>
    <path d="M6.4 3.5h2.2l1.5 3.7-1.9 1.4a11 11 0 0 0 5.2 5.2l1.4-1.9 3.7 1.5v2.2a2 2 0 0 1-2.2 2 16.5 16.5 0 0 1-14-14 2 2 0 0 1 2-2.1Z" />
  </Svg>
)

export const Mail = (props) => (
  <Svg {...props}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="m3.8 6.6 8.2 6 8.2-6" />
  </Svg>
)

export const Pin = (props) => (
  <Svg {...props}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </Svg>
)

export const Heart = ({ filled = false, ...props }) => (
  <Svg {...props} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3C19.5 15.4 12 20 12 20Z" />
  </Svg>
)

export const Search = (props) => (
  <Svg {...props}>
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="m15.5 15.5 4 4" />
  </Svg>
)

export const Bed = (props) => (
  <Svg {...props}>
    <path d="M3 18v-7.5h18V18" />
    <path d="M3 18h18" />
    <path d="M6.5 10.5V7h11v3.5" />
    <path d="M6.5 10.5v3" />
  </Svg>
)

export const Bath = (props) => (
  <Svg {...props}>
    <path d="M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3Z" />
    <path d="M6 12V6.8a2 2 0 0 1 3.4-1.4" />
    <path d="M7 19.5 6 21.5M17 19.5l1 2" />
  </Svg>
)

export const Area = (props) => (
  <Svg {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
    <path d="M8.5 3.5v3M15.5 3.5v3M3.5 8.5h3M3.5 15.5h3" />
  </Svg>
)

export const Check = (props) => (
  <Svg {...props}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </Svg>
)

export const Close = (props) => (
  <Svg {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
)

export const Expand = (props) => (
  <Svg {...props}>
    <path d="M9 4H4v5M15 4h5v5M15 20h5v-5M9 20H4v-5" />
  </Svg>
)

export const Calendar = (props) => (
  <Svg {...props}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Svg>
)

export const Diamond = (props) => (
  <Svg {...props}>
    <path d="m12 3 7 6.2-7 11.8L5 9.2 12 3Z" />
    <path d="M5 9.2h14M12 3v18" />
  </Svg>
)

export const Shield = (props) => (
  <Svg {...props}>
    <path d="M12 3.5 5 6v6c0 4.2 3 7.3 7 8.5 4-1.2 7-4.3 7-8.5V6l-7-2.5Z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </Svg>
)

export const Support = (props) => (
  <Svg {...props}>
    <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
    <rect x="2.8" y="13" width="3.6" height="6" rx="1.6" />
    <rect x="17.6" y="13" width="3.6" height="6" rx="1.6" />
    <path d="M19.5 19v.6a2.4 2.4 0 0 1-2.4 2.4H13" />
  </Svg>
)

export const Globe = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17" />
    <path d="M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5S14.4 18.2 12 20.5C9.6 18.2 8.4 15.3 8.4 12S9.6 5.8 12 3.5Z" />
  </Svg>
)

export const Compass = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.2 8.8-1.7 4.7-4.7 1.7 1.7-4.7 4.7-1.7Z" />
  </Svg>
)

export const Key = (props) => (
  <Svg {...props}>
    <circle cx="8.5" cy="8.5" r="4" />
    <path d="m11.4 11.4 8.1 8.1M16 15.5l-2 2M18.5 18l-2 2" />
  </Svg>
)

export const Instagram = (props) => (
  <Svg {...props}>
    <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.6" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </Svg>
)

export const Linkedin = (props) => (
  <Svg {...props}>
    <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="2.4" />
    <path d="M8 10.6V16M8 7.9v.1M12 16v-3.1a2.1 2.1 0 0 1 4.2 0V16" />
  </Svg>
)

export const Facebook = (props) => (
  <Svg {...props}>
    <path d="M14.8 8.2h2.2V5h-2.6a4 4 0 0 0-4 4v2H8.2v3.2h2.2V21h3.4v-6.8h2.4l.5-3.2h-2.9V9.2c0-.6.4-1 1-1Z" />
  </Svg>
)

export const XSocial = (props) => (
  <Svg {...props}>
    <path d="m5 5 14 14M19 5 5 19" />
  </Svg>
)

export const Building = (props) => (
  <Svg {...props}>
    <path d="M4 20V9l8-5 8 5v11" />
    <path d="M9.5 20v-6h5v6" />
    <path d="M4 20h16" />
  </Svg>
)

export const Layers = (props) => (
  <Svg {...props}>
    <path d="m12 3.5 8 4.2-8 4.3-8-4.3 8-4.2Z" />
    <path d="m4 12.2 8 4.3 8-4.3M4 16.6l8 4.3 8-4.3" />
  </Svg>
)

export const ICONS = {
  diamond: Diamond,
  shield: Shield,
  support: Support,
  globe: Globe,
  compass: Compass,
  key: Key,
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  x: XSocial,
}
