import { ArrowRight, Check, type LucideIcon } from 'lucide-react'
import { WithSpanish } from '@/components/app/WithSpanish'
import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/Card'
import { TUTOR, TUTOR_INSIGHTS } from '@/data/demo'
import { cn } from '@/lib/utils'

const MARKS: Record<string, { look: string; label: string; Icon?: LucideIcon }> = {
  watch: { look: 'bg-coral-soft text-coral-ink', label: 'Watch out' },
  good: { look: 'bg-green-soft text-green-ink', label: 'Going well', Icon: Check },
  next: { look: 'bg-blue-soft text-sky-ink', label: 'Next up', Icon: ArrowRight },
}

export function TutorNotes() {
  return (
    <Card className="flex flex-col gap-3 px-4.5 py-4">
      <div className="flex items-center gap-2.5">
        <Avatar initials={TUTOR.initials} tint={TUTOR.tint} size={36} />
        <div>
          <h2 className="text-[13.5px] font-bold">What {TUTOR.name} noticed this week</h2>
          <p className="text-tx-3 text-[12px]">From {TUTOR_INSIGHTS.from} conversations</p>
        </div>
      </div>
      <ul className="flex flex-col gap-3">
        {TUTOR_INSIGHTS.items.map(({ kind, title, detail }) => {
          const { look, label, Icon } = MARKS[kind]
          return (
            <li key={title} className="flex items-start gap-3">
              <span className={cn('grid size-[26px] shrink-0 place-items-center rounded-full text-[13px] font-extrabold', look)}>
                {Icon ? <Icon size={14} strokeWidth={2.4} aria-hidden="true" /> : <span aria-hidden="true">!</span>}
                <span className="sr-only">{label}</span>
              </span>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-[13.5px] font-bold">
                  <WithSpanish text={title} />
                </h3>
                <p className="text-tx-2 text-[12px]">
                  <WithSpanish text={detail} />
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
