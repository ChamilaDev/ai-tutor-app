import { ArrowLeft, Layers, MapPin, MessageCircle, Mic, SpellCheck, type LucideIcon } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { Logo } from '@/components/app/Logo'
import { InstallTip } from '@/components/showcase/InstallTip'
import { PhoneFrame } from '@/components/showcase/PhoneFrame'
import { QrPanel } from '@/components/showcase/QrPanel'
import { forceDesktop, isEmbed, useIsPhone } from '@/lib/device'

const FEATURES: { Icon: LucideIcon; title: string; detail: string }[] = [
  { Icon: MessageCircle, title: 'Real conversations', detail: 'Order breakfast, check in at a hostel, ask the way.' },
  { Icon: SpellCheck, title: 'Gentle corrections', detail: 'Tap an underlined word to see the fix and the reason.' },
  { Icon: MapPin, title: 'Build your own scene', detail: 'Describe a situation and practise it first.' },
  { Icon: Layers, title: 'Words from your scenes', detail: 'What you say and hear becomes your flashcards.' },
  { Icon: Mic, title: 'Speak or tap', detail: 'Use the mic, type, or pick a suggested line.' },
]

const PORTFOLIO_URL = (import.meta.env.VITE_PORTFOLIO_URL as string | undefined)?.trim()

/** Desktop landing page. Phones go straight to the app unless ?desktop=1; so does the phone frame, or it would nest. */
export default function Showcase() {
  const phone = useIsPhone()
  if (isEmbed() || (phone && !forceDesktop())) return <Navigate to="/app" replace />

  return (
    <main className="h-dvh overflow-y-auto">
      <div className="mx-auto grid min-h-full max-w-[1200px] grid-cols-[minmax(0,1fr)] content-center items-center gap-x-12 gap-y-10 px-5 pt-4 pb-3 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[900px]:px-8">
        <div className="flex flex-col items-start gap-6 py-6">
          <Logo />
          <div>
            <h1 className="display text-[56px] leading-none font-extrabold">Parley</h1>
            <p className="text-tx-2 mt-3 max-w-[480px] text-[18px]">
              Learn a language by actually talking: short conversations with an AI tutor who gently fixes your mistakes.
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {FEATURES.map(({ Icon, title, detail }) => (
              <li key={title} className="flex items-start gap-3 text-[15px]">
                <Icon size={20} strokeWidth={1.8} className="text-blue mt-px shrink-0" aria-hidden="true" />
                <p>
                  <b>{title}.</b> <span className="text-tx-2">{detail}</span>
                </p>
              </li>
            ))}
          </ul>
          <QrPanel />
          <InstallTip />
          <div className="text-tx-3 flex flex-wrap items-center gap-x-5 text-[13.5px]">
            <p>Built with React, Vite and Tailwind</p>
            {PORTFOLIO_URL && (
              <a
                href={PORTFOLIO_URL}
                className="text-blue hover:text-blue-h active:text-blue-h inline-flex min-h-11 items-center gap-1.5 font-semibold"
              >
                <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
                Back to the portfolio
              </a>
            )}
          </div>
        </div>
        {/* Stays in view while a taller left column scrolls */}
        <div className="min-[900px]:sticky min-[900px]:top-4 min-[900px]:self-start">
          <PhoneFrame />
        </div>
      </div>
    </main>
  )
}
