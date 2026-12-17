import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import type { DECKS } from '@/data/demo'

export function DeckRow({ deck }: { deck: (typeof DECKS)[number] }) {
  const { name, initials, tint, learned, total } = deck
  return (
    <Card className="flex items-center gap-3 px-3.5 py-3">
      <Avatar initials={initials} tint={tint} size={42} className="text-[13px]!" />
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="text-[13.5px] font-bold">{name}</h3>
        <ProgressBar value={learned / total} label={`${name}: words learned`} height={6} />
      </div>
      <span className="text-tx-3 min-w-11 text-right text-[12px]">
        {learned}/{total}
      </span>
    </Card>
  )
}
