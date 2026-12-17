import { motion, useReducedMotion } from 'motion/react'
import { BAR_MS, ease } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface Props {
  /** 0 to 1 */
  value: number
  label: string
  color?: string
  height?: number
  className?: string
}

export function ProgressBar({ value, label, color = 'var(--blue)', height = 10, className }: Props) {
  const still = useReducedMotion()
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={cn('bg-card-2 overflow-hidden rounded-full', className)}
      style={{ height }}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={still ? false : { width: '0%' }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: still ? 0 : BAR_MS / 1000, ease }}
      />
    </div>
  )
}
