import { useEffect, useRef, type ComponentType } from 'react'
import { ChevronLeft, Mic } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { IconButton } from '@/components/ui/IconButton'
import {
  GoalQuestion,
  LanguageQuestion,
  LevelQuestion,
  ReasonQuestion,
  type QuestionProps,
} from '@/components/welcome/questions'
import { step as stepVariants } from '@/lib/motion'
import { cn } from '@/lib/utils'

const QUESTIONS: { title: string; sub: string; Body: ComponentType<QuestionProps> }[] = [
  { title: 'Which language?', sub: 'You can add more later.', Body: LanguageQuestion },
  { title: 'What’s it for?', sub: 'Pick any. Lucía will choose scenes that fit.', Body: ReasonQuestion },
  { title: 'How much do you know?', sub: 'Tap the line you could say today.', Body: LevelQuestion },
  { title: 'Your daily goal', sub: 'Small and steady beats long and rare.', Body: GoalQuestion },
]

/** Moves focus to the new question, so screen readers read it and the keyboard starts at the top. */
function QuestionTitle({ children }: { children: string }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])
  return (
    <h1 ref={heading} tabIndex={-1} className="display text-[30px] leading-[1.05] font-bold outline-none">
      {children}
    </h1>
  )
}

interface Props extends QuestionProps {
  /** 1 to 4 */
  step: number
  /** 1 forwards, -1 back */
  dir: number
  onBack: () => void
  onNext: () => void
  onFinish: () => void
}

export function Steps({ step, dir, answers, onChange, onBack, onNext, onFinish }: Props) {
  const total = QUESTIONS.length
  const { title, sub, Body } = QUESTIONS[step - 1]

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <header className="flex shrink-0 items-center gap-3.5 px-6 pt-[max(22px,env(safe-area-inset-top))]">
        <IconButton aria-label="Back" onClick={onBack}>
          <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
        </IconButton>
        <div
          role="progressbar"
          aria-label="Setup"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={step}
          aria-valuetext={`Step ${step} of ${total}`}
          className="flex flex-1 gap-1.5"
        >
          {QUESTIONS.map((question, i) => (
            <span
              key={question.title}
              className={cn('h-1.5 flex-1 rounded-full transition-colors duration-300', i < step ? 'bg-blue' : 'bg-line')}
            />
          ))}
        </div>
        <span aria-hidden="true" className="text-tx-3 w-8 text-right text-[12px]">
          {step}/{total}
        </span>
      </header>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 flex flex-col"
          >
            <div className="app-scroll px-6 pt-7 pb-4">
              <QuestionTitle>{title}</QuestionTitle>
              <p className="text-tx-2 mt-2 mb-5.5">{sub}</p>
              <Body answers={answers} onChange={onChange} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="shrink-0 px-6 pt-3 pb-[max(30px,calc(12px+env(safe-area-inset-bottom)))]">
        {step < total ? (
          <Button className="w-full" onClick={onNext}>
            Continue
          </Button>
        ) : (
          <Button variant="coral" className="w-full" onClick={onFinish}>
            <Mic size={18} strokeWidth={1.8} aria-hidden="true" />
            Start my first conversation
          </Button>
        )}
      </footer>
    </main>
  )
}
