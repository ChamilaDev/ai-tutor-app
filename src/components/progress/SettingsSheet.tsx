import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Segmented } from '@/components/ui/Segmented'
import { Sheet } from '@/components/ui/Sheet'
import { Switch } from '@/components/ui/Switch'
import { DAILY_GOALS, TUTOR } from '@/data/demo'
import { stopSpeaking } from '@/lib/speech'
import { useApp } from '@/store/app'

const SPEEDS = [
  { value: 'normal', label: 'Normal' },
  { value: 'slower', label: 'Slower' },
] as const

function Options({ focusReset, onReset }: { focusReset: boolean; onReset: () => void }) {
  const { onboarding, settings, setOnboarding, setSettings } = useApp()
  const reset = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    // Back from the confirm step: carry on from the same button.
    if (focusReset) reset.current?.focus({ preventScroll: true })
  }, [focusReset])

  return (
    <div className="flex flex-col gap-5">
      <h2 className="display text-[20px] leading-[1.15] font-bold">Settings</h2>

      <div role="group" aria-labelledby="daily-goal" className="flex flex-col gap-2.5">
        <h3 id="daily-goal" className="text-[15px] font-bold">
          Daily goal
        </h3>
        <div className="flex gap-2">
          {DAILY_GOALS.map((goal) => (
            <Chip
              key={goal}
              selected={goal === onboarding.goal}
              onClick={() => setOnboarding({ goal })}
              className="flex-1 justify-center px-0"
            >
              {goal} min
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-bold">Speaking speed</h3>
          <p className="text-tx-3 text-[12px]">How fast {TUTOR.name} talks</p>
        </div>
        <Segmented label="Speaking speed" options={SPEEDS} value={settings.speed} onChange={(speed) => setSettings({ speed })} />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-bold">Show translations</h3>
          <p className="text-tx-3 text-[12px]">English under every message by default</p>
        </div>
        <Switch
          label="Show translations by default"
          checked={settings.translate}
          onChange={(translate) => setSettings({ translate })}
        />
      </div>

      <div className="border-line border-t pt-4">
        <Button ref={reset} variant="outline" className="w-full" onClick={onReset}>
          <RotateCcw size={18} strokeWidth={1.8} aria-hidden="true" />
          Reset demo
        </Button>
      </div>
    </div>
  )
}

function ConfirmReset({ onCancel }: { onCancel: () => void }) {
  const navigate = useNavigate()
  const reset = useApp((s) => s.reset)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => title.current?.focus({ preventScroll: true }), [])

  const confirm = () => {
    stopSpeaking()
    reset()
    navigate('/app', { replace: true })
  }

  return (
    <div className="animate-fade flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 ref={title} tabIndex={-1} aria-describedby="reset-detail" className="display text-[20px] leading-[1.15] font-bold">
          Reset the demo?
        </h2>
        <p id="reset-detail" className="text-tx-2 text-[14.5px]">
          This clears your conversations, finished scenes, saved words and settings, then takes you back to the welcome screen.
        </p>
      </div>
      <div className="flex flex-col gap-2.5">
        <Button onClick={confirm}>Yes, reset everything</Button>
        <Button variant="outline" onClick={onCancel}>
          Keep my progress
        </Button>
      </div>
    </div>
  )
}

/** Unmounts with the sheet, so it always opens on the options. */
function SettingsContent() {
  const [step, setStep] = useState<'options' | 'confirm' | 'cancelled'>('options')
  return step === 'confirm' ? (
    <ConfirmReset onCancel={() => setStep('cancelled')} />
  ) : (
    <Options focusReset={step === 'cancelled'} onReset={() => setStep('confirm')} />
  )
}

export function SettingsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} label="Settings">
      <SettingsContent />
    </Sheet>
  )
}
