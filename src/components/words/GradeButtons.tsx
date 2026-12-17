import { GRADES } from '@/data/demo'
import { cn } from '@/lib/utils'
import type { Grade } from '@/store/words'

const LOOKS: Record<Grade, string> = {
  again: 'bg-coral-soft text-coral-ink hover:bg-coral/20 active:bg-coral/20',
  hard: 'bg-card-2 text-ink hover:bg-line active:bg-line',
  good: 'bg-green text-white hover:bg-green-ink active:bg-green-ink',
}

export function GradeButtons({ onGrade }: { onGrade: (grade: Grade) => void }) {
  return (
    <div role="group" aria-label="How well did you know it?" className="flex shrink-0 gap-2.5">
      {GRADES.map(({ id, label, when }) => (
        <button
          key={id}
          type="button"
          onClick={() => onGrade(id)}
          className={cn(
            'press flex h-16 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[20px]',
            LOOKS[id],
          )}
        >
          <b className="text-[15px]">{label}</b>
          <span className="text-[12px]">{when}</span>
        </button>
      ))}
    </div>
  )
}
