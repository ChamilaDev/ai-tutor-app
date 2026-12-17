import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ScreenHeader } from '@/components/app/ScreenHeader'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { DeckRow } from '@/components/words/DeckRow'
import { Flashcard, type Side } from '@/components/words/Flashcard'
import { GradeButtons } from '@/components/words/GradeButtons'
import { HearSlowly } from '@/components/words/HearSlowly'
import { ReviewDone } from '@/components/words/ReviewDone'
import { DECKS, GRADES, LEARNER } from '@/data/demo'
import { tap } from '@/lib/haptics'
import { FLY_OUT_MS } from '@/lib/motion'
import { queueOf, REVIEWED_BEFORE, useWords, type Grade } from '@/store/words'

export default function Words() {
  const { saved, grades, grade, startAgain } = useWords()
  const queue = queueOf(saved)
  const position = grades.length
  const card = queue.at(position)
  const left = queue.length - position
  const total = REVIEWED_BEFORE + queue.length

  /** Which way the last card left */
  const [side, setSide] = useState<Side>('right')
  // Keeps the stack on screen while the very last card flies off.
  const [leaving, setLeaving] = useState(false)
  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(() => setLeaving(false), FLY_OUT_MS)
    return () => clearTimeout(timer)
  }, [leaving])
  // A double tap on a grade must not also grade the next card.
  const lastGrade = useRef(0)

  const rate = (id: Grade) => {
    const now = performance.now()
    if (!card || now - lastGrade.current < FLY_OUT_MS) return
    lastGrade.current = now
    tap()
    setSide(GRADES.find((g) => g.id === id)?.fly ?? 'left')
    if (left === 1) setLeaving(true)
    grade(id)
  }

  return (
    <>
      <ScreenHeader title="Words" sub={`${LEARNER.wordsLearned} learned · picked from your scenes`} />
      <div className="flex shrink-0 items-center gap-2.5 px-5 pb-2">
        <ProgressBar value={(total - left) / total} label="Reviewed today" color="var(--green)" className="flex-1" />
        <span aria-live="polite" className="text-tx-2 min-w-16 text-right text-[12px] font-bold">
          {card ? `${left} of ${total} left` : 'All done'}
        </span>
      </div>

      <main className="app-scroll flex flex-col gap-4 overflow-x-hidden px-5 pt-2.5 pb-5">
        {card || leaving ? (
          <>
            <div className="relative h-[392px] shrink-0">
              {left > 2 && <div className="bg-card-2 absolute inset-[22px_22px_-6px] rounded-[30px]" />}
              {left > 1 && (
                <div className="bg-soft absolute inset-[11px_11px_5px] rounded-[30px] shadow-[0_0_0_1px_var(--line)]" />
              )}
              <AnimatePresence custom={side}>
                {/* Later cards sit underneath, so the one flying off stays on top */}
                {card && (
                  <div key={position} className="absolute inset-0" style={{ zIndex: queue.length - position }}>
                    <Flashcard card={card} onSwipe={(to) => rate(to === 'left' ? 'again' : 'good')} />
                  </div>
                )}
              </AnimatePresence>
            </div>
            <GradeButtons onGrade={rate} />
            {card && <HearSlowly key={card.es} word={card.es} />}
          </>
        ) : (
          <ReviewDone grades={grades} onAgain={startAgain} />
        )}

        <section aria-labelledby="your-decks" className="flex flex-col gap-2.5">
          <h2 id="your-decks" className="text-[15px] font-bold">
            Your decks
          </h2>
          {DECKS.map((deck) => (
            <DeckRow key={deck.name} deck={deck} />
          ))}
        </section>
      </main>
    </>
  )
}
