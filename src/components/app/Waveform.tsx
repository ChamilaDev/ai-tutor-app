import { cn } from '@/lib/utils'

const HEIGHTS = [10, 18, 26, 14, 22, 8, 20, 26, 12, 18, 24, 10]
const TALLEST = 26

interface Props {
  bars?: number
  /** Height of the tallest bar */
  height?: number
  className?: string
}

/** Takes the text colour. With reduced motion the bars simply stand still at their full heights. */
export function Waveform({ bars = 12, height = TALLEST, className }: Props) {
  return (
    <span aria-hidden="true" className={cn('inline-flex items-center gap-[3px]', className)} style={{ height }}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="animate-wave w-1 rounded-full bg-current"
          style={{ height: (HEIGHTS[i % HEIGHTS.length] / TALLEST) * height, animationDelay: `${(i * 0.07).toFixed(2)}s` }}
        />
      ))}
    </span>
  )
}
