import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { CAFE, SCENES, type SceneStatus } from '@/data/demo'
import { opening, type CustomScene, type Message, type TutorReply } from '@/lib/tutor'
import { registerStore, STORAGE_PREFIX } from '@/store/reset'

interface Progress {
  /** Which turn of the conversation comes next */
  turn: number
  /** The conversation has ended */
  ended: boolean
}

interface ScenesState {
  status: Record<string, SceneStatus>
  /** Conversation per scene id ("custom" for the learner's own scene) */
  logs: Record<string, Message[]>
  progress: Record<string, Progress>
  /** Indexes into the scene's goals, per scene id */
  goalsDone: Record<string, number[]>
  /** Newest first; /app/chat?scene=custom plays the first one */
  customScenes: CustomScene[]
  /** Puts the opening lines in place, unless the conversation is already under way. */
  startScene: (id: string) => void
  /** Starts the conversation over. A finished scene stays finished on the path. */
  restartScene: (id: string) => void
  /** Adds what the learner said. Ignored while a reply is on its way or after the end. */
  say: (id: string, text: string, spoken: boolean) => void
  /** Adds the tutor's answer, with the feedback on the learner's last message. */
  receiveReply: (id: string, answer: TutorReply) => void
  addCustomScene: (scene: CustomScene) => void
}

const allGoals = (id: string) => SCENES.find((s) => s.id === id)?.goals.map((_, i) => i) ?? []

/** The café opens with the drink already ordered. */
const openingGoals = (id: string) => (id === 'cafe' ? allGoals(id).slice(0, CAFE.objectivesDoneAtStart) : [])

type Conversations = Pick<ScenesState, 'logs' | 'progress' | 'goalsDone'>

const fresh = (s: Conversations, id: string): Conversations => ({
  logs: { ...s.logs, [id]: opening(id) },
  progress: { ...s.progress, [id]: { turn: 0, ended: false } },
  goalsDone: { ...s.goalsDone, [id]: openingGoals(id) },
})

/** Marks a scene done and unlocks the next one. */
function finish(status: Record<string, SceneStatus>, id: string): Record<string, SceneStatus> {
  const at = SCENES.findIndex((scene) => scene.id === id)
  if (at === -1) return status
  const next = SCENES.at(at + 1)
  return { ...status, [id]: 'done', ...(next && status[next.id] === 'locked' && { [next.id]: 'current' }) }
}

export const useScenes = create<ScenesState>()(
  persist(
    (set) => ({
      status: Object.fromEntries(SCENES.map(({ id, status }) => [id, status])),
      logs: {},
      progress: {},
      goalsDone: Object.fromEntries(SCENES.map(({ id, status }) => [id, status === 'done' ? allGoals(id) : openingGoals(id)])),
      customScenes: [],
      startScene: (id) => set((s) => (s.logs[id] ? s : fresh(s, id))),
      restartScene: (id) => set((s) => fresh(s, id)),
      say: (id, text, spoken) =>
        set((s) => {
          const log = s.logs[id]
          if (!log || log.at(-1)?.from === 'learner' || s.progress[id].ended) return s
          return { logs: { ...s.logs, [id]: [...log, { from: 'learner', text, spoken }] } }
        }),
      receiveReply: (id, { reply, correction, objectivesDone, nextTurn, done }) =>
        set((s) => {
          const log = s.logs[id]
          const said = log.at(-1)
          if (said?.from !== 'learner') return s
          const understood = nextTurn > s.progress[id].turn
          return {
            logs: { ...s.logs, [id]: [...log.slice(0, -1), { ...said, understood, correction }, { from: 'tutor', ...reply }] },
            progress: { ...s.progress, [id]: { turn: nextTurn, ended: done } },
            goalsDone: { ...s.goalsDone, [id]: [...new Set([...s.goalsDone[id], ...objectivesDone])] },
            status: done ? finish(s.status, id) : s.status,
          }
        }),
      addCustomScene: (scene) => set((s) => ({ customScenes: [scene, ...s.customScenes], ...fresh(s, 'custom') })),
    }),
    { name: `${STORAGE_PREFIX}scenes`, version: 1, storage: createJSONStorage(() => sessionStorage) },
  ),
)

registerStore(useScenes)
