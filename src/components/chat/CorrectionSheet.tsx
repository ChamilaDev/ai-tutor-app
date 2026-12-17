import { ArrowRight, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Sheet } from '@/components/ui/Sheet'
import type { Correction } from '@/data/demo'
import { tap } from '@/lib/haptics'
import { showToast } from '@/store/toast'
import { useWords } from '@/store/words'

/** Bold Spanish wherever the pattern matches. The pattern needs one capturing group. */
function Highlight({ text, pattern }: { text: string; pattern: RegExp }) {
  return text.split(pattern).map((part, i) =>
    i % 2 === 1 ? (
      <b key={i} lang="es" className="text-ink">
        {part}
      </b>
    ) : (
      part
    ),
  )
}

function CorrectionDetails({ correction, scene, onClose }: { correction: Correction; scene: string; onClose: () => void }) {
  const { wrong, right, rightEn, example, exampleEn, why, pattern, except, natural } = correction
  const saved = useWords((s) => s.saved.some((word) => word.es === right))
  const saveWords = useWords((s) => s.saveWords)

  const save = () => {
    tap()
    saveWords([{ es: right, en: rightEn, kind: 'phrase', example, exampleEn, scene }])
    showToast(`“${right}” added to your words`)
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="lbl text-coral-ink">Small fix</h2>
      <p className="display flex flex-wrap items-center gap-x-3 text-[26px] leading-[1.2]">
        <span className="sr-only">Instead of</span>
        <del lang="es" className="text-tx-3 decoration-coral font-bold">
          {wrong}
        </del>
        <ArrowRight size={20} strokeWidth={1.8} aria-hidden="true" />
        <span className="sr-only">say</span>
        <ins lang="es" className="text-green font-extrabold no-underline">
          {right}
        </ins>
      </p>
      <p className="text-tx-2">
        <Highlight text={why} pattern={/“([^”]+)”/} />
      </p>

      {pattern && (
        <div className="bg-soft flex flex-col gap-2 rounded-[18px] p-3.5">
          <h3 className="lbl">Same pattern</h3>
          <p lang="es" className="text-[13.5px]">
            <Highlight text={pattern} pattern={/\b(una)\b/} />
          </p>
          {except && (
            <p className="text-tx-3 text-[13.5px]">
              <Highlight text={except} pattern={/\b(el \p{L}+)/u} />
            </p>
          )}
        </div>
      )}

      {natural && (
        <div className="bg-blue-soft text-sky-ink flex items-start gap-2.5 rounded-[18px] px-3.5 py-3 text-[13.5px]">
          <Lightbulb size={18} strokeWidth={1.8} className="text-blue shrink-0" aria-hidden="true" />
          <p>
            Sounds more natural in Spain: <b lang="es">“{natural}”</b>
          </p>
        </div>
      )}

      <div className="flex gap-2.5">
        <Button variant="outline" className="flex-1" disabled={saved} onClick={save}>
          {saved ? 'Saved' : 'Save to words'}
        </Button>
        <Button className="flex-1" onClick={onClose}>
          Got it
        </Button>
      </div>
    </div>
  )
}

interface Props {
  /** Null while closed */
  correction: Correction | null
  /** Title of the scene, kept with the saved word */
  scene: string
  onClose: () => void
}

export function CorrectionSheet({ correction, scene, onClose }: Props) {
  return (
    <Sheet open={correction !== null} onClose={onClose} label="Correction">
      {correction && <CorrectionDetails correction={correction} scene={scene} onClose={onClose} />}
    </Sheet>
  )
}
