import type { ReactNode } from 'react'
import { ChevronLeft, X } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { useGoBack } from '@/lib/navigation'

interface TabHeaderProps {
  title: string
  /** Small capitals line above the title */
  eyebrow?: string
  /** Caption under the title */
  sub?: string
  /** Usually an IconButton */
  action?: ReactNode
}

/** Top of a tab screen: big title on the left, one action on the right. */
export function ScreenHeader({ title, eyebrow, sub, action }: TabHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3 px-5 pt-[max(20px,env(safe-area-inset-top))] pb-2.5">
      <div className="min-w-0">
        {eyebrow && <p className="lbl">{eyebrow}</p>}
        <h1 className="display text-[26px] leading-[1.05] font-bold">{title}</h1>
        {sub && <p className="text-tx-3 text-[13.5px]">{sub}</p>}
      </div>
      {action}
    </header>
  )
}

interface PushedHeaderProps {
  /** Small centred caption */
  caption?: string
  icon?: 'back' | 'close'
  backLabel: string
  /** Where to go when this screen was opened directly */
  fallback: string
}

/** Top of a pushed screen: back or close on the left, a caption in the middle. */
export function PushedHeader({ caption, icon = 'back', backLabel, fallback }: PushedHeaderProps) {
  const goBack = useGoBack(fallback)
  const Icon = icon === 'close' ? X : ChevronLeft
  return (
    <header className="safe-top grid shrink-0 grid-cols-[44px_1fr_44px] items-center px-4">
      <IconButton aria-label={backLabel} onClick={goBack}>
        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
      </IconButton>
      <span className="text-tx-3 text-center text-[12px]">{caption}</span>
    </header>
  )
}
