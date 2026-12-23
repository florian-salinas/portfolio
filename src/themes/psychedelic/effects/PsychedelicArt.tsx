import type { SVGProps } from 'react'

/**
 * Shared stroke style for every piece — thick black outlines, round joins
 * so corners don't look jagged at small sizes.
 */
const OUTLINE = {
  stroke: '#1a1a1a',
  strokeWidth: 3,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}

/** Yellow + pink butterfly with white dot accents. */
export function Butterfly(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      {/* body */}
      <ellipse cx="60" cy="50" rx="4" ry="22" fill="#1a1a1a" />
      {/* antennae */}
      <path d="M58 28 Q50 16 44 10" {...OUTLINE} fill="none" strokeWidth={2.5} />
      <path d="M62 28 Q70 16 76 10" {...OUTLINE} fill="none" strokeWidth={2.5} />
      <circle cx="44" cy="10" r="2" fill="#1a1a1a" />
      <circle cx="76" cy="10" r="2" fill="#1a1a1a" />

      {/* left wing upper */}
      <path d="M56 36 Q22 16 10 40 Q12 54 36 50 Q50 46 56 44 Z" fill="#ffd94c" {...OUTLINE} />
      {/* left wing lower */}
      <path d="M56 52 Q30 70 22 88 Q40 92 54 76 Q58 66 56 58 Z" fill="#e04f87" {...OUTLINE} />

      {/* right wing upper */}
      <path d="M64 36 Q98 16 110 40 Q108 54 84 50 Q70 46 64 44 Z" fill="#ffd94c" {...OUTLINE} />
      {/* right wing lower */}
      <path d="M64 52 Q90 70 98 88 Q80 92 66 76 Q62 66 64 58 Z" fill="#e04f87" {...OUTLINE} />

      {/* wing dots */}
      <circle cx="28" cy="34" r="2.5" fill="#fff" />
      <circle cx="40" cy="42" r="2.5" fill="#fff" />
      <circle cx="92" cy="34" r="2.5" fill="#fff" />
      <circle cx="80" cy="42" r="2.5" fill="#fff" />
      <circle cx="34" cy="76" r="2" fill="#fff" />
      <circle cx="86" cy="76" r="2" fill="#fff" />
    </svg>
  )
}

/** A moving cluster — full butterfly with independent wing flap group. */
export function AnimatedButterfly(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <ellipse cx="60" cy="50" rx="4" ry="22" fill="#1a1a1a" />
      <path d="M58 28 Q50 16 44 10" {...OUTLINE} fill="none" strokeWidth={2.5} />
      <path d="M62 28 Q70 16 76 10" {...OUTLINE} fill="none" strokeWidth={2.5} />
      <circle cx="44" cy="10" r="2" fill="#1a1a1a" />
      <circle cx="76" cy="10" r="2" fill="#1a1a1a" />
      <g className="ps-flap" style={{ transformOrigin: '60px 50px' }}>
        <path d="M56 36 Q22 16 10 40 Q12 54 36 50 Q50 46 56 44 Z" fill="#ffd94c" {...OUTLINE} />
        <path d="M56 52 Q30 70 22 88 Q40 92 54 76 Q58 66 56 58 Z" fill="#e04f87" {...OUTLINE} />
        <path d="M64 36 Q98 16 110 40 Q108 54 84 50 Q70 46 64 44 Z" fill="#ffd94c" {...OUTLINE} />
        <path d="M64 52 Q90 70 98 88 Q80 92 66 76 Q62 66 64 58 Z" fill="#e04f87" {...OUTLINE} />
        <circle cx="28" cy="34" r="2.5" fill="#fff" />
        <circle cx="40" cy="42" r="2.5" fill="#fff" />
        <circle cx="92" cy="34" r="2.5" fill="#fff" />
        <circle cx="80" cy="42" r="2.5" fill="#fff" />
      </g>
    </svg>
  )
}

