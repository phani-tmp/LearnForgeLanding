// Small shared SVG icon set so components stay readable.
export const Arrow = ({ className = 'btn-arrow' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowTiny = () => (
  <svg className="arrow-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const Play = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
)

export const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

// LearnForge mark: a document morphing into a film/play block.
export const BrandMark = () => (
  <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="bmDoc" x1="120" y1="70" x2="120" y2="450" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#7AA8FF" />
        <stop offset="1" stopColor="#3D78F5" />
      </linearGradient>
      <linearGradient id="bmFilm" x1="300" y1="210" x2="470" y2="470" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#2D6BF6" />
        <stop offset="1" stopColor="#1648C8" />
      </linearGradient>
      <linearGradient id="bmSwoosh" x1="250" y1="120" x2="330" y2="470" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#2F6CF6" />
        <stop offset="1" stopColor="#1C5BF0" />
      </linearGradient>
    </defs>
    <path d="M104 92c0-13.3 10.7-24 24-24h180l84 84v60c-46 6-86 34-108 74-18 33-22 74-12 112H128c-13.3 0-24-10.7-24-24V92Z" fill="#FFFFFF" stroke="url(#bmDoc)" strokeWidth="20" strokeLinejoin="round" />
    <path d="M308 68l84 84h-60c-13.3 0-24-10.7-24-24V68Z" fill="#3D78F5" />
    <rect x="150" y="158" width="150" height="20" rx="10" fill="#7AA8FF" />
    <rect x="150" y="206" width="180" height="20" rx="10" fill="#7AA8FF" />
    <rect x="150" y="254" width="120" height="20" rx="10" fill="#7AA8FF" />
    <path d="M330 150c14 70-30 110-86 150-44 31-70 64-74 116 60-86 150-92 196-150 26-33 30-78-36-116Z" fill="url(#bmSwoosh)" />
    <path d="M250 300c0-13.3 10.7-24 24-24h150c13.3 0 24 10.7 24 24v124c0 13.3-10.7 24-24 24H274c-13.3 0-24-10.7-24-24V300Z" fill="url(#bmFilm)" />
    <path d="M306 332l70 42-70 42v-84Z" fill="#FFFFFF" />
    <rect x="408" y="300" width="22" height="22" rx="5" fill="#FFFFFF" />
    <rect x="408" y="338" width="22" height="22" rx="5" fill="#FFFFFF" />
    <rect x="408" y="376" width="22" height="22" rx="5" fill="#FFFFFF" />
    <rect x="408" y="414" width="22" height="22" rx="5" fill="#FFFFFF" />
  </svg>
)

export const Upload = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 16V4M5 11l7-7 7 7M5 20h14" />
  </svg>
)
