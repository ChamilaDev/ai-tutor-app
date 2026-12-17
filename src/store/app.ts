import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { registerStore, resetAllStores, STORAGE_PREFIX } from '@/store/reset'

export interface Onboarding {
  /** Language code from LANGUAGES */
  language: string
  reasons: string[]
  /** Index into LEVELS */
  level: number
  /** Minutes a day, from DAILY_GOALS */
  goal: number
}

interface AppState {
  onboarding: Onboarding
  signedIn: boolean
  /** Ids from TODAY_TASKS */
  tasksDone: string[]
  /** The week strip under the streak pill. Not saved between reloads. */
  streakOpen: boolean
  setOnboarding: (answers: Partial<Onboarding>) => void
  signIn: () => void
  toggleTask: (id: string) => void
  setStreakOpen: (open: boolean) => void
  /** Clears every store, not just this one. */
  reset: () => void
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      onboarding: { language: 'es', reasons: ['Travel'], level: 1, goal: 15 },
      signedIn: false,
      tasksDone: [],
      streakOpen: false,
      setOnboarding: (answers) => set((s) => ({ onboarding: { ...s.onboarding, ...answers } })),
      signIn: () => set({ signedIn: true }),
      toggleTask: (id) =>
        set((s) => ({ tasksDone: s.tasksDone.includes(id) ? s.tasksDone.filter((t) => t !== id) : [...s.tasksDone, id] })),
      setStreakOpen: (streakOpen) => set({ streakOpen }),
      reset: resetAllStores,
    }),
    {
      name: `${STORAGE_PREFIX}app`,
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ onboarding, signedIn, tasksDone }) => ({ onboarding, signedIn, tasksDone }),
    },
  ),
)

registerStore(useApp)
