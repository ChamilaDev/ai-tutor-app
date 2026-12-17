import { Lightbulb } from 'lucide-react'

export function HintBar({ id, children }: { id: string; children: string }) {
  return (
    <p
      id={id}
      role="status"
      className="animate-up bg-sun-soft text-sun-ink flex items-center gap-2.5 rounded-[14px] px-3 py-2.5 text-[13.5px] [animation-duration:.3s]"
    >
      <Lightbulb size={18} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
      {children}
    </p>
  )
}
