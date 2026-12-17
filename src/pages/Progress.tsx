import { useState } from 'react'
import { Settings } from 'lucide-react'
import { motion } from 'motion/react'
import { ScreenHeader } from '@/components/app/ScreenHeader'
import { LevelCard } from '@/components/progress/LevelCard'
import { MinutesChart } from '@/components/progress/MinutesChart'
import { SettingsSheet } from '@/components/progress/SettingsSheet'
import { SkillRings } from '@/components/progress/SkillRings'
import { StreakCalendar } from '@/components/progress/StreakCalendar'
import { TutorNotes } from '@/components/progress/TutorNotes'
import { IconButton } from '@/components/ui/IconButton'
import { rise, stagger } from '@/lib/motion'
import { useApp } from '@/store/app'

export default function Progress() {
  const goal = useApp((s) => s.onboarding.goal)
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <>
      <ScreenHeader
        title="Progress"
        action={
          <IconButton aria-label="Settings" aria-haspopup="dialog" onClick={() => setSettingsOpen(true)}>
            <Settings size={20} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
        }
      />
      <main className="app-scroll">
        <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-4 px-5 pt-2 pb-6">
          <motion.div variants={rise}>
            <LevelCard goal={goal} />
          </motion.div>
          <motion.div variants={rise}>
            <MinutesChart dailyGoal={goal} />
          </motion.div>
          <motion.div variants={rise}>
            <SkillRings />
          </motion.div>
          <motion.div variants={rise}>
            <StreakCalendar />
          </motion.div>
          <motion.div variants={rise}>
            <TutorNotes />
          </motion.div>
        </motion.div>
      </main>
      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  )
}
