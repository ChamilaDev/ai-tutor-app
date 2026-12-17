import { Check, Copy, Mic, Volume2, type LucideIcon } from 'lucide-react'
import { TODAY_TASKS } from '@/data/demo'
import { tap } from '@/lib/haptics'
import { cn } from '@/lib/utils'
import { useApp } from '@/store/app'

const LOOKS: Record<string, { icon: LucideIcon; look: string }> = {
  cards: { icon: Copy, look: 'bg-sun-soft text-sun-ink [&>svg]:-scale-x-100' },
  speaker: { icon: Volume2, look: 'bg-green-soft text-green-ink' },
  mic: { icon: Mic, look: 'bg-coral-soft text-coral-ink' },
}

export function TaskList() {
  const tasksDone = useApp((s) => s.tasksDone)
  const toggleTask = useApp((s) => s.toggleTask)

  return (
    <section aria-labelledby="also-today" className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 id="also-today" className="text-[15px] font-bold">
          Also today
        </h2>
        <span aria-live="polite" className="text-tx-3 text-[12px]">
          {tasksDone.length} of {TODAY_TASKS.length} done
        </span>
      </div>
      {TODAY_TASKS.map(({ id, title, detail, icon }) => {
        const done = tasksDone.includes(id)
        const { icon: Icon, look } = LOOKS[icon]
        return (
          <button
            key={id}
            type="button"
            role="checkbox"
            aria-checked={done}
            onClick={() => {
              tap()
              toggleTask(id)
            }}
            className={cn(
              'card hover:bg-soft active:bg-soft flex w-full cursor-pointer items-center gap-3 px-3.5 py-3 text-left transition-[opacity,background-color] duration-250',
              done && 'opacity-60',
            )}
          >
            <span className={cn('grid size-11 shrink-0 place-items-center rounded-full', look)}>
              <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="flex flex-1 flex-col">
              <b className={cn('text-[13.5px]', done && 'line-through')}>{title}</b>
              <span className="text-tx-3 text-[12px]">{detail}</span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'grid size-[26px] place-items-center rounded-full transition-colors duration-250',
                done ? 'bg-green text-white' : 'text-transparent shadow-[inset_0_0_0_1.5px_var(--line-2)]',
              )}
            >
              <Check size={14} strokeWidth={2.2} />
            </span>
          </button>
        )
      })}
    </section>
  )
}
