import { Flame } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { CALENDAR, DAY_NAMES, STREAK } from '@/data/demo'
import { cn } from '@/lib/utils'

const DAYS = Array.from({ length: CALENDAR.days }, (_, i) => i + 1)

export function StreakCalendar() {
  return (
    <Card className="flex flex-col gap-3 px-4.5 py-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-bold">{CALENDAR.monthLabel}</h2>
        <p className="text-sun-ink flex items-center gap-1.5 text-[12px] font-bold">
          <Flame size={16} strokeWidth={1.8} className="text-sun-icon" aria-hidden="true" />
          {STREAK.days}-day streak
        </p>
      </div>
      <div>
        <div aria-hidden="true" className="text-tx-3 mb-1.5 grid grid-cols-7 gap-1.5 text-center text-[12px]">
          {DAY_NAMES.map((name) => (
            <span key={name}>{name[0]}</span>
          ))}
        </div>
        <ol className="grid grid-cols-7 gap-1.5">
          {DAYS.map((day) => {
            const done = day <= CALENDAR.doneThrough
            const today = day === CALENDAR.today
            return (
              <li
                key={day}
                style={day === 1 ? { gridColumnStart: CALENDAR.firstCol + 1 } : undefined}
                className={cn(
                  'grid aspect-square place-items-center rounded-[10px] text-[12px] font-bold',
                  done
                    ? 'bg-sun text-ink'
                    : today
                      ? 'bg-card text-coral-ink shadow-[inset_0_0_0_2px_var(--coral)]'
                      : 'bg-soft text-tx-4',
                )}
              >
                <span>
                  {day}
                  <span className="sr-only">: {done ? 'done' : today ? 'today' : 'to come'}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </Card>
  )
}
