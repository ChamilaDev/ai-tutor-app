import { Mic } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Avatar } from '@/components/ui/Avatar'
import { SCENES } from '@/data/demo'
import { cn } from '@/lib/utils'
import { useScenes } from '@/store/scenes'

function Cup() {
  return (
    <svg aria-hidden="true" width="92" height="92" viewBox="0 0 92 92" className="absolute top-2.5 right-3">
      <path d="M22 38h42v18a20 20 0 0 1-20 20h-2a20 20 0 0 1-20-20z" className="fill-white" />
      <path d="M64 44h6a8 8 0 0 1 0 16h-7" fill="none" className="stroke-white" strokeWidth="6" />
      <path
        d="M34 16c-4 6 4 8 0 14 M46 12c-4 7 4 9 0 16"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-blue animate-float [animation-duration:2.6s]"
      />
      <rect x="18" y="78" width="54" height="6" rx="3" className="fill-white" />
    </svg>
  )
}

/** The blue card that picks up the current scene. */
export function ContinueCard() {
  const status = useScenes((s) => s.status)
  const goalsDone = useScenes((s) => s.goalsDone)
  const current = SCENES.find((s) => status[s.id] === 'current')
  // Once the whole unit is finished, offer the café again.
  const scene = current ?? SCENES.find((s) => s.id === 'cafe')!
  const cafe = scene.id === 'cafe'
  const done = goalsDone[scene.id] ?? []

  return (
    <Link
      to={current ? '/app/chat' : `/app/chat?scene=${scene.id}`}
      className="bg-blue hover:bg-blue-h active:bg-blue-h press relative block overflow-hidden rounded-[28px] p-5 text-white"
    >
      <span aria-hidden="true" className="bg-sun absolute -top-6 -right-[26px] size-[150px] rounded-full" />
      {cafe ? <Cup /> : <Avatar initials={scene.initials} tint="#ffffff" size={72} className="absolute top-5 right-5" />}
      <span className="relative flex max-w-[220px] flex-col gap-1.5">
        <span className="lbl text-blue-on">
          {current ? 'Continue' : 'Practise again'} · Scene {SCENES.indexOf(scene) + 1}
        </span>
        <b className="display text-[24px] leading-[1.15] font-bold">{cafe ? 'At a café in Madrid' : scene.title}</b>
        <span className="text-blue-on max-w-[195px] text-[13.5px]">
          {cafe ? 'Order breakfast with Lucía and pay at the counter.' : `Talk to ${scene.who}.`}
        </span>
      </span>
      <span className="relative mt-4.5 flex items-center gap-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          {scene.goals.map((goal, i) => (
            <span key={goal} className={cn('h-1.5 w-[26px] rounded-full', done.includes(i) ? 'bg-sun' : 'bg-white/25')} />
          ))}
        </span>
        <span className="text-blue-on flex-1 text-[12px]">
          {done.length} of {scene.goals.length} goals
        </span>
        <span className="text-blue flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-[14px] font-bold">
          <Mic size={16} strokeWidth={1.8} aria-hidden="true" />
          {current ? 'Continue' : 'Practise'}
        </span>
      </span>
    </Link>
  )
}
