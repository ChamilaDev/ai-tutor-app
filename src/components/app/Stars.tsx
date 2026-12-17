import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  /** How many of the 3 stars were earned */
  earned?: number
  /** sm and md: a still row. lg: pops in, middle star bigger and higher. */
  size?: 'sm' | 'md' | 'lg'
}

export function Stars({ earned = 3, size = 'sm' }: Props) {
  const big = size === 'lg'
  return (
    <span role="img" aria-label={`${earned} of 3 stars`} className={cn('inline-flex items-center', big ? 'gap-1.5' : 'gap-0.5')}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn(i < earned ? 'text-[#e0a100]' : 'text-line-2', big && 'animate-star', big && i === 1 && '-translate-y-2.5')}
          style={big ? { animationDelay: `${0.1 + i * 0.2}s` } : undefined}
        >
          <Star size={big ? (i === 1 ? 48 : 40) : size === 'md' ? 20 : 12} fill="currentColor" strokeWidth={0} />
        </span>
      ))}
    </span>
  )
}
