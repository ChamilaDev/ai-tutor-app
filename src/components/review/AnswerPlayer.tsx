import { useEffect, useRef, useState } from 'react'
import { Play, Square } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { speak, stopSpeaking } from '@/lib/speech'

/** About how long a line takes to say, used to move the bar smoothly (and when there's no voice). */
const lineMs = (line: string) => 600 + line.length * 60

interface Props {
  lines: string[]
  length: string
}

/** Says the learner's lines one after another. */
export function AnswerPlayer({ lines, length }: Props) {
  const still = useReducedMotion()
  /** Index of the line being spoken; null when stopped */
  const [current, setCurrent] = useState<number | null>(null)
  const session = useRef(0)

  useEffect(
    () => () => {
      session.current += 1
      stopSpeaking()
    },
    [],
  )

  const toggle = async () => {
    const id = ++session.current
    if (current !== null) {
      setCurrent(null)
      return stopSpeaking()
    }
    for (const [i, line] of lines.entries()) {
      setCurrent(i)
      await Promise.all([speak(line), new Promise((resolve) => setTimeout(resolve, lineMs(line)))])
      if (id !== session.current) return
    }
    setCurrent(null)
  }

  const playing = current !== null
  const Icon = playing ? Square : Play

  return (
    <div className="bg-soft flex items-center gap-3 rounded-2xl px-3 py-2.5">
      <button
        type="button"
        aria-label={playing ? 'Stop' : 'Play your answers'}
        onClick={() => void toggle()}
        className="press bg-blue hover:bg-blue-h active:bg-blue-h grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-white"
      >
        <Icon size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      </button>
      <div className="flex flex-1 flex-col gap-1.5">
        <p className="text-[12px] font-bold">Listen to your answers</p>
        <div
          role="progressbar"
          aria-label="Your answers"
          aria-valuemin={0}
          aria-valuemax={lines.length}
          aria-valuenow={playing ? current + 1 : 0}
          aria-valuetext={playing ? `Answer ${current + 1} of ${lines.length}` : 'Not playing'}
          className="bg-line h-1 overflow-hidden rounded-full"
        >
          <motion.div
            className="bg-coral h-full rounded-full"
            initial={false}
            animate={{ width: playing ? `${((current + 1) / lines.length) * 100}%` : '0%' }}
            transition={{ duration: playing && !still ? lineMs(lines[current]) / 1000 : 0, ease: 'linear' }}
          />
        </div>
      </div>
      <span className="text-tx-3 text-[12px]">{length}</span>
    </div>
  )
}
