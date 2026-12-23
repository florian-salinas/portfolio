import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

export function HudTag({
  children,
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span {...rest} className={cn('cp-tag', className)}>
      {children}
    </span>
  )
}
