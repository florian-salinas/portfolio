import { useEffect, useRef } from 'react'
import { mountMorphButton } from './morph-orb'
import { THEMES } from '@/theme/themes'
import { useTheme } from '@/theme/useTheme'
import './ThemeMorphButton.css'

type Props = { speed?: number; className?: string }

/**
 * The fixed-position morph button. Reads the current theme from
 * ThemeProvider, computes the next theme by cycling through THEMES in
 * order, and triggers the WebGL morph+flash transition on click. The theme
 * swap fires under the flash (during `onSwap`) so re-render is hidden.
 */
export function ThemeMorphButton({ speed = 1, className = '' }: Props) {
  const slot = useRef<HTMLCanvasElement>(null)
  const orb = useRef<ReturnType<typeof mountMorphButton> | null>(null)
  const { themeId, setThemeId } = useTheme()

  const currentIndex = Math.max(
    0,
    THEMES.findIndex((t) => t.id === themeId),
  )
  const current = THEMES[currentIndex]
  const next = THEMES[(currentIndex + 1) % THEMES.length]

  // Mount the WebGL instance once; we remount if the current palette changes
  // (e.g. the theme changed programmatically from outside the button).
  useEffect(() => {
    if (!slot.current) return
    const instance = mountMorphButton(slot.current, current.orb)
    orb.current = instance
    return () => instance.destroy()
  }, [current.orb])

  const handleClick = () => {
    if (!orb.current) return
    orb.current.play(
      next.orb,
      () => {
        setThemeId(next.id)
      },
      speed,
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Switch to ${next.label} theme`}
      className={`theme-morph ${className}`}
    >
      <canvas ref={slot} aria-hidden />
    </button>
  )
}
