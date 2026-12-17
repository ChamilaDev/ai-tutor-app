import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { tap } from '@/lib/haptics'
import type { Review } from '@/lib/tutor'
import { showToast } from '@/store/toast'
import { useWords } from '@/store/words'

interface Props {
  words: Review['newWords']
  /** Title of the scene they come from */
  scene: string
}

export function NewWords({ words, scene }: Props) {
  const saved = useWords((s) => s.saved)
  const saveWords = useWords((s) => s.saveWords)
  const [picked, setPicked] = useState(() => words.map((word) => word.es))
  const added = words.some((word) => saved.some((old) => old.es === word.es))

  const toggle = (es: string) => setPicked((p) => (p.includes(es) ? p.filter((word) => word !== es) : [...p, es]))

  const add = () => {
    tap()
    saveWords(words.filter((word) => picked.includes(word.es)).map((word) => ({ ...word, scene })))
    showToast(`${picked.length} ${picked.length === 1 ? 'word' : 'words'} added to your review deck`)
  }

  return (
    <section aria-labelledby="new-words" className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 id="new-words" className="text-[15px] font-bold">
          New words
        </h2>
        {!added && <span className="text-tx-3 text-[12px]">Tap to pick</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {words.map(({ es, en }) => (
          <Chip
            key={es}
            selected={added ? saved.some((word) => word.es === es) : picked.includes(es)}
            disabled={added}
            onClick={() => toggle(es)}
            className="text-[14px] disabled:cursor-default"
          >
            <span lang="es">{es}</span>
            <span className="text-tx-2 text-[12px] font-medium">{en}</span>
          </Chip>
        ))}
      </div>
      <Button variant="outline" size="sm" className="h-[46px]" disabled={added || picked.length === 0} onClick={add}>
        {added ? 'Added to Words' : `Add ${picked.length} to my review deck`}
      </Button>
    </section>
  )
}
