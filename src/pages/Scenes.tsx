import { useState } from 'react'
import { List } from 'lucide-react'
import { ScreenHeader } from '@/components/app/ScreenHeader'
import { CustomSceneCard } from '@/components/scenes/CustomSceneCard'
import { ScenePath } from '@/components/scenes/ScenePath'
import { SceneSheet } from '@/components/scenes/SceneSheet'
import { IconButton } from '@/components/ui/IconButton'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { SCENES, UNIT } from '@/data/demo'
import { useScenes } from '@/store/scenes'
import { showToast } from '@/store/toast'

export default function Scenes() {
  const status = useScenes((s) => s.status)
  const [selected, setSelected] = useState<string | null>(null)
  const done = SCENES.filter((s) => status[s.id] === 'done').length

  return (
    <>
      <ScreenHeader
        eyebrow={`${UNIT.language} · Unit ${UNIT.number} of ${UNIT.of}`}
        title={UNIT.title}
        action={
          <IconButton aria-label="All units" onClick={() => showToast(`Finish this unit to open unit ${UNIT.number + 1}`, 'info')}>
            <List size={20} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
        }
      />
      <div className="flex shrink-0 items-center gap-2.5 px-5 pb-2.5">
        <ProgressBar value={done / SCENES.length} label="Scenes finished" className="flex-1" />
        <span className="text-tx-2 text-[12px] font-bold">
          {done} of {SCENES.length} scenes
        </span>
      </div>
      <main className="app-scroll flex flex-col overflow-x-hidden pt-2">
        <ScenePath status={status} selected={selected} onSelect={setSelected} />
        <CustomSceneCard />
      </main>
      <SceneSheet scene={SCENES.find((s) => s.id === selected) ?? null} onClose={() => setSelected(null)} />
    </>
  )
}
