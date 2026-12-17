import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChatHeader } from '@/components/chat/ChatHeader'
import { Composer } from '@/components/chat/Composer'
import { CorrectionSheet } from '@/components/chat/CorrectionSheet'
import { LearnerBubble, TutorBubble, TypingBubble } from '@/components/chat/MessageBubble'
import { describeScene, pickScene } from '@/components/chat/scene'
import { SceneComplete } from '@/components/chat/SceneComplete'
import { useConversation } from '@/components/chat/useConversation'
import { useMic } from '@/components/chat/useMic'
import { TUTOR, type Correction } from '@/data/demo'
import { stopSpeaking } from '@/lib/speech'
import { useApp } from '@/store/app'
import { useScenes } from '@/store/scenes'

export default function Chat() {
  const [params, setParams] = useSearchParams()
  // Decided once: finishing the scene makes another one "current", but this chat stays on its own.
  const [id] = useState(() => pickScene(params.get('scene')))
  const wanted = useRef({ params, setParams })
  useEffect(() => {
    // Keep the scene in the address, so a reload or coming back from the review shows the same conversation.
    if (wanted.current.params.get('scene') !== id) wanted.current.setParams({ scene: id }, { replace: true })
  }, [id])

  const scene = describeScene(id, useScenes((s) => s.customScenes[0]))
  const goalsDone = useScenes((s) => s.goalsDone[id]) ?? []
  const { log, typing, ended, suggestions, hint, send } = useConversation(id)
  const mic = useMic(suggestions[0] ?? '', (text) => send(text, true))

  const [translateAll, setTranslateAll] = useState(useApp.getState().settings.translate)
  /** Messages that do the opposite of `translateAll` */
  const [flipped, setFlipped] = useState<number[]>([])
  const [fix, setFix] = useState<Correction | null>(null)

  useEffect(() => stopSpeaking, [])

  // The list is a column-reverse scroller, so 0 is the newest message.
  const list = useRef<HTMLElement>(null)
  useEffect(() => {
    list.current?.scrollTo({ top: 0 })
  }, [log.length])

  // Only what happens from now on is read out, not the messages that were already there.
  const [seen, setSeen] = useState<number | null>(null)
  if (seen === null && log.length > 0) setSeen(log.length)
  const newest = log.at(-1)
  const corrected = log.at(-2)
  const isNew = seen !== null && log.length > seen

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ChatHeader
        scene={scene}
        goalsDone={goalsDone}
        translateAll={translateAll}
        onTranslateAll={() => {
          setTranslateAll(!translateAll)
          setFlipped([])
        }}
      />

      <main ref={list} className="app-scroll flex flex-col-reverse">
        <div className="flex flex-col gap-3 p-4">
          <p className="bg-card-2 text-tx-3 self-center rounded-full px-3 py-1 text-[12px]">{scene.caption}</p>
          <ol aria-label="Conversation" className="flex flex-col gap-3">
            {log.map((item, i) =>
              item.from === 'tutor' ? (
                <TutorBubble
                  key={i}
                  line={item}
                  translated={translateAll !== flipped.includes(i)}
                  onTranslate={() => setFlipped((f) => (f.includes(i) ? f.filter((n) => n !== i) : [...f, i]))}
                />
              ) : (
                <LearnerBubble key={i} said={item} onOpenFix={setFix} />
              ),
            )}
            {typing && <TypingBubble />}
          </ol>
          {ended && (
            <SceneComplete
              sceneId={id}
              summary={scene.summary}
              fixes={log.filter((m) => m.from === 'learner' && m.correction).length}
            />
          )}
        </div>
      </main>

      <div aria-live="polite" className="sr-only">
        {mic.heard !== null ? (
          'Listening'
        ) : typing ? (
          `${TUTOR.name} is typing`
        ) : isNew && newest?.from === 'tutor' ? (
          <>
            {corrected?.from === 'learner' && corrected.correction && '1 small fix. '}
            <span lang="es">{newest.es}</span>
            {ended && ' Scene complete.'}
          </>
        ) : null}
      </div>

      <Composer suggestions={suggestions} hint={hint} typing={typing} ended={ended} mic={mic} onSend={send} />
      <CorrectionSheet correction={fix} scene={scene.title} onClose={() => setFix(null)} />
    </div>
  )
}
