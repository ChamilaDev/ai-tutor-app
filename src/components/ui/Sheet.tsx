import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useDragControls } from 'motion/react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { useFrame } from '@/components/app/frame-context'
import { backdrop, sheet, SHEET_CLOSE_DRAG } from '@/lib/motion'
import { cn } from '@/lib/utils'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface Props {
  open: boolean
  onClose: () => void
  /** Read out when the sheet opens */
  label: string
  children: ReactNode
}

/** Bottom sheet. Closes on backdrop tap, Escape, or a drag down past SHEET_CLOSE_DRAG. */
export function Sheet({ open, onClose, label, children }: Props) {
  const { overlay, lockScreens } = useFrame()
  const { pathname } = useLocation()
  // A screen stays mounted while it animates out; its sheet should leave as soon as we navigate.
  const [home] = useState(pathname)
  const visible = open && pathname === home && overlay !== null

  const panel = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const drag = useDragControls()
  const [scrolls, setScrolls] = useState(false)

  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!visible) return
    const opener = document.activeElement
    const unlock = lockScreens()
    panel.current?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return close.current()
      if (event.key !== 'Tab' || !panel.current) return
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      const first = items[0] ?? panel.current
      const last = items.at(-1) ?? panel.current
      const active = document.activeElement
      const inside = panel.current.contains(active) && active !== panel.current
      if (!inside || active === (event.shiftKey ? first : last)) {
        event.preventDefault()
        const target = event.shiftKey ? last : first
        target.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    // Tall sheets scroll inside, so only their handle can be dragged.
    const box = scroller.current
    const observer = new ResizeObserver(() => box && setScrolls(box.scrollHeight > box.clientHeight + 1))
    if (box) {
      observer.observe(box)
      if (box.firstElementChild) observer.observe(box.firstElementChild)
    }

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      observer.disconnect()
      unlock()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [visible, lockScreens])

  const startDrag = (event: PointerEvent) => {
    const target = event.target as Element
    if (target.closest(FOCUSABLE)) return
    if (scrolls && scroller.current?.contains(target)) return
    drag.start(event)
  }

  if (!overlay) return null

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          key="backdrop"
          variants={backdrop}
          initial="hidden"
          animate="show"
          exit="exit"
          onClick={onClose}
          className="bg-ink/35 absolute inset-0 z-40 touch-none"
        />
      )}
      {visible && (
        <motion.div
          key="sheet"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          tabIndex={-1}
          variants={sheet}
          initial="hidden"
          animate="show"
          exit="exit"
          drag="y"
          dragListener={false}
          dragControls={drag}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 1 }}
          onPointerDown={startDrag}
          onDragEnd={(_, info) => {
            if (info.offset.y > SHEET_CLOSE_DRAG) onClose()
          }}
          className="bg-card shadow-pop absolute inset-x-0 bottom-0 z-41 flex max-h-[90%] flex-col rounded-t-[30px] outline-none"
        >
          <div className="shrink-0 cursor-grab touch-none pt-2.5 pb-4">
            <div className="bg-line-2 mx-auto h-[5px] w-10 rounded-full" />
          </div>
          <div ref={scroller} className={cn('app-scroll', scrolls ? 'touch-pan-y' : 'touch-none')}>
            <div className="px-5.5 pb-[calc(30px+env(safe-area-inset-bottom))]">{children}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    overlay,
  )
}
