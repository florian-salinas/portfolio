export function Scanlines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60]"
      style={{
        background:
          'repeating-linear-gradient(to bottom, transparent 0, transparent 2px, rgba(0,0,0,0.22) 2px, rgba(0,0,0,0.22) 3px)',
        mixBlendMode: 'multiply',
      }}
    />
  )
}

export function VignetteGrid() {
  return (
    <>
      {/* Yellow grid */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(252,238,9,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(252,238,9,0.09) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse at center, black 30%, transparent 85%)',
        }}
      />
      {/* Cyan glow top-left */}
      <div
        aria-hidden
        className="pointer-events-none fixed -top-40 -left-40 h-[36rem] w-[36rem] z-0 opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, var(--cp-cyan) 0%, transparent 70%)',
        }}
      />
    </>
  )
}