/** Sun with rays — animated separately via parent class. */
export function Sun(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden {...props}>
      {/* outer glow ring */}
      <circle cx="100" cy="100" r="88" fill="#ffd94c" {...OUTLINE} />
      {/* inner sun */}
      <circle cx="100" cy="100" r="58" fill="#f36b3e" {...OUTLINE} />
      {/* rays */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x1 = 100 + Math.cos(angle) * 88
        const y1 = 100 + Math.sin(angle) * 88
        const x2 = 100 + Math.cos(angle) * 100
        const y2 = 100 + Math.sin(angle) * 100
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#1a1a1a"
            strokeWidth={5}
            strokeLinecap="round"
          />
        )
      })}
    </svg>
  )
}

/** A cartoon cloud. */
export function Cloud(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 100" aria-hidden {...props}>
      <path
        d="M30 70 Q18 70 18 56 Q18 44 32 44 Q34 28 54 28 Q66 18 84 24 Q94 10 112 18 Q132 10 142 28 Q164 26 170 44 Q186 44 186 60 Q186 72 170 72 L34 72 Z"
        fill="#ffffff"
        {...OUTLINE}
      />
    </svg>
  )
}

/** Horizontal wave strip — tile to fill the width. */
export function Wave(props: SVGProps<SVGSVGElement> & { color?: string }) {
  const { color = '#6a4bbf', ...rest } = props
  return (
    <svg viewBox="0 0 320 40" aria-hidden preserveAspectRatio="none" {...rest}>
      <path
        d="M0 24 Q20 8, 40 24 T80 24 T120 24 T160 24 T200 24 T240 24 T280 24 T320 24 L320 40 L0 40 Z"
        fill={color}
        {...OUTLINE}
      />
    </svg>
  )
}

/** Palm tree — curved trunk, leafy crown, coconuts. */
export function PalmTree(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 160 240" aria-hidden {...props}>
      {/* trunk */}
      <path
        d="M78 230 Q68 180 74 130 Q78 90 90 60 L100 68 Q92 100 90 130 Q86 180 90 230 Z"
        fill="#8b5a2b"
        {...OUTLINE}
      />
      {/* trunk rings */}
      <path d="M80 210 Q84 208 88 210" {...OUTLINE} fill="none" strokeWidth={2} />
      <path d="M78 180 Q82 178 88 180" {...OUTLINE} fill="none" strokeWidth={2} />
      <path d="M78 150 Q82 148 88 150" {...OUTLINE} fill="none" strokeWidth={2} />
      <path d="M80 120 Q84 118 88 120" {...OUTLINE} fill="none" strokeWidth={2} />

      {/* fronds */}
      <path d="M94 60 Q130 20 158 40 Q134 50 96 68 Z" fill="#4caf50" {...OUTLINE} />
      <path d="M90 56 Q66 10 20 32 Q62 40 90 66 Z" fill="#4caf50" {...OUTLINE} />
      <path d="M90 52 Q100 6 72 2 Q74 30 94 60 Z" fill="#4caf50" {...OUTLINE} />
      <path d="M96 60 Q146 70 140 100 Q114 78 100 68 Z" fill="#4caf50" {...OUTLINE} />
      <path d="M90 60 Q40 72 46 102 Q74 80 88 68 Z" fill="#4caf50" {...OUTLINE} />

      {/* coconuts */}
      <circle cx="96" cy="70" r="6" fill="#4a2a0f" {...OUTLINE} strokeWidth={2.5} />
      <circle cx="84" cy="72" r="5" fill="#4a2a0f" {...OUTLINE} strokeWidth={2.5} />
    </svg>
  )
}

/** Mountain with inner smaller mountain + optional sun behind. */
export function Mountain(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 280 180" aria-hidden {...props}>
      {/* back mountain */}
      <path
        d="M0 180 Q40 120 80 100 Q120 60 160 100 Q210 50 240 100 Q260 130 280 180 Z"
        fill="#1a1a1a"
        {...OUTLINE}
      />
      {/* snow caps */}
      <path d="M72 108 Q80 100 90 108 Q82 112 72 108 Z" fill="#fff" {...OUTLINE} strokeWidth={2} />
      <path d="M156 102 Q164 94 174 102 Q166 106 156 102 Z" fill="#fff" {...OUTLINE} strokeWidth={2} />
    </svg>
  )
}

