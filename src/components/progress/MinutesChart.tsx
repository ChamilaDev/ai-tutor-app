import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Segmented } from '@/components/ui/Segmented'
import { CALENDAR, DAY_NAMES, MINUTES_MONTH, MINUTES_WEEK, TODAY } from '@/data/demo'
import { BAR_MS } from '@/lib/motion'
import { cn } from '@/lib/utils'

const RANGES = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
] as const
type Range = (typeof RANGES)[number]['value']

/** Height of the tallest bar in px; the rest of the 130px is for the number above it */
const TALLEST = 104

function chartFor(range: Range, dailyGoal: number) {
  if (range === 'week') {
    return {
      bars: MINUTES_WEEK.map((bar, i) => ({ ...bar, name: DAY_NAMES[i] })),
      current: TODAY.weekday,
      goal: dailyGoal,
      top: 25,
      note: `this week · ${dailyGoal} a day is your goal`,
    }
  }
  const goal = dailyGoal * 7
  return {
    bars: MINUTES_MONTH.map((bar) => ({ ...bar, name: `${CALENDAR.monthLabel} ${bar.day}` })),
    current: Math.floor((TODAY.day - 1) / 7),
    goal,
    top: Math.max(130, goal),
    note: `in ${CALENDAR.monthLabel} so far`,
  }
}

/** Minutes talking per day or per week. Tap a bar to see its minutes; today's starts selected. */
export function MinutesChart({ dailyGoal }: { dailyGoal: number }) {
  const [range, setRange] = useState<Range>('week')
  const [picked, setPicked] = useState<number | null>(null)
  const { bars, current, goal, top, note } = chartFor(range, dailyGoal)
  const selected = picked ?? current
  const total = bars.reduce((sum, bar) => sum + bar.min, 0)

  return (
    <Card className="flex flex-col gap-3.5 px-4.5 py-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-bold">Minutes talking</h2>
        <Segmented
          label="Show minutes for"
          options={RANGES}
          value={range}
          onChange={(next) => {
            setRange(next)
            setPicked(null)
          }}
        />
      </div>

      <p aria-live="polite" className="flex flex-wrap items-baseline gap-x-2">
        <span className="display text-[34px] leading-none font-extrabold">{total} min</span>
        <span className="text-tx-3 text-[13.5px]">{note}</span>
      </p>

      <div>
        <div className="relative h-[130px]">
          <div
            className="border-coral absolute inset-x-0 border-t-[1.5px] border-dashed"
            style={{ bottom: Math.round((goal / top) * TALLEST) }}
          >
            <p className="text-coral-ink absolute right-0 bottom-0.5 text-[12px] leading-[1.45] font-bold">Goal {goal}</p>
          </div>
          {/* The bars touch each other's tap areas, so there is no dead space between them */}
          <div key={range} className="relative -mx-[5px] flex h-full">
            {bars.map(({ name, min }, i) => (
              <button
                key={name}
                type="button"
                // Nothing to show yet for the days to come
                disabled={min === 0}
                aria-label={min > 0 ? `${name}: ${min} minutes` : `${name}: to come`}
                aria-pressed={min > 0 ? i === selected : undefined}
                onClick={() => setPicked(i)}
                className="group flex flex-1 cursor-pointer flex-col items-center justify-end gap-1 rounded-[14px] px-[5px] disabled:cursor-default"
              >
                {min > 0 && i === selected && (
                  <span className="animate-fade bg-card rounded-full px-1 text-[12px] leading-[1.35] font-extrabold whitespace-nowrap [animation-duration:.2s]">
                    {min} min
                  </span>
                )}
                <span
                  className={cn(
                    'w-full origin-bottom animate-[grow-y_var(--grow)_var(--ease)_both] rounded-[10px] transition-colors',
                    min === 0
                      ? 'bg-card-2'
                      : i === current
                        ? 'bg-coral group-hover:bg-coral-h group-active:bg-coral-h'
                        : 'bg-blue group-hover:bg-blue-h group-active:bg-blue-h',
                  )}
                  style={{
                    height: min > 0 ? Math.max(8, Math.round((min / top) * TALLEST)) : 6,
                    ['--grow' as string]: `${BAR_MS}ms`,
                    animationDelay: `${i * 50}ms`,
                  }}
                />
              </button>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="-mx-[5px] mt-2.5 flex">
          {bars.map(({ name, day }, i) => (
            <span
              key={name}
              className={cn('flex-1 text-center text-[12px] whitespace-nowrap', i === current ? 'text-ink font-extrabold' : 'text-tx-3')}
            >
              {day}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}
