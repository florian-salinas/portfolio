import { cn } from '@/lib/utils'
import { HudTag } from './HudTag'
import { GlitchText } from './GlitchText'

type Props = {
  tag: string
  title: string
  id?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  tag,
  title,
  id,
  align = 'left',
  className,
}: Props) {
  return (
    <div
      id={id}
      className={cn(
        'mb-10 flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <HudTag>{tag}</HudTag>
      <h2 className="cp-heading text-5xl md:text-7xl text-cp-yellow">
        <GlitchText>{title}</GlitchText>
      </h2>
      <div className="cp-divider w-24" />
    </div>
  )
}
