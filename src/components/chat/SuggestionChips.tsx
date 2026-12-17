import { Chip } from '@/components/ui/Chip'
import { cn } from '@/lib/utils'

interface Props {
  suggestions: string[]
  /** Keeps its space while Lucía types, so the composer doesn't jump */
  hidden: boolean
  onSay: (text: string) => void
}

export function SuggestionChips({ suggestions, hidden, onSay }: Props) {
  return (
    <div className={cn('flex flex-col gap-1.5', hidden && 'invisible')}>
      <p id="say-one" className="text-tx-3 text-[12px]">
        Say one of these, or anything you like
      </p>
      <div
        role="group"
        aria-labelledby="say-one"
        className="-mx-4 -my-0.5 flex [scrollbar-width:none] gap-2 overflow-x-auto overscroll-x-contain px-4 py-0.5 [&::-webkit-scrollbar]:hidden"
      >
        {suggestions.map((text) => (
          <Chip key={text} lang="es" className="text-[14px]" onClick={() => onSay(text)}>
            {text}
          </Chip>
        ))}
      </div>
    </div>
  )
}
