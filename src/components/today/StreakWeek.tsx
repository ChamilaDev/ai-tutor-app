import { Flame } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { MINUTES_WEEK, STREAK, TODAY } from '@/data/demo'
import { cn } from '@/lib/utils'

const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** The week strip under the streak pill. `minutesLeft` is what today still needs. */
export function StreakWeek({ id, minutesLeft }: { id: string; minutesLeft: number }) {
  return (
    <Card id={id} className="animate-up flex flex-col gap-2.5 px-4 py-3.5 [animation-duration:.35s]">
      <p className="text-[13.5px]">
        <b>{STREAK.days}-day streak.</b>{' '}
        <span className="text-tx-2">
          {minutesLeft > 0 ? `Talk for ${minutesLeft} more minutes today to keep it going.` : 'Today’s goal is done, so it’s safe.'}
        </span>
      </p>
      <ul className="flex justify-between">
        {MINUTES_WEEK.map(({ day }, i) => {
          const past = i < TODAY.weekday
          const today = i === TODAY.weekday
          return (
            <li key={DAY_NAMES[i]} className="flex flex-col items-center gap-1.5">
              <span aria-hidden="true" className="text-tx-3 text-[12px]">
                {day}
              </span>
              <span className="sr-only">
                {DAY_NAMES[i]}: {past ? 'done' : today ? 'today' : 'to come'}
              </span>
              <span
                className={cn(
                  'grid size-8 place-items-center rounded-full',
                  past ? 'bg-sun text-ink' : today ? 'bg-card text-sun-icon shadow-[inset_0_0_0_2px_var(--sun)]' : 'bg-card-2 text-tx-4',
                )}
              >
                <Flame size={16} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
