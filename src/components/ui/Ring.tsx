import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ease, RING_MS } from '@/lib/motion'

interface Props {
  /** 0 to 1 */
  value: number
  /** Read out with the percentage. Leave out when the same numbers are written beside the ring. */
  label?: string
  size?: number
  stroke?: number
  color?: string
  track?: string
  children?: ReactNode
}

export function Ring({ value, label, size = 74, stroke = 9, color = 'var(--coral)', track = 'var(--card-2)', children }: Props) {
  const still = useReducedMotion()
  const share = Math.min(1, Math.max(0, value))
  const radius = (size - stroke) / 2 - 1
  const length = 2 * Math.PI * radius
  const circle = { cx: size / 2, cy: size / 2, r: radius, fill: 'none', strokeWidth: stroke }
  const a11y = label ? { role: 'img', 'aria-label': `${label}: ${Math.round(share * 100)}%` } : { 'aria-hidden': true }

  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} {...a11y}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle {...circle} stroke={track} />
        {share > 0 && (
          <motion.circle
            {...circle}
            stroke={color}
            strokeLinecap="round"
            strokeDasharray={length}
            initial={still ? false : { strokeDashoffset: length }}
            animate={{ strokeDashoffset: length * (1 - share) }}
            transition={{ duration: still ? 0 : RING_MS / 1000, delay: still ? 0 : 0.2, ease }}
          />
        )}
      </svg>
      {children && <span className="relative">{children}</span>}
    </span>
  )
}
