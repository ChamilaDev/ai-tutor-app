import { Flame } from 'lucide-react'
import { motion } from 'motion/react'
import { ContinueCard } from '@/components/today/ContinueCard'
import { StreakWeek } from '@/components/today/StreakWeek'
import { TaskList } from '@/components/today/TaskList'
import { TutorNote } from '@/components/today/TutorNote'
import { Card } from '@/components/ui/Card'
import { Ring } from '@/components/ui/Ring'
import { LEARNER, STREAK, TODAY } from '@/data/demo'
import { rise, stagger } from '@/lib/motion'
import { useApp } from '@/store/app'

export default function Today() {
  const goal = useApp((s) => s.onboarding.goal)
  const streakOpen = useApp((s) => s.streakOpen)
  const setStreakOpen = useApp((s) => s.setStreakOpen)
  const minutesLeft = Math.max(0, goal - STREAK.todayMinutes)

  return (
    <main className="app-scroll">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-4.5 px-5 pt-[max(20px,env(safe-area-inset-top))] pb-6"
      >
        <motion.header variants={rise} className="flex items-center justify-between gap-3">
          <div>
            <p className="text-tx-3 text-[13.5px]">{TODAY.label}</p>
            <h1 lang="es" className="display text-[20px] leading-[1.15] font-bold">
              Buenos días, {LEARNER.first}
            </h1>
          </div>
          <button
            type="button"
            aria-label={`${STREAK.days}-day streak`}
            aria-expanded={streakOpen}
            aria-controls="streak-week"
            onClick={() => setStreakOpen(!streakOpen)}
            className="press display bg-sun-soft text-sun-ink hover:bg-sun/35 active:bg-sun/35 flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full pr-3.5 pl-2.5 text-[18px] font-extrabold"
          >
            <Flame size={22} strokeWidth={1.8} className="text-sun-icon" aria-hidden="true" />
            {STREAK.days}
          </button>
        </motion.header>

        {streakOpen && <StreakWeek id="streak-week" minutesLeft={minutesLeft} />}

        <motion.div variants={rise}>
          <Card className="flex items-center gap-4 px-4.5 py-4">
            <Ring value={STREAK.todayMinutes / goal} />
            <div className="flex flex-col gap-0.5">
              <h2 className="lbl">Today’s goal</h2>
              <p className="display text-[28px] leading-[1.1] font-extrabold">
                {STREAK.todayMinutes} <span className="text-tx-3 text-[18px] font-semibold">of {goal} min</span>
              </p>
              <p className="text-tx-2 text-[12px]">
                {minutesLeft > 0 ? 'One more scene and you’re done.' : 'Done for today. Anything more is a bonus.'}
              </p>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={rise}>
          <ContinueCard />
        </motion.div>
        <motion.div variants={rise}>
          <TaskList />
        </motion.div>
        <motion.div variants={rise}>
          <TutorNote />
        </motion.div>
      </motion.div>
    </main>
  )
}
