import { site } from '@/lib/site'

export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="12" fill="#2D4A1E" />
        <path d="M32 10l6.2 13.6 14.8 1.6-11 10 3.1 14.6L32 42.4 18.9 49.8 22 35.2l-11-10 14.8-1.6z" fill="#C9A84C" />
      </svg>
      <span className="logo-text">
        {site.short} <span>Sites</span>
      </span>
    </span>
  )
}
