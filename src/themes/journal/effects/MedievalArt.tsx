import type { SVGProps } from 'react'

/** Chess-knight-style helm silhouette */
export function KnightHelm(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 140" aria-hidden fill="currentColor" {...props}>
      <path d="M60 10 C40 12, 28 30, 26 48 L22 60 C20 68, 25 74, 30 78 L30 90 L38 90 L42 100 L30 100 L30 110 L36 112 L36 122 L22 128 L22 136 L98 136 L98 128 L84 122 L84 112 L90 110 L90 100 L78 100 L82 90 L90 90 L90 78 C95 74, 100 68, 98 60 L94 48 C92 30, 80 12, 60 10 Z M46 44 L58 44 L58 56 L46 56 Z M52 66 L80 66 L80 74 L52 74 Z" />
      <path d="M62 24 L68 24 L72 6 L58 6 Z" opacity="0.9" />
    </svg>
  )
}

/** Crossed swords */
export function CrossedSwords(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden fill="currentColor" {...props}>
      <g transform="rotate(45 60 60)">
        <rect x="56" y="6" width="8" height="78" />
        <polygon points="56,84 60,96 64,84" />
        <rect x="44" y="82" width="32" height="6" />
        <rect x="58" y="86" width="4" height="22" />
        <circle cx="60" cy="112" r="5" />
      </g>
      <g transform="rotate(-45 60 60)">
        <rect x="56" y="6" width="8" height="78" />
        <polygon points="56,84 60,96 64,84" />
        <rect x="44" y="82" width="32" height="6" />
        <rect x="58" y="86" width="4" height="22" />
        <circle cx="60" cy="112" r="5" />
      </g>
    </svg>
  )
}

/** Dragon silhouette (compact heraldic form) */
export function Dragon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 160 110" aria-hidden fill="currentColor" {...props}>
      <path d="M20 70 C30 50, 55 40, 75 48 C85 30, 100 24, 115 28 L128 18 L124 32 L138 32 L128 42 C138 48, 142 60, 136 70 L148 76 L136 80 C132 88, 122 92, 112 90 L108 100 L100 92 C90 94, 80 92, 72 86 C58 94, 40 94, 30 86 Z M112 44 C116 44, 118 46, 118 50 C118 54, 116 56, 112 56 C108 56, 106 54, 106 50 C106 46, 108 44, 112 44 Z" />
      <path d="M118 48 L120 46 L124 50 L122 52 Z" fill="var(--jl-paper)" />
    </svg>
  )
}

/** Castle tower + battlement */
export function Castle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 160 120" aria-hidden fill="currentColor" {...props}>
      <rect x="20" y="32" width="12" height="70" />
      <rect x="40" y="32" width="12" height="70" />
      <rect x="60" y="20" width="14" height="82" />
      <rect x="86" y="20" width="14" height="82" />
      <rect x="108" y="32" width="12" height="70" />
      <rect x="128" y="32" width="12" height="70" />
      {/* battlements */}
      <rect x="18" y="26" width="4" height="8" />
      <rect x="26" y="26" width="4" height="8" />
      <rect x="38" y="26" width="4" height="8" />
      <rect x="46" y="26" width="4" height="8" />
      <rect x="58" y="14" width="4" height="8" />
      <rect x="66" y="14" width="4" height="8" />
      <rect x="84" y="14" width="4" height="8" />
      <rect x="92" y="14" width="4" height="8" />
      <rect x="106" y="26" width="4" height="8" />
      <rect x="114" y="26" width="4" height="8" />
      <rect x="126" y="26" width="4" height="8" />
      <rect x="134" y="26" width="4" height="8" />
      {/* gate */}
      <path d="M68 102 L68 76 Q80 64 92 76 L92 102 Z" fill="var(--jl-paper)" />
      <path d="M68 76 Q80 64 92 76 L92 102 L68 102 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      {/* banners */}
      <path d="M66 14 L68 14 L68 4 L66 10 Z" />
      <path d="M90 14 L92 14 L92 4 L90 10 Z" />
      {/* ground */}
      <rect x="10" y="102" width="140" height="2" />
    </svg>
  )
}

/** Battle axe */
export function Axe(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 120" aria-hidden fill="currentColor" {...props}>
      <rect x="37" y="30" width="6" height="88" />
      <path d="M44 20 L44 50 L72 50 C70 42, 68 32, 60 20 Z" />
      <path d="M36 20 L36 50 L8 50 C10 42, 12 32, 20 20 Z" />
      <circle cx="40" cy="14" r="4" />
    </svg>
  )
}

/** Geometric fleur-de-lys / cross — used as a small ornament */
export function Fleur(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden fill="currentColor" {...props}>
      <path d="M30 4 L34 24 L54 28 L34 32 L30 54 L26 32 L6 28 L26 24 Z" />
      <circle cx="30" cy="28" r="4" />
    </svg>
  )
}
