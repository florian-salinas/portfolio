import { motion, useScroll, useTransform } from 'motion/react'
import {
  AnimatedButterfly,
  Cloud,
  Daisy,
  GroovySpiral,
  Mushroom,
  Sun,
  TropicalLeaf,
  Wave,
} from './PsychedelicArt'

/** Full-page butterfly that flies across the viewport in an endless loop. */
export function FlyingButterfly() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-24 left-4 md:left-8 w-20 md:w-24 z-30 ps-fly"
    >
      <AnimatedButterfly />
    </div>
  )
}

/** Drifting cloud strip — three clouds at different depths and speeds. */
export function CloudStrip() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-10 z-0">
      <Cloud className="absolute top-0 left-[8%] w-32 md:w-40 ps-drift-l opacity-90" />
      <Cloud className="absolute top-24 left-[42%] w-24 md:w-32 ps-drift-r opacity-80" />
      <Cloud className="absolute top-6 right-[6%] w-28 md:w-36 ps-drift-l opacity-90" />
    </div>
  )
}

/** Horizon waves — stacked SVGs tiled horizontally, animated by CSS. */
export function WaveHorizon() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -bottom-2 h-28 overflow-hidden"
    >
      <div className="absolute inset-x-0 bottom-0 flex ps-wave-slow">
        <Wave className="w-[320px] h-16 flex-none" color="#6a4bbf" />
        <Wave className="w-[320px] h-16 flex-none" color="#6a4bbf" />
        <Wave className="w-[320px] h-16 flex-none" color="#6a4bbf" />
        <Wave className="w-[320px] h-16 flex-none" color="#6a4bbf" />
      </div>
      <div className="absolute inset-x-0 bottom-6 flex ps-wave">
        <Wave className="w-[320px] h-10 flex-none" color="#4fb8ad" />
        <Wave className="w-[320px] h-10 flex-none" color="#4fb8ad" />
        <Wave className="w-[320px] h-10 flex-none" color="#4fb8ad" />
        <Wave className="w-[320px] h-10 flex-none" color="#4fb8ad" />
      </div>
    </div>
  )
}

/** Scroll-tied spinning sun — rotation follows page scroll position. */
export function ScrollSun({
  className = '',
  size = 140,
  spinRatio = 0.4,
}: {
  className?: string
  size?: number
  spinRatio?: number
}) {
  const { scrollY } = useScroll()
  const rotate = useTransform(scrollY, (v) => `${v * spinRatio}deg`)
  return (
    <motion.div
      aria-hidden
      style={{ rotate, width: size, height: size }}
      className={className}
    >
      <Sun />
    </motion.div>
  )
}

/** Scroll-tied spinning groovy spiral. */
export function ScrollSpiral({
  className = '',
  size = 120,
  spinRatio = -0.5,
}: {
  className?: string
  size?: number
  spinRatio?: number
}) {
  const { scrollY } = useScroll()
  const rotate = useTransform(scrollY, (v) => `${v * spinRatio}deg`)
  return (
    <motion.div
      aria-hidden
      style={{ rotate, width: size, height: size }}
      className={className}
    >
      <GroovySpiral />
    </motion.div>
  )
}

/** A bobbing daisy — decorative inline bullet. */
export function BobbingDaisy({
  className = '',
  size = 32,
}: {
  className?: string
  size?: number
}) {
  return (
    <div
      aria-hidden
      className={`inline-block ps-bob ${className}`}
      style={{ width: size, height: size }}
    >
      <Daisy />
    </div>
  )
}

/** Pulsing mushroom — ornament for Projects / Experience. */
export function PulsingMushroom({
  className = '',
  size = 80,
}: {
  className?: string
  size?: number
}) {
  return (
    <div
      aria-hidden
      className={`ps-pulse-s ${className}`}
      style={{ width: size, height: size }}
    >
      <Mushroom />
    </div>
  )
}

/** Big leaf corner decorations. */
export function LeafTop() {
  return (
    <div aria-hidden className="pointer-events-none absolute -top-10 -right-10 md:-right-16 w-48 md:w-72 z-0">
      <TropicalLeaf className="rotate-12" />
    </div>
  )
}
export function LeafBottomLeft() {
  return (
    <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 w-48 md:w-72 z-0 -scale-x-100">
      <TropicalLeaf className="-rotate-12" />
    </div>
  )
}
