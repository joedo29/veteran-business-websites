// Dogtag Sites logo (concept B, "The Stamped Tag"), compact version for the header and footer:
// a steel dog tag on a short ball chain, with the name in stamped monospace letters.
export function TagMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 44" aria-hidden="true">
      <defs>
        <linearGradient id="dt-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F1EEE6" />
          <stop offset=".5" stopColor="#C9C4B5" />
          <stop offset="1" stopColor="#E6E1D4" />
        </linearGradient>
      </defs>
      <g transform="rotate(-8 30 24)">
        <rect x="12" y="8" width="38" height="30" rx="10" fill="url(#dt-steel)" stroke="#8d897e" strokeWidth="1.5" />
        <rect x="15" y="11" width="32" height="24" rx="7.5" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" />
        <circle cx="19" cy="23" r="2.6" fill="#1A1F14" stroke="#8d897e" strokeWidth="1" />
        <path d="M24 18.5h12M24 23h16M24 27.5h9" stroke="#2D4A1E" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M43.2 25.6l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" fill="#C9A84C" />
      </g>
      <g fill="#9a968b">
        <circle cx="3" cy="9" r="1.9" /><circle cx="7.4" cy="11.6" r="1.9" /><circle cx="11.4" cy="14.6" r="1.9" /><circle cx="15" cy="18" r="1.9" /><circle cx="18" cy="21.6" r="1.7" />
      </g>
    </svg>
  )
}

export default function Logo() {
  return (
    <span className="logo">
      <TagMark className="logo-mark" />
      <span className="logo-text">
        DOGTAG<span>SITES</span>
      </span>
    </span>
  )
}
