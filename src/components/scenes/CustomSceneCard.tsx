import { useEffect, useRef, useState } from 'react'
import { Mic, Pencil, Plus } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { TypingDots } from '@/components/app/TypingDots'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { CUSTOM_SCENE_IDEAS, TUTOR } from '@/data/demo'
import { buildScene, type CustomScene } from '@/lib/tutor'
import { useScenes } from '@/store/scenes'

function BuiltScene({ scene }: { scene: CustomScene }) {
  return (
    <div className="animate-pop bg-blue flex flex-col gap-2.5 rounded-[18px] p-3.5 text-white">
      <p className="lbl text-blue-on">New scene · about {scene.minutes} min</p>
      <h3 className="display text-[20px] leading-[1.15] font-bold">{scene.title}</h3>
      <p className="text-blue-on text-[13.5px]">{scene.who}</p>
      <ul className="flex flex-wrap gap-1.5">
        {scene.goals.map((goal) => (
          <li key={goal} className="rounded-full bg-white/12 px-2.5 py-[5px] text-[12px]">
            {goal}
          </li>
        ))}
      </ul>
      <ButtonLink to="/app/chat?scene=custom" variant="coral" size="sm" className="h-11">
        <Mic size={16} strokeWidth={1.8} aria-hidden="true" />
        Start talking
      </ButtonLink>
    </div>
  )
}

export function CustomSceneCard() {
  const latest = useScenes((s) => s.customScenes[0]) as CustomScene | undefined
  const addCustomScene = useScenes((s) => s.addCustomScene)
  const [text, setText] = useState(latest?.prompt ?? CUSTOM_SCENE_IDEAS[0].text)
  // Coming back from the chat shows the scene that was built before.
  const [phase, setPhase] = useState<'idle' | 'busy' | 'done'>(latest ? 'done' : 'idle')

  // Editing the text or leaving the screen drops a build that's still on its way.
  const build = useRef(0)
  useEffect(() => () => void (build.current += 1), [])

  const describe = (value: string) => {
    build.current += 1
    setText(value)
    setPhase('idle')
  }

  // The new scene is taller than the button it replaces: bring its Start button into view.
  const still = useReducedMotion()
  const result = useRef<HTMLDivElement>(null)
  const justBuilt = useRef(false)
  useEffect(() => {
    if (phase !== 'done' || !justBuilt.current) return
    justBuilt.current = false
    result.current?.scrollIntoView({ block: 'end', behavior: still ? 'auto' : 'smooth' })
  }, [phase, still])

  const start = async () => {
    const id = ++build.current
    setPhase('busy')
    const scene = await buildScene(text.trim())
    if (id !== build.current) return
    addCustomScene(scene)
    justBuilt.current = true
    setPhase('done')
  }

  return (
    <Card className="mx-5 mt-2.5 mb-6 flex shrink-0 flex-col gap-3 p-4.5">
      <div className="flex items-center gap-2.5">
        <span className="bg-coral-soft text-coral grid size-10 shrink-0 place-items-center rounded-full">
          <Pencil size={18} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-bold">Make your own scene</h2>
          <p className="text-tx-3 text-[12px]">Describe a real situation you’re nervous about.</p>
        </div>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-tx-2 text-[13.5px] font-semibold">What happens?</span>
        <textarea
          rows={2}
          value={text}
          onChange={(event) => describe(event.target.value)}
          className="border-line bg-soft focus:border-blue resize-none rounded-2xl border-[1.5px] px-3.5 py-3 outline-none"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        {CUSTOM_SCENE_IDEAS.map((idea) => (
          <Chip key={idea.label} className="min-h-[34px] px-3 text-[13px]" onClick={() => describe(idea.text)}>
            {idea.label}
          </Chip>
        ))}
      </div>

      {phase === 'idle' && (
        <Button size="sm" className="h-[46px] w-full" disabled={text.trim() === ''} onClick={() => void start()}>
          <Plus size={16} strokeWidth={1.8} aria-hidden="true" />
          Build this scene
        </Button>
      )}
      <div ref={result} aria-live="polite" className="scroll-mb-11 empty:-mt-3">
        {phase === 'busy' && (
          <div className="bg-card-2 flex h-[46px] items-center justify-center gap-2.5 rounded-full">
            <span aria-hidden="true" className="flex">
              <TypingDots label="" />
            </span>
            <span className="text-[13.5px] font-semibold">{TUTOR.name} is setting the scene…</span>
          </div>
        )}
        {phase === 'done' && latest && <BuiltScene scene={latest} />}
      </div>
    </Card>
  )
}
