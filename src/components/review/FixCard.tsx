import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Review } from '@/lib/tutor'
import { cn } from '@/lib/utils'

/** A correction to remember. Tap to see why. */
export function FixCard({ fix }: { fix: Review['fixes'][number] }) {
  const [open, setOpen] = useState(false)
  const whyId = useId()

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={whyId}
      onClick={() => setOpen(!open)}
      className="card hover:bg-soft active:bg-soft flex w-full cursor-pointer flex-col gap-2 px-4 py-3.5 text-left transition-colors"
    >
      <span className="flex w-full items-center justify-between">
        <span
          className={cn(
            'rounded-full px-2 py-[3px] text-[12px] font-bold',
            fix.kind === 'Grammar' ? 'bg-coral-soft text-coral-ink' : 'bg-blue-soft text-sky-ink',
          )}
        >
          {fix.kind}
        </span>
        <ChevronDown
          size={16}
          strokeWidth={1.8}
          aria-hidden="true"
          className={cn('transition-transform duration-250', open && 'rotate-180')}
        />
      </span>
      <span className="flex flex-wrap gap-x-2 text-[16px]">
        <span className="sr-only">Instead of</span>
        <del lang="es" className="text-tx-3 decoration-coral">
          {fix.wrong}
        </del>
        <span aria-hidden="true" className="text-tx-3">
          →
        </span>
        <span className="sr-only">say</span>
        <b lang="es" className="text-green">
          {fix.right}
        </b>
      </span>
      <span id={whyId} className={cn('text-tx-2 animate-fade text-[13.5px]', !open && 'hidden')}>
        {fix.why}
      </span>
    </button>
  )
}
