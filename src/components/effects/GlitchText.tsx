import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

type GlitchTextProps = HTMLAttributes<HTMLSpanElement> & {
  children: string
}

export function GlitchText({ children, className, ...rest }: GlitchTextProps) {
  return (
    <span {...rest} data-text={children} className={cn('cp-glitch', className)}>
      {children}
    </span>
  )
}
