import { ChartLine, Copy, House, Mic, Route, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TUTOR } from '@/data/demo'
import { cn } from '@/lib/utils'

interface TabProps {
  to: string
  label: string
  icon: LucideIcon
  active: string
  iconClass?: string
}

function Tab({ to, label, icon: Icon, active, iconClass }: TabProps) {
  const on = to === active
  return (
    <Link
      to={to}
      aria-current={on ? 'page' : undefined}
      className={cn(
        'hover:text-blue active:text-blue flex w-[62px] flex-col items-center gap-[3px] pt-1.5 text-[11px] font-bold transition-colors',
        on ? 'text-blue' : 'text-tx-3',
      )}
    >
      <Icon size={22} strokeWidth={on ? 2.3 : 1.8} className={iconClass} aria-hidden="true" />
      {label}
    </Link>
  )
}

/** `active` is the path of the tab on screen. */
export function TabBar({ active }: { active: string }) {
  return (
    <nav
      aria-label="Main"
      className="border-line relative z-10 flex h-[calc(62px+max(22px,env(safe-area-inset-bottom)))] shrink-0 items-start justify-around border-t bg-white/95 px-2 pt-2 backdrop-blur-md"
    >
      <Tab to="/app/today" label="Today" icon={House} active={active} />
      <Tab to="/app/scenes" label="Scenes" icon={Route} active={active} />
      <Link to="/app/chat" aria-label={`Talk to ${TUTOR.name}`} className="group flex w-[62px] justify-center rounded-full pt-1.5">
        <span className="bg-coral group-hover:bg-coral-h group-active:bg-coral-h -mt-[18px] grid size-[58px] place-items-center rounded-full text-white shadow-[0_10px_24px_-8px_rgb(228_81_47/.6),0_0_0_5px_var(--bg)] transition group-active:scale-[.97]">
          <Mic size={26} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </Link>
      <Tab to="/app/words" label="Words" icon={Copy} iconClass="-scale-x-100" active={active} />
      <Tab to="/app/progress" label="Progress" icon={ChartLine} active={active} />
    </nav>
  )
}