/** Daisy flower — simple petals + yellow center. */
export function Daisy(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        const cx = 50 + Math.cos(angle) * 22
        const cy = 50 + Math.sin(angle) * 22
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="14"
            ry="9"
            fill="#ffffff"
            {...OUTLINE}
            transform={`rotate(${i * 45} ${cx} ${cy})`}
          />
        )
      })}
      <circle cx="50" cy="50" r="12" fill="#ffd94c" {...OUTLINE} />
    </svg>
  )
}

/** Mushroom — red cap with white dots, cream stem. */
export function Mushroom(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 140" aria-hidden {...props}>
      {/* stem */}
      <path d="M44 128 Q40 100 44 80 L76 80 Q80 100 76 128 Z" fill="#fff6d6" {...OUTLINE} />
      {/* cap */}
      <path d="M14 82 Q14 36 60 20 Q106 36 106 82 Q80 72 60 72 Q40 72 14 82 Z" fill="#e04f87" {...OUTLINE} />
      {/* dots */}
      <circle cx="40" cy="56" r="6" fill="#fff" {...OUTLINE} strokeWidth={2} />
      <circle cx="62" cy="42" r="8" fill="#fff" {...OUTLINE} strokeWidth={2} />
      <circle cx="84" cy="56" r="5" fill="#fff" {...OUTLINE} strokeWidth={2} />
      <circle cx="54" cy="68" r="4" fill="#fff" {...OUTLINE} strokeWidth={2} />
      {/* gills */}
      <path d="M50 80 L52 90 M58 80 L58 92 M66 80 L68 90 M74 80 L74 90" {...OUTLINE} strokeWidth={1.5} fill="none" />
    </svg>
  )
}

/** Groovy spiral — layered concentric rings in alternating colours. */
export function GroovySpiral(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden {...props}>
      <circle cx="100" cy="100" r="94" fill="#ffd94c" {...OUTLINE} />
      <circle cx="100" cy="100" r="78" fill="#f36b3e" {...OUTLINE} />
      <circle cx="100" cy="100" r="62" fill="#e04f87" {...OUTLINE} />
      <circle cx="100" cy="100" r="46" fill="#6a4bbf" {...OUTLINE} />
      <circle cx="100" cy="100" r="30" fill="#4fb8ad" {...OUTLINE} />
      <circle cx="100" cy="100" r="14" fill="#ffffff" {...OUTLINE} />
    </svg>
  )
}

/** Octopus tentacle — curling with suckers. Flip horizontally in CSS. */
export function Tentacle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 220" aria-hidden {...props}>
      <path
        d="M60 220 Q10 180 40 130 Q90 80 50 30 Q40 10 80 10 Q100 10 92 30 Q66 70 80 110 Q110 160 60 220 Z"
        fill="#ffd94c"
        {...OUTLINE}
      />
      {/* suckers */}
      <circle cx="54" cy="200" r="5" fill="#f36b3e" {...OUTLINE} strokeWidth={2} />
      <circle cx="44" cy="178" r="5" fill="#f36b3e" {...OUTLINE} strokeWidth={2} />
      <circle cx="38" cy="156" r="5" fill="#f36b3e" {...OUTLINE} strokeWidth={2} />
      <circle cx="48" cy="130" r="5" fill="#f36b3e" {...OUTLINE} strokeWidth={2} />
      <circle cx="64" cy="108" r="5" fill="#f36b3e" {...OUTLINE} strokeWidth={2} />
      <circle cx="68" cy="82" r="5" fill="#f36b3e" {...OUTLINE} strokeWidth={2} />
      <circle cx="60" cy="56" r="5" fill="#f36b3e" {...OUTLINE} strokeWidth={2} />
    </svg>
  )
}

/** Big leafy tropical leaf — for corners. */
export function TropicalLeaf(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 180" aria-hidden {...props}>
      <path
        d="M20 160 Q10 120 30 80 Q60 20 140 20 Q180 24 190 60 Q196 100 170 130 Q140 160 100 170 Q60 180 20 160 Z"
        fill="#4caf50"
        {...OUTLINE}
      />
      {/* veins */}
      <path d="M30 120 Q80 80 180 40" {...OUTLINE} strokeWidth={2.5} fill="none" />
      <path d="M50 150 Q90 110 160 100" {...OUTLINE} strokeWidth={2} fill="none" />
      <path d="M40 90 Q80 60 150 30" {...OUTLINE} strokeWidth={2} fill="none" />
    </svg>
  )
}
