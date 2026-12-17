import { Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { TUTOR } from '@/data/demo'
import type { Grade } from '@/store/words'

interface Props {
  grades: Grade[]
  onAgain: () => void
}

export function ReviewDone({ grades, onAgain }: Props) {
  const count = (grade: Grade) => grades.filter((g) => g === grade).length
  return (
    <Card className="animate-pop flex flex-col items-center gap-3 px-5.5 py-7 text-center">
      <span className="bg-green-soft text-green grid size-18 place-items-center rounded-full">
        <Check size={34} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h2 className="display text-[20px] font-bold">Review done for today</h2>
      <p className="text-tx-2 text-[13.5px]">
        {count('good')} got it, {count('hard')} hard, {count('again')} to see again. {TUTOR.name} will use the tricky ones in
        your next scene.
      </p>
      <Button variant="outline" size="sm" onClick={onAgain}>
        Go through them again
      </Button>
    </Card>
  )
}
