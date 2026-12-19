import { Link } from 'react-router-dom'

export function BrandMark({ size = 30 }) {
  return (
    <svg
      className="brand__mark"
      width={size}
      height={size * 1.06}
      viewBox="0 0 32 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 30.2V13.6L16 4.2l12 9.4v16.6" />
      <path d="M11.2 30.2V18.4h9.6v11.8" />
      <path d="M2.4 30.2h27.2" />
      <path d="M16 4.2v3.4" />
    </svg>
  )
}

export default function Logo({ to = '/', large = false, dark = false }) {
  return (
    <Link
      to={to}
      className={`brand${large ? ' brand--lg' : ''}${dark ? ' brand--dark' : ''}`}
      aria-label="Horizon Properties — home"
    >
      <BrandMark size={large ? 36 : 28} />
      <span className="brand__text">
        <span className="brand__name">HORIZON</span>
        <span className="brand__sub">Properties</span>
      </span>
    </Link>
  )
}
