import { Check, Lock, Mic } from 'lucide-react'
import { Stars } from '@/components/app/Stars'
import { PATH_STEP_Y, PATH_X, SCENES, type SceneStatus } from '@/data/demo'
import { cn } from '@/lib/utils'

const NODE = 64
/** Label width plus the gap between label and node */
const LABEL_SPACE = 148
const HEIGHT = (SCENES.length - 1) * PATH_STEP_Y + NODE + 30

/** A line through the middle of nodes `from` to `to`. */
function line(from: number, to: number) {
  return PATH_X.slice(from, to + 1)
    .map((x, i) => `${i === 0 ? 'M' : 'L'}${x + NODE / 2} ${(from + i) * PATH_STEP_Y + NODE / 2}`)
    .join(' ')
}

const LOOKS: Record<SceneStatus, { circle: string; icon: typeof Check; spoken: string }> = {
  done: { circle: 'bg-blue group-hover:bg-blue-h group-active:bg-blue-h text-white', icon: Check, spoken: 'done, 3 of 3 stars' },
  current: { circle: 'bg-coral group-hover:bg-coral-h group-active:bg-coral-h text-white', icon: Mic, spoken: 'in progress' },
  locked: { circle: 'bg-card-2 group-hover:bg-line group-active:bg-line text-tx-4', icon: Lock, spoken: 'locked' },
}

interface Props {
  status: Record<string, SceneStatus>
  /** Id of the scene whose sheet is open */
  selected: string | null
  onSelect: (id: string) => void
}

export function ScenePath({ status, selected, onSelect }: Props) {
  const firstOpen = SCENES.findIndex((s) => status[s.id] !== 'done')
  const reached = firstOpen === -1 ? SCENES.length - 1 : firstOpen

  return (
    <div className="relative mx-auto mt-1.5 w-[350px] max-w-[calc(100%-40px)] shrink-0" style={{ height: HEIGHT }}>
      <svg aria-hidden="true" width="320" height={HEIGHT} className="absolute top-0 left-0" fill="none" strokeWidth="4" strokeLinecap="round">
        <path d={line(reached, SCENES.length - 1)} className="stroke-line-2" strokeDasharray="2 10" />
        <path d={line(0, reached)} className="stroke-blue" />
      </svg>
      <ol>
        {SCENES.map(({ id, title, minutes }, i) => {
          const state = status[id]
          const { circle, icon: Icon, spoken } = LOOKS[state]
          const labelLeft = PATH_X[i] >= LABEL_SPACE
          return (
            <li
              key={id}
              className="animate-up absolute [animation-duration:.5s]"
              style={{ left: labelLeft ? PATH_X[i] - LABEL_SPACE : PATH_X[i], top: i * PATH_STEP_Y, animationDelay: `${i * 0.05}s` }}
            >
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`${title}, ${spoken}`}
                onClick={() => onSelect(id)}
                className={cn('group flex cursor-pointer items-center gap-3', labelLeft ? 'flex-row-reverse text-right' : 'text-left')}
              >
                <span
                  className={cn(
                    'relative grid size-16 shrink-0 place-items-center rounded-full transition duration-200 group-active:scale-[.97]',
                    circle,
                    state === 'current' ? 'shadow-[0_0_0_6px_var(--bg),0_0_0_8px_var(--coral)]' : 'shadow-[0_0_0_6px_var(--bg)]',
                    selected === id && 'scale-[1.08]',
                  )}
                >
                  {state === 'current' && (
                    <span className="animate-ring-coral absolute -inset-2 rounded-full [animation-duration:1.8s]" />
                  )}
                  <Icon size={state === 'locked' ? 22 : 26} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className={cn('flex w-[136px] flex-col', labelLeft ? 'items-end' : 'items-start')}>
                  <b className={cn('text-[13.5px] leading-[1.2]', state === 'locked' ? 'text-tx-3' : 'text-ink')}>{title}</b>
                  <span className="text-tx-3 text-[12px]">
                    {state === 'done' ? 'Done' : state === 'current' ? `You’re here · ${minutes} min` : `${minutes} min`}
                  </span>
                  {state === 'done' && (
                    <span className="mt-0.5 flex">
                      <Stars />
                    </span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
