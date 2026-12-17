import { useId } from 'react'
import { motion } from 'motion/react'
import { spring } from '@/lib/motion'

interface Props<T extends string> {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

export function Segmented<T extends string>({ label, options, value, onChange }: Props<T>) {
  const pillId = useId()
  return (
    <div role="group" aria-label={label} className="bg-card-2 inline-flex gap-0.5 rounded-full p-[3px]">
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className="hit text-ink hover:text-blue-h active:text-blue-h h-8 cursor-pointer rounded-full px-3.5 text-[13px] font-bold transition-colors"
          >
            {selected && (
              <motion.span
                layoutId={pillId}
                transition={spring}
                className="bg-card absolute inset-0 rounded-full shadow-[0_1px_2px_rgb(30_50_90/.15)]"
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
