import { Check, Lock, Mic, Volume2 } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { ButtonLink } from '@/components/ui/Button'
import { IconButton } from '@/components/ui/IconButton'
import { Sheet } from '@/components/ui/Sheet'
import { SCENES, type Scene } from '@/data/demo'
import { speak } from '@/lib/speech'
import { cn } from '@/lib/utils'
import { useScenes } from '@/store/scenes'

function SceneDetails({ scene }: { scene: Scene }) {
  const status = useScenes((s) => s.status)
  const goalsDone = useScenes((s) => s.goalsDone)
  const restartScene = useScenes((s) => s.restartScene)
  const state = status[scene.id]
  const current = SCENES.find((s) => status[s.id] === 'current')

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3.5">
        <Avatar initials={scene.initials} tint={scene.tint} size={56} />
        <div className="flex-1">
          <p className="lbl">
            Scene {SCENES.indexOf(scene) + 1} · {scene.minutes} min
          </p>
          <h2 className="display text-[20px] leading-[1.15] font-bold">{scene.title}</h2>
          <p className="text-tx-2 text-[13.5px]">{scene.who}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="lbl">You’ll practise</h3>
        <ul className="flex flex-col gap-2">
          {scene.goals.map((goal, i) => {
            const done = state === 'done' || goalsDone[scene.id]?.includes(i)
            return (
              <li key={goal} className="flex items-center gap-2.5 text-[13.5px]">
                <span
                  className={cn(
                    'grid size-[22px] shrink-0 place-items-center rounded-full',
                    done ? 'bg-green text-white' : 'text-transparent shadow-[inset_0_0_0_1.5px_var(--line-2)]',
                  )}
                >
                  <Check size={12} strokeWidth={2.4} aria-hidden="true" />
                </span>
                {goal}
                {done && <span className="sr-only">(done)</span>}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="bg-soft flex items-center gap-2.5 rounded-[18px] p-2">
        <IconButton aria-label="Hear this line" onClick={() => void speak(scene.sampleLine)}>
          <Volume2 size={18} strokeWidth={1.8} aria-hidden="true" />
        </IconButton>
        <p lang="es" className="text-[13.5px] italic">
          {scene.sampleLine}
        </p>
      </div>

      {state === 'locked' ? (
        <p className="bg-card-2 text-tx-2 flex h-13 items-center justify-center gap-2 rounded-full text-[13.5px]">
          <Lock size={16} strokeWidth={1.8} aria-hidden="true" />
          Finish “{current?.title}” to unlock
        </p>
      ) : (
        <ButtonLink
          variant="coral"
          className="w-full"
          to={state === 'current' ? '/app/chat' : `/app/chat?scene=${scene.id}`}
          onClick={() => {
            if (state === 'done') restartScene(scene.id)
          }}
        >
          <Mic size={18} strokeWidth={1.8} aria-hidden="true" />
          {state === 'done' ? 'Practise again' : 'Continue scene'}
        </ButtonLink>
      )}
    </div>
  )
}

/** Details of the tapped scene; `scene` is null while closed. */
export function SceneSheet({ scene, onClose }: { scene: Scene | null; onClose: () => void }) {
  return (
    <Sheet open={scene !== null} onClose={onClose} label={scene?.title ?? 'Scene'}>
      {scene && <SceneDetails scene={scene} />}
    </Sheet>
  )
}
