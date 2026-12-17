import { Check, Info } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { toast } from '@/lib/motion'
import { useToast } from '@/store/toast'

/** Mounted once in AppFrame, so screen readers already know the live region when a message arrives. */
export function Toast({ bottom }: { bottom: number }) {
  const current = useToast((s) => s.current)
  const Icon = current?.tone === 'info' ? Info : Check
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute inset-x-4 z-50 grid"
      style={{ bottom: `calc(${bottom}px + env(safe-area-inset-bottom))` }}
    >
      <AnimatePresence>
        {current && (
          <motion.div
            key={current.id}
            variants={toast}
            initial="hidden"
            animate="show"
            exit="exit"
            className="bg-blue col-start-1 row-start-1 flex items-center gap-2.5 self-end rounded-[18px] px-4 py-3.5 text-[14px] font-semibold text-white shadow-[0_14px_30px_-14px_rgb(45_108_240/.8)]"
          >
            <Icon size={18} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
            {current.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
