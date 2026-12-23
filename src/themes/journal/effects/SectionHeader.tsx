import type { ReactNode } from 'react'

type Props = {
  number: string
  title: string
  italic?: string
  id?: string
  children?: ReactNode
}

/**
 * Editorial section header: hand-numbered `01` on top, display serif title
 * below, optional italic descriptor.
 */
export function SectionHeader({ number, title, italic, id, children }: Props) {
  return (
    <header id={id} className="flex flex-col gap-3 mb-8">
      <div className="jl-section-number">{number}</div>
      <h2 className="jl-display text-5xl md:text-7xl text-jl-ink">{title}</h2>
      {italic && <div className="jl-italic text-lg md:text-xl">{italic}</div>}
      {children}
    </header>
  )
}
