import { useRef, useState, type ReactNode } from 'react'
import { RotateCcw } from 'lucide-react'
import { motion, useMotionValue, useTransform, type Variants } from 'motion/react'
import type { Flashcard as Card } from '@/data/demo'
import { ease, FLY_OUT_MS, SWIPE_THRESHOLD } from '@/lib/motion'
import { cn } from '@/lib/utils'

export type Side = 'left' | 'right'

/** Pops in, and flies off the way it was graded. The tilt follows from x. */
const flight: Variants = {
  enter: { opacity: 0, scale: 0.9 },
  center: { opacity: 1, scale: 1, transition: { duration: 0.35, ease } },
  exit: (side: Side) => ({
    opacity: 0,
    x: side === 'left' ? -480 : 480,
    transition: { duration: FLY_OUT_MS / 1000, ease: 'easeIn' },
  }),
}

function Face({ back = false, hidden, className, children }: { back?: boolean; hidden: boolean; className: string; children: ReactNode }) {
  return (
    <span
      aria-hidden={hidden}
      className={cn('absolute inset-0 flex flex-col justify-center rounded-[30px] backface-hidden', back && 'rotate-y-180', className)}
    >
      {children}
    </span>
  )
}

interface Props {
  card: Card
  onSwipe: (side: Side) => void
}

/** Tap to flip; drag sideways to grade. Sits inside an AnimatePresence whose `custom` is the side it leaves by. */
export function Flashcard({ card, onSwipe }: Props) {
  const [flipped, setFlipped] = useState(false)
  const dragged = useRef(false)
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-240, 240], [-12, 12])

  return (
    <motion.button
      type="button"
      variants={flight}
      initial="enter"
      animate="center"
      exit="exit"
      style={{ x, rotate }}
      drag="x"
      dragSnapToOrigin
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 45 }}
      onPointerDown={() => {
        dragged.current = false
      }}
      onDragStart={() => {
        dragged.current = true
      }}
      onDragEnd={(_, { offset }) => {
        if (Math.abs(offset.x) > SWIPE_THRESHOLD) onSwipe(offset.x < 0 ? 'left' : 'right')
      }}
      onClick={() => {
        // Letting go after a drag also counts as a click
        if (!dragged.current) setFlipped(!flipped)
        dragged.current = false
      }}
      className="absolute inset-0 bottom-4 cursor-pointer rounded-[30px] perspective-[1200px]"
    >
      <span
        className={cn(
          'ease-pa relative block h-full w-full transition-transform duration-600 transform-3d',
          flipped && 'rotate-y-180',
        )}
      >
        <Face
          hidden={flipped}
          className="bg-card items-center gap-2.5 p-5.5 text-center shadow-[0_0_0_1px_var(--line),0_24px_40px_-28px_rgb(30_50_90/.5)]"
        >
          <span
            className="absolute top-5 left-5.5 rounded-full px-2.5 py-1 text-[12px] font-bold"
            style={{ background: card.tint }}
          >
            {card.scene}
          </span>
          <b lang="es" className="display text-[40px] leading-[1.05] font-extrabold">
            {card.es}
          </b>
          <span className="text-tx-3 text-[13.5px]">{card.kind}</span>
          <span className="text-tx-3 absolute bottom-5 flex items-center gap-1.5 text-[12px]">
            <RotateCcw size={14} strokeWidth={1.8} aria-hidden="true" />
            Tap to see the meaning
          </span>
        </Face>

        <Face back hidden={!flipped} className="bg-blue gap-3.5 p-6 text-left text-white">
          <span className="lbl text-blue-on">Means</span>
          <b className="display text-[34px] leading-[1.05] font-extrabold">{card.en}</b>
          <span className="flex flex-col gap-1 rounded-[18px] bg-white/14 p-3.5">
            <span lang="es" className="text-[16px]">
              {card.example}
            </span>
            <span className="text-blue-on text-[13.5px]">{card.exampleEn}</span>
          </span>
          <span className="text-blue-on text-[12px]">{card.history}</span>
          <span className="sr-only">Tap to see the Spanish</span>
        </Face>
      </span>
    </motion.button>
  )
}
