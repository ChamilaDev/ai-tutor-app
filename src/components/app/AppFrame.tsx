import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useOutlet } from 'react-router-dom'
import { FrameContext } from '@/components/app/frame-context'
import { Toast } from '@/components/ui/Toast'
import { isEmbed } from '@/lib/device'
import { reportScreen } from '@/lib/embed'
import { screenStack } from '@/lib/motion'
import { screenFor, useDirection } from '@/lib/navigation'
import { cn } from '@/lib/utils'

/** Space under the toast: above the tab bar, above the chat composer, or just the screen edge. */
function toastBottom(key: string) {
  if (key === 'tabs') return 100
  return key === '/app/chat' ? 170 : 30
}

/**
 * Full screen on a phone and in the Showcase iframe; a centred 430px column on wide screens.
 * Holds the stack of screens, with sheets and the toast drawn above them.
 */
export function AppFrame() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const { key, depth } = screenFor(pathname)
  const { dir, first } = useDirection(key, depth)

  useEffect(() => reportScreen(pathname), [pathname])

  const screens = useRef<HTMLDivElement>(null)
  const locks = useRef(0)
  const [overlay, setOverlay] = useState<HTMLElement | null>(null)

  const lockScreens = useCallback(() => {
    const update = (change: number) => {
      locks.current += change
      if (screens.current) screens.current.inert = locks.current > 0
    }
    update(1)
    return () => update(-1)
  }, [])
  const frame = useMemo(() => ({ overlay, lockScreens }), [overlay, lockScreens])

  return (
    <FrameContext value={frame}>
      <div className="bg-soft h-dvh">
        <div
          className={cn(
            'app-frame',
            !isEmbed() && 'min-[431px]:border-line min-[431px]:shadow-pop mx-auto max-w-[430px] min-[431px]:border-x',
          )}
        >
          <div ref={screens} className="relative isolate min-h-0 flex-1 overflow-hidden">
            <AnimatePresence custom={dir}>
              <motion.div
                key={key}
                custom={dir}
                variants={screenStack}
                initial={first ? false : 'enter'}
                animate="center"
                exit="exit"
                className="bg-bg absolute inset-0 flex flex-col"
                style={{ zIndex: depth }}
              >
                {outlet}
              </motion.div>
            </AnimatePresence>
          </div>
          <div ref={setOverlay} className="contents" />
          <Toast bottom={toastBottom(key)} />
        </div>
      </div>
    </FrameContext>
  )
}
