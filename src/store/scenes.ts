import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { CAFE, SCENES, type SceneStatus } from '@/data/demo'
import type { CustomScene } from '@/lib/tutor'
import { registerStore, STORAGE_PREFIX } from '@/store/reset'

export type Message =
  | { from: 'tutor'; es: string; en: string }
  /** `fix` is the part of the text that was wrong; `spoken` means said out loud, not typed or tapped. */
  | { from: 'learner'; text: string; fix?: string; spoken?: boolean }

interface ScenesState {
  status: Record<string, SceneStatus>
  /** Conversation per scene id ("custom" for the learner's own scene) */
  logs: Record<string, Message[]>
  /** Indexes into the scene's goals, per scene id */
  goalsDone: Record<string, number[]>
  /** Newest first; /app/chat?scene=custom plays the first one */
  customScenes: CustomScene[]
  addMessages: (id: string, messages: Message[]) => void
  completeGoals: (id: string, goals: number[]) => void
  /** Marks the scene done and unlocks the next one. */
  finishScene: (id: string) => void
  /** Clears the conversation so it can be practised again. A finished scene stays finished. */
  restartScene: (id: string) => void
  addCustomScene: (scene: CustomScene) => void
}

const allGoals = (id: string) => SCENES.find((s) => s.id === id)?.goals.map((_, i) => i) ?? []

const initialGoals = Object.fromEntries(
  SCENES.map(({ id, status }) => [
    id,
    status === 'done' ? allGoals(id) : status === 'current' ? allGoals(id).slice(0, CAFE.objectivesDoneAtStart) : [],
  ]),
)

export const useScenes = create<ScenesState>()(
  persist(
    (set) => ({
      status: Object.fromEntries(SCENES.map(({ id, status }) => [id, status])),
      logs: {},
      goalsDone: initialGoals,
      customScenes: [],
      addMessages: (id, messages) => set((s) => ({ logs: { ...s.logs, [id]: [...(s.logs[id] ?? []), ...messages] } })),
      completeGoals: (id, goals) =>
        set((s) => ({ goalsDone: { ...s.goalsDone, [id]: [...new Set([...(s.goalsDone[id] ?? []), ...goals])] } })),
      finishScene: (id) =>
        set((s) => {
          const at = SCENES.findIndex((scene) => scene.id === id)
          if (at === -1) return s
          const status: Record<string, SceneStatus> = { ...s.status, [id]: 'done' }
          const next = SCENES[at + 1]
          if (next && status[next.id] === 'locked') status[next.id] = 'current'
          return { status, goalsDone: { ...s.goalsDone, [id]: allGoals(id) } }
        }),
      restartScene: (id) => set((s) => ({ logs: { ...s.logs, [id]: [] }, goalsDone: { ...s.goalsDone, [id]: [] } })),
      addCustomScene: (scene) =>
        set((s) => ({
          customScenes: [scene, ...s.customScenes],
          logs: { ...s.logs, custom: [] },
          goalsDone: { ...s.goalsDone, custom: [] },
        })),
    }),
    { name: `${STORAGE_PREFIX}scenes`, storage: createJSONStorage(() => sessionStorage) },
  ),
)

registerStore(useScenes)
