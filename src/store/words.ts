import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { registerStore, STORAGE_PREFIX } from '@/store/reset'

export interface SavedWord {
  es: string
  en: string
  /** Title of the scene it came from */
  scene: string
}

interface WordsState {
  saved: SavedWord[]
  /** Skips words that are already saved. */
  saveWords: (words: SavedWord[]) => void
}

export const useWords = create<WordsState>()(
  persist(
    (set) => ({
      saved: [],
      saveWords: (words) =>
        set((s) => ({ saved: [...s.saved, ...words.filter((word) => !s.saved.some((old) => old.es === word.es))] })),
    }),
    { name: `${STORAGE_PREFIX}words`, storage: createJSONStorage(() => sessionStorage) },
  ),
)

registerStore(useWords)
