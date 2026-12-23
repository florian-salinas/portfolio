import { useTranslation } from 'react-i18next'

type Props = { size?: number; className?: string }

/**
 * Rotating circular stamp. Serves as the hero-corner badge or a floating
 * "status" marker. The text repeats twice around the circle so it reads
 * continuously regardless of rotation phase.
 */
export function HireStamp({ size = 140, className = '' }: Props) {
  const { t } = useTranslation()
  const text = t('journal.stamp')

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="jl-stamp jl-art"
        aria-hidden
      >
        <defs>
          <path
            id="jl-stamp-path"
            d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
          />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
        <circle
          cx="100"
          cy="100"
          r="56"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
        <text
          fontFamily="var(--font-mono-active)"
          fontSize="13"
          letterSpacing="4"
          fill="currentColor"
          textLength="452"
          lengthAdjust="spacing"
        >
          <textPath href="#jl-stamp-path" startOffset="0">
            {`${text} · ${text} · `}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="jl-serif font-bold tracking-tight text-sm uppercase">
          {t('journal.stamp_short')}
        </span>
      </div>
    </div>
  )
}
