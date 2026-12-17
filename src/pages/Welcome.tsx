import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Intro } from '@/components/welcome/Intro'
import { Steps } from '@/components/welcome/Steps'
import { forceIntro } from '@/lib/device'
import { step as stepVariants } from '@/lib/motion'
import { useApp } from '@/store/app'

export default function Welcome() {
  const navigate = useNavigate()
  const { onboarding, signedIn, setOnboarding, signIn } = useApp()
  // Only checked on arrival: signing in here must not blank the screen while it fades out.
  const [skip] = useState(signedIn && !forceIntro())
  const [answers, setAnswers] = useState(onboarding)
  // Step 0 is the intro, 1 to 4 are the questions.
  const [{ step, dir }, setPosition] = useState({ step: 0, dir: 1 })

  if (skip) return <Navigate to="/app/today" replace />

  const move = (by: 1 | -1) => setPosition((at) => ({ step: at.step + by, dir: by }))
  const finish = () => {
    setOnboarding(answers)
    signIn()
    navigate('/app/today', { replace: true })
  }

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden">
      <AnimatePresence custom={dir}>
        <motion.div
          key={step === 0 ? 'intro' : 'steps'}
          custom={dir}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 flex flex-col"
        >
          {step === 0 ? (
            <Intro onStart={() => move(1)} onSignIn={signIn} />
          ) : (
            <Steps
              step={step}
              dir={dir}
              answers={answers}
              onChange={(change) => setAnswers((a) => ({ ...a, ...change }))}
              onBack={() => move(-1)}
              onNext={() => move(1)}
              onFinish={finish}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
