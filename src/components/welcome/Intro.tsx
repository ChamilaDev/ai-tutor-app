import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Logo } from '@/components/app/Logo'
import { MicIllustration } from '@/components/welcome/MicIllustration'
import { Button, ButtonLink } from '@/components/ui/Button'
import { rise, stagger } from '@/lib/motion'

interface Props {
  onStart: () => void
  onSignIn: () => void
}

export function Intro({ onStart, onSignIn }: Props) {
  return (
    <main className="app-scroll flex flex-col">
      <header className="flex shrink-0 items-center justify-between px-6 pt-[max(22px,env(safe-area-inset-top))]">
        <Logo />
        <ButtonLink to="/app/today" replace variant="outline" size="sm" onClick={onSignIn}>
          I have an account
        </ButtonLink>
      </header>
      <MicIllustration />
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="flex flex-1 flex-col px-6 pb-[max(30px,calc(12px+env(safe-area-inset-bottom)))]"
      >
        <motion.h1 variants={rise} className="display text-[38px] leading-[1.05] font-bold">
          Learn a language by actually talking.
        </motion.h1>
        <motion.p variants={rise} className="text-tx-2 mt-3 text-[16px]">
          Real conversations with an AI tutor who gently fixes your mistakes. Five minutes a day, no flashcard grind.
        </motion.p>
        <motion.div variants={rise} className="mt-auto flex flex-col gap-2.5 pt-4">
          <Button className="w-full" onClick={onStart}>
            Get started
            <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Button>
          <p className="text-tx-3 text-center text-[12px]">Free for 7 days. Spanish, French, Japanese, Italian and German.</p>
        </motion.div>
      </motion.div>
    </main>
  )
}
