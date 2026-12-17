import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

/** Tab screens, in tab bar order. The order decides which way they slide. */
export const TAB_PATHS = ['/app/today', '/app/scenes', '/app/words', '/app/progress']

const PUSHED_DEPTH: Record<string, number> = { '/app/chat': 1, '/app/review': 2 }

/** Which full screen a path belongs to, and how deep it sits. All tabs share one screen. */
export function screenFor(pathname: string) {
  return { key: TAB_PATHS.includes(pathname) ? 'tabs' : pathname, depth: PUSHED_DEPTH[pathname] ?? 0 }
}

interface Step {
  key: string
  order: number
  dir: number
  /** True until the first change, so nothing slides in on page load. */
  first: boolean
}

/** Remembers the previous position and says which way we moved. A null key means "not ours, keep the last one". */
export function useDirection(key: string | null, order: number): Step {
  const [step, setStep] = useState<Step>({ key: key ?? '', order, dir: 0, first: true })
  if (key === null || key === step.key) return step
  const next = { key, order, dir: Math.sign(order - step.order), first: false }
  setStep(next)
  return next
}

/** Back like a native app: pop the history, or go to `fallback` when this screen was opened directly. */
export function useGoBack(fallback: string) {
  const navigate = useNavigate()
  return () => {
    const { idx } = (window.history.state ?? {}) as { idx?: number }
    if (idx) navigate(-1)
    else navigate(fallback, { replace: true })
  }
}
