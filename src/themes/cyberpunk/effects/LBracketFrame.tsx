import { cn } from '@/lib/utils'
import type { HTMLAttributes, ReactNode } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  variant?: 'yellow' | 'muted'
}

export function LBracketFrame({
  children,
  className,
  variant = 'yellow',
  ...rest
}: Props) {
  const color =
    variant === 'yellow' ? 'before:border-cp-yellow after:border-cp-yellow'
      : 'before:border-muted-foreground after:border-muted-foreground'
  return (
    <div
      {...rest}
      className={cn(
        'relative',
        // top-left bracket
        'before:content-[""] before:absolute before:top-0 before:left-0 before:w-6 before:h-6 before:border-t-2 before:border-l-2',
        // bottom-right bracket
        'after:content-[""] after:absolute after:bottom-0 after:right-0 after:w-6 after:h-6 after:border-b-2 after:border-r-2',
        color,
        className,
      )}
    >
      {children}
    </div>
  )
}
