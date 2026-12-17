import { useState, type ReactNode } from 'react'
import { Volume2 } from 'lucide-react'
import { motion } from 'motion/react'
import { TypingDots } from '@/components/app/TypingDots'
import { Waveform } from '@/components/app/Waveform'
import type { Correction } from '@/data/demo'
import { TUTOR } from '@/data/demo'
import { message as messageVariants } from '@/lib/motion'
import { speak, stopSpeaking } from '@/lib/speech'
import { splitAround, type Message } from '@/lib/tutor'
import { cn } from '@/lib/utils'

function Row({ mine = false, children }: { mine?: boolean; children: ReactNode }) {
  return (
    <motion.li
      variants={messageVariants}
      initial="hidden"
      animate="show"
      className={cn('flex flex-col gap-1', mine ? 'items-end' : 'items-start')}
    >
      {children}
    </motion.li>
  )
}

const TUTOR_BUBBLE = 'rounded-[22px] rounded-bl-[6px] bg-card shadow-[0_0_0_1px_var(--line)]'
const SMALL_BUTTON =
  'hit text-tx-2 hover:text-blue active:text-blue flex h-8 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 text-[12px] font-bold transition-colors'

interface TutorProps {
  line: Extract<Message, { from: 'tutor' }>
  translated: boolean
  onTranslate: () => void
}

export function TutorBubble({ line, translated, onTranslate }: TutorProps) {
  const [playing, setPlaying] = useState(false)

  const play = async () => {
    if (playing) return stopSpeaking()
    setPlaying(true)
    await speak(line.es)
    setPlaying(false)
  }

  return (
    <Row>
      <div className={cn(TUTOR_BUBBLE, 'flex max-w-[290px] flex-col gap-2 px-3.5 pt-3 pb-1.5')}>
        <p lang="es" className="text-[16px] leading-[1.4]">
          {line.es}
        </p>
        {translated && (
          <p className="animate-fade border-line text-tx-3 border-t border-dashed pt-2 text-[13.5px]">{line.en}</p>
        )}
        <div className="-ml-1.5 flex gap-1">
          <button
            type="button"
            aria-label={playing ? `Stop ${TUTOR.name}’s voice` : `Play ${TUTOR.name}’s voice`}
            onClick={() => void play()}
            className={cn(SMALL_BUTTON, playing && 'bg-coral-soft')}
          >
            <Volume2 size={16} strokeWidth={1.8} aria-hidden="true" />
            {playing && <Waveform bars={4} height={14} className="text-coral gap-0.5" />}
          </button>
          <button type="button" aria-expanded={translated} onClick={onTranslate} className={SMALL_BUTTON}>
            {translated ? 'Hide English' : 'Translate'}
          </button>
        </div>
      </div>
    </Row>
  )
}

interface LearnerProps {
  said: Extract<Message, { from: 'learner' }>
  onOpenFix: (correction: Correction) => void
}

function Note({ said }: { said: LearnerProps['said'] }) {
  if (said.correction) return <p className="text-coral-ink text-[12px] font-bold">1 small fix · tap the underline</p>
  // No praise for something Lucía didn't understand, or hasn't answered yet.
  if (!said.understood) return null
  return (
    <p className="text-green-ink text-[12px] font-bold">
      {said.spoken ? 'Said out loud · clear pronunciation' : 'Nice, that’s natural Spanish'}
    </p>
  )
}

export function LearnerBubble({ said, onOpenFix }: LearnerProps) {
  const { text, correction } = said
  const [before, wrong, after] = (correction && splitAround(text, correction.wrong)) ?? ['', text, '']

  return (
    <Row mine>
      <p lang="es" className="bg-blue max-w-[290px] rounded-[22px] rounded-br-[6px] px-3.5 py-3 text-[16px] leading-[1.4] text-white">
        {before}
        {correction ? (
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`Fix: ${wrong}`}
            onClick={() => onOpenFix(correction)}
            className="fix hover:text-fix-on-blue active:text-fix-on-blue relative inline after:absolute after:-inset-x-1 after:-inset-y-3"
          >
            {wrong}
          </button>
        ) : (
          wrong
        )}
        {after}
      </p>
      <Note said={said} />
    </Row>
  )
}

/** Only for the eye: the live region in Chat says "Lucía is typing". */
export function TypingBubble() {
  return (
    <Row>
      <div aria-hidden="true" className={cn(TUTOR_BUBBLE, 'flex px-4.5 py-4')}>
        <TypingDots label="" />
      </div>
    </Row>
  )
}
