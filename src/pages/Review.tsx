import { useState } from 'react'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { motion } from 'motion/react'
import { useSearchParams } from 'react-router-dom'
import { PushedHeader } from '@/components/app/ScreenHeader'
import { Stars } from '@/components/app/Stars'
import { describeScene } from '@/components/chat/scene'
import { AnswerPlayer } from '@/components/review/AnswerPlayer'
import { FixCard } from '@/components/review/FixCard'
import { NewWords } from '@/components/review/NewWords'
import { SkillBars } from '@/components/review/SkillBars'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CAFE, LEARNER, SCENES } from '@/data/demo'
import { rise, stagger } from '@/lib/motion'
import { useGoBack } from '@/lib/navigation'
import { opening, review, type Message } from '@/lib/tutor'
import { useScenes } from '@/store/scenes'

/** The café played with the first suggestions, for anyone who opens the review before playing. */
const SAMPLE_LOG: Message[] = [
  ...opening('cafe'),
  ...CAFE.turns.map((turn): Message => ({ from: 'learner', text: turn.options[0].say })),
]

/** Read once: "Again" clears the conversation while this screen is still sliding away. */
function readReview(wanted: string | null) {
  const { logs, customScenes } = useScenes.getState()
  const played = wanted !== null && logs[wanted]?.some((message) => message.from === 'learner')
  const id = played ? wanted : 'cafe'
  const log = played ? logs[id] : SAMPLE_LOG
  return {
    id,
    scene: describeScene(id, customScenes[0]),
    result: review(id, log),
    lines: log.flatMap((message) => (message.from === 'learner' ? [message.text] : [])),
  }
}

export default function Review() {
  const [params] = useSearchParams()
  const [{ id, scene, result, lines }] = useState(() => readReview(params.get('scene')))
  const restartScene = useScenes((s) => s.restartScene)
  const chat = `/app/chat?scene=${id}`
  const goBack = useGoBack(chat)
  const index = SCENES.findIndex((s) => s.id === id)
  const next = index === -1 ? undefined : SCENES.at(index + 1)

  return (
    <>
      <PushedHeader
        caption={`${scene.title} · ${result.minutes} min`}
        icon="close"
        backLabel="Back to the conversation"
        fallback={chat}
      />
      <main className="app-scroll">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-4 px-5 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]"
        >
          <div className="flex flex-col items-center gap-2 pt-4 pb-1 text-center">
            <Stars earned={result.stars} size="lg" />
            <motion.h1 variants={rise} lang="es" className="display text-[30px] leading-[1.05] font-bold">
              ¡Muy bien, {LEARNER.first}!
            </motion.h1>
            <motion.p variants={rise} className="text-tx-2">
              {scene.summary}
            </motion.p>
          </div>

          <motion.dl variants={rise} className="flex gap-2">
            {result.stats.map(({ value, label }) => (
              <Card key={label} className="flex flex-1 flex-col-reverse items-center gap-0.5 p-3">
                <dt className="text-tx-3 text-[12px]">{label}</dt>
                <dd className="display text-[26px] leading-[1.45] font-extrabold">{value}</dd>
              </Card>
            ))}
          </motion.dl>

          <motion.section variants={rise} aria-labelledby="how-it-sounded">
            <Card className="flex flex-col gap-3 px-4.5 py-4">
              <h2 id="how-it-sounded" className="text-[15px] font-bold">
                How it sounded
              </h2>
              <SkillBars skills={result.skills} />
              <AnswerPlayer lines={lines} length={result.answersLength} />
            </Card>
          </motion.section>

          {result.fixes.length > 0 && (
            <motion.section variants={rise} aria-labelledby="fix-next-time" className="flex flex-col gap-2.5">
              <h2 id="fix-next-time" className="text-[15px] font-bold">
                Fix next time
              </h2>
              {result.fixes.map((fix) => (
                <FixCard key={fix.wrong} fix={fix} />
              ))}
            </motion.section>
          )}

          {result.newWords.length > 0 && (
            <motion.div variants={rise}>
              <NewWords words={result.newWords} scene={scene.title} />
            </motion.div>
          )}

          <motion.div variants={rise} className="flex gap-2.5 pt-1">
            <Button
              variant="outline"
              className="flex-1 px-3.5"
              onClick={() => {
                restartScene(id)
                goBack()
              }}
            >
              <RefreshCw size={18} strokeWidth={1.8} aria-hidden="true" />
              Again
            </Button>
            <ButtonLink to="/app/scenes" className="flex-2 px-3.5">
              {next ? `Next: ${next.short}` : 'Back to scenes'}
              <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </ButtonLink>
          </motion.div>
        </motion.div>
      </main>
    </>
  )
}
