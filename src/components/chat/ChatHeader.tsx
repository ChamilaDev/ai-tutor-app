import { Check, ChevronLeft, Languages } from 'lucide-react'
import type { ChatScene } from '@/components/chat/scene'
import { Avatar } from '@/components/ui/Avatar'
import { IconButton } from '@/components/ui/IconButton'
import { useGoBack } from '@/lib/navigation'
import { cn } from '@/lib/utils'

interface Props {
  scene: ChatScene
  goalsDone: number[]
  translateAll: boolean
  onTranslateAll: () => void
}

/** Short goals share the row. Long ones shrink to their number, except the one you're working on. */
function GoalPills({ goals, done }: { goals: string[]; done: number[] }) {
  const long = goals.some((goal) => goal.length > 10)
  const firstOpen = goals.findIndex((_, i) => !done.includes(i))
  const next = firstOpen === -1 ? goals.length - 1 : firstOpen

  return (
    <ul aria-label="Goals" className="flex gap-1.5">
      {goals.map((goal, i) => {
        const isDone = done.includes(i)
        const short = long && i !== next
        return (
          <li
            key={goal}
            className={cn(
              'flex h-[30px] items-center gap-1.5 rounded-full px-2.5 text-[12px] font-bold whitespace-nowrap transition-colors duration-300',
              isDone ? 'bg-blue text-white' : 'bg-card-2 text-tx-3',
              !short && 'flex-1',
            )}
          >
            <span aria-hidden="true" className="grid w-3.5 place-items-center">
              {isDone ? <Check size={13} strokeWidth={2.6} /> : i + 1}
            </span>
            <span className={cn(short && 'sr-only')}>{goal}</span>
            {isDone && <span className="sr-only">(done)</span>}
          </li>
        )
      })}
    </ul>
  )
}

export function ChatHeader({ scene, goalsDone, translateAll, onTranslateAll }: Props) {
  const goBack = useGoBack('/app/today')
  return (
    <header className="border-line safe-top flex shrink-0 flex-col gap-3 border-b px-4">
      <div className="flex items-center gap-3">
        <IconButton aria-label="Back" onClick={goBack}>
          <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
        </IconButton>
        <span className="relative">
          <Avatar initials={scene.initials} tint={scene.tint} size={44} />
          <span className="bg-green absolute right-0 bottom-0 size-3 rounded-full shadow-[0_0_0_2px_var(--bg)]" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-bold">{scene.name}</h1>
          <p className="text-tx-3 truncate text-[12px]">{scene.role}</p>
        </div>
        <IconButton
          aria-label="Show all translations"
          aria-pressed={translateAll}
          onClick={onTranslateAll}
          className={translateAll ? 'bg-blue hover:bg-blue-h active:bg-blue-h text-white' : 'text-blue'}
        >
          <Languages size={20} strokeWidth={1.8} aria-hidden="true" />
        </IconButton>
      </div>
      <div className="pb-2.5">
        <GoalPills goals={scene.goals} done={goalsDone} />
      </div>
    </header>
  )
}
