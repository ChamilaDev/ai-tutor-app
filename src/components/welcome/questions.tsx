import { Check, Clock } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { DAILY_GOALS, LANGUAGES, LEVELS, REASONS } from '@/data/demo'
import { cn } from '@/lib/utils'
import type { Onboarding } from '@/store/app'

export interface QuestionProps {
  answers: Onboarding
  onChange: (answers: Partial<Onboarding>) => void
}

export function LanguageQuestion({ answers, onChange }: QuestionProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {LANGUAGES.map(({ name, code, hello, note, tint }) => {
        const on = code === answers.language
        return (
          <button
            key={code}
            type="button"
            aria-pressed={on}
            onClick={() => onChange({ language: code })}
            className={cn(
              'press bg-card active:bg-soft flex cursor-pointer items-center gap-3.5 rounded-[20px] px-4 py-3.5 text-left',
              on
                ? 'shadow-[inset_0_0_0_2px_var(--blue)]'
                : 'shadow-[inset_0_0_0_1.5px_var(--line)] hover:shadow-[inset_0_0_0_1.5px_var(--line-2)]',
            )}
          >
            <span lang={code}>
              <Avatar initials={hello} tint={tint} size={46} className="text-[15px]!" />
            </span>
            <span className="flex flex-1 flex-col">
              <b>{name}</b>
              <span className="text-tx-3 text-[12px]">{note}</span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'grid size-6 place-items-center rounded-full transition-colors',
                on ? 'bg-blue text-white' : 'text-transparent shadow-[inset_0_0_0_1.5px_var(--line-2)]',
              )}
            >
              <Check size={14} strokeWidth={2.2} />
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function ReasonQuestion({ answers, onChange }: QuestionProps) {
  const { reasons } = answers
  return (
    <div className="flex flex-wrap gap-2.5">
      {REASONS.map((reason) => {
        const on = reasons.includes(reason)
        return (
          <Chip
            key={reason}
            selected={on}
            onClick={() => onChange({ reasons: on ? reasons.filter((r) => r !== reason) : [...reasons, reason] })}
          >
            {reason}
          </Chip>
        )
      })}
    </div>
  )
}

export function LevelQuestion({ answers, onChange }: QuestionProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {LEVELS.map(({ title, sample, bars }, i) => {
        const on = i === answers.level
        return (
          <button
            key={title}
            type="button"
            aria-pressed={on}
            onClick={() => onChange({ level: i })}
            className={cn(
              'press flex cursor-pointer flex-col gap-1 rounded-[20px] px-4.5 py-4 text-left',
              on
                ? 'bg-blue text-white'
                : 'bg-card active:bg-soft shadow-[inset_0_0_0_1.5px_var(--line)] hover:shadow-[inset_0_0_0_1.5px_var(--line-2)]',
            )}
          >
            <span className="flex items-center justify-between">
              <b className="text-[16px]">{title}</b>
              <span aria-hidden="true" className="flex items-end gap-[3px]">
                {[1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={cn(
                      'w-[5px] rounded-[2px]',
                      bar <= bars ? (on ? 'bg-sun' : 'bg-blue') : on ? 'bg-white/35' : 'bg-line',
                    )}
                    style={{ height: 6 + bar * 4 }}
                  />
                ))}
              </span>
            </span>
            <span lang="es" className={cn('text-[13.5px] italic', on ? 'text-blue-on' : 'text-tx-2')}>
              {sample}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function paceNote(goal: number) {
  if (goal >= 20) return 'About two scenes a day. Most people reach B1 in 7 months at this pace.'
  if (goal >= 15) return 'About two scenes a day. Most people reach B1 in 9 months at this pace.'
  return 'About one scene a day. A great habit to start with.'
}

export function GoalQuestion({ answers, onChange }: QuestionProps) {
  return (
    <div className="flex flex-col gap-4.5">
      <p className="flex items-baseline justify-center gap-1.5 py-2.5">
        <span className="display text-[88px] leading-none font-extrabold">{answers.goal}</span>
        <span className="display text-tx-3 text-[20px] font-bold">min a day</span>
      </p>
      <div className="flex gap-2">
        {DAILY_GOALS.map((goal) => (
          <Chip
            key={goal}
            selected={goal === answers.goal}
            onClick={() => onChange({ goal })}
            className="flex-1 justify-center px-0"
          >
            {goal} min
          </Chip>
        ))}
      </div>
      <Card className="flex items-center gap-3 px-4 py-3.5">
        <span className="bg-sun-soft text-sun-ink grid size-10 shrink-0 place-items-center rounded-full">
          <Clock size={20} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <p aria-live="polite" className="text-tx-2 text-[13.5px]">
          {paceNote(answers.goal)}
        </p>
      </Card>
    </div>
  )
}
