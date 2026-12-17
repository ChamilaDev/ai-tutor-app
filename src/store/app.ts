import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { setSpeakingSpeed, type SpeakingSpeed } from '@/lib/speech'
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

export interface Settings {
  /** How fast Lucía talks */
  speed: SpeakingSpeed
  /** Start conversations with the English under every message */
  translate: boolean
}

interface AppState {
  onboarding: Onboarding
  settings: Settings
  signedIn: boolean
  /** Ids from TODAY_TASKS */
  tasksDone: string[]
  /** The week strip under the streak pill. Not saved between reloads. */
  streakOpen: boolean
  setOnboarding: (answers: Partial<Onboarding>) => void
  setSettings: (change: Partial<Settings>) => void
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
      settings: { speed: 'normal', translate: false },
      signedIn: false,
      tasksDone: [],
      streakOpen: false,
      setOnboarding: (answers) => set((s) => ({ onboarding: { ...s.onboarding, ...answers } })),
      setSettings: (change) => set((s) => ({ settings: { ...s.settings, ...change } })),
      signIn: () => set({ signedIn: true }),
      toggleTask: (id) =>
        set((s) => ({ tasksDone: s.tasksDone.includes(id) ? s.tasksDone.filter((t) => t !== id) : [...s.tasksDone, id] })),
      setStreakOpen: (streakOpen) => set({ streakOpen }),
      reset: resetAllStores,
    }),
    {
      name: `${STORAGE_PREFIX}app`,
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ onboarding, settings, signedIn, tasksDone }) => ({ onboarding, settings, signedIn, tasksDone }),
    },
  ),
)

registerStore(useApp)

// The voice follows the setting, including after a reload or a reset.
setSpeakingSpeed(useApp.getState().settings.speed)
useApp.subscribe((s) => setSpeakingSpeed(s.settings.speed))
