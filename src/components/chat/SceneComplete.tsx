import { ArrowRight } from 'lucide-react'
import { Stars } from '@/components/app/Stars'
import { ButtonLink } from '@/components/ui/Button'

interface Props {
  sceneId: string
  summary: string
  fixes: number
}

export function SceneComplete({ sceneId, summary, fixes }: Props) {
  return (
    <section
      aria-labelledby="scene-complete"
      className="animate-pop bg-green-soft text-green-ink flex flex-col gap-2.5 rounded-[22px] p-4"
    >
      <div className="flex items-center gap-2.5">
        <Stars size="md" />
        <h2 id="scene-complete" className="font-bold">
          Scene complete
        </h2>
      </div>
      <p className="text-[13.5px]">
        {summary} {fixes === 0 ? 'Nothing to fix.' : `${fixes} ${fixes === 1 ? 'thing' : 'things'} to fix.`}
      </p>
      <ButtonLink to={`/app/review?scene=${sceneId}`} size="sm" className="h-11">
        See how you did
        <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
      </ButtonLink>
    </section>
  )
}
