import { useCallback, useEffect } from 'react'
import { tap } from '@/lib/haptics'
import { promptsFor, reply, type Message } from '@/lib/tutor'
import { useScenes } from '@/store/scenes'

const NOTHING: Message[] = []

/** One scene's conversation. Lucía answers whenever the last message is the learner's, also after a reload. */
export function useConversation(id: string) {
  const log = useScenes((s) => s.logs[id]) ?? NOTHING
  const { turn, ended } = useScenes((s) => s.progress[id]) ?? { turn: 0, ended: false }
  const typing = log.at(-1)?.from === 'learner'
  const count = log.length

  useEffect(() => useScenes.getState().startScene(id), [id])

  useEffect(() => {
    const { logs, progress, receiveReply } = useScenes.getState()
    const said = logs[id]?.at(-1)
    if (said?.from !== 'learner') return
    let left = false
    void reply(id, progress[id].turn, said.text).then((answer) => {
      if (!left) receiveReply(id, answer)
    })
    return () => {
      left = true
    }
  }, [id, count])

  const send = useCallback(
    (text: string, spoken = false) => {
      const line = text.trim()
      if (line === '') return
      tap()
      useScenes.getState().say(id, line, spoken)
    },
    [id],
  )

  return { log, typing, ended, send, ...promptsFor(id, turn) }
}
