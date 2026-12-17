import { cn } from '@/lib/utils'

interface Props {
  initials: string
  /** Background colour from demo.ts */
  tint: string
  size?: number
  className?: string
}

/** Decorative: the person's name is always written next to it. */
export function Avatar({ initials, tint, size = 44, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn('display text-ink grid shrink-0 place-items-center rounded-full font-bold', className)}
      style={{ width: size, height: size, background: tint, fontSize: Math.round(size * 0.36) }}
    >
      {initials}
    </span>
  )
}
