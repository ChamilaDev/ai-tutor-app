import { ArrowRight } from 'lucide-react'
import { Ring } from '@/components/ui/Ring'
import { GOAL_LINES, LEARNER } from '@/data/demo'

/** How far it is to the next level at `goal` minutes a day. */
export function LevelCard({ goal }: { goal: number }) {
  const { level, nextLevel, toNext, weeksToNext } = LEARNER
  const weeks = Math.round((weeksToNext * GOAL_LINES.week) / goal)

  return (
    <section aria-labelledby="your-level" className="bg-blue flex items-center gap-4.5 rounded-[28px] p-5 text-white">
      <Ring value={toNext} label={`Progress to ${nextLevel}`} size={104} stroke={10} color="var(--sun)" track="rgb(255 255 255 / .14)">
        <span aria-hidden="true" className="flex flex-col items-center">
          <span className="display text-[26px] leading-none font-extrabold">{Math.round(toNext * 100)}%</span>
          <span className="text-blue-on mt-1 text-[11px] leading-none">to {nextLevel}</span>
        </span>
      </Ring>
      <div className="flex min-w-0 flex-col gap-1.5">
        <h2 id="your-level" className="lbl text-blue-on">
          Your level
        </h2>
        <p className="display flex items-center gap-2 text-[30px] leading-[1.2] font-extrabold">
          {level}
          <ArrowRight size={20} strokeWidth={1.8} role="img" aria-label="to" />
          <span className="text-blue-on">{nextLevel}</span>
        </p>
        <p className="text-[13.5px]">
          About {weeks} weeks to {nextLevel} at {goal} minutes a day.
        </p>
      </div>
    </section>
  )
}
