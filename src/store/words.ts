import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { FLASHCARDS, GRADES, REVIEW_TOTAL, SCENES, type Flashcard } from '@/data/demo'
import { registerStore, STORAGE_PREFIX } from '@/store/reset'

export type Grade = (typeof GRADES)[number]['id']

export interface SavedWord {
  es: string
  en: string
  kind: string
  example: string
  exampleEn: string
  /** Title of the scene it came from */
  scene: string
}

interface WordsState {
  saved: SavedWord[]
  /** One per card reviewed, in queue order, so its length is also the position in the queue */
  grades: Grade[]
  /** Adds words to the end of today's queue. Skips the ones that are already saved. */
  saveWords: (words: SavedWord[]) => void
  grade: (grade: Grade) => void
  startAgain: () => void
}

export const useWords = create<WordsState>()(
  persist(
    (set) => ({
      saved: [],
      grades: [],
      saveWords: (words) =>
        set((s) => ({ saved: [...s.saved, ...words.filter((word) => !s.saved.some((old) => old.es === word.es))] })),
      grade: (grade) => set((s) => ({ grades: [...s.grades, grade] })),
      startAgain: () => set({ grades: [] }),
    }),
    { name: `${STORAGE_PREFIX}words`, version: 1, storage: createJSONStorage(() => sessionStorage) },
  ),
)

registerStore(useWords)

/** Today's cards: the planned ones, then the words saved from scenes (unless they were planned anyway). */
export function queueOf(saved: SavedWord[]): Flashcard[] {
  const added = saved.filter((word) => !FLASHCARDS.some((card) => card.es === word.es))
  return [
    ...FLASHCARDS,
    ...added.map((word) => ({
      ...word,
      tint: SCENES.find((s) => s.title === word.scene)?.tint ?? '#fff3d6',
      history: 'Saved from your scene',
    })),
  ]
}

/** Cards reviewed earlier today, before the visitor arrived */
export const REVIEWED_BEFORE = REVIEW_TOTAL - FLASHCARDS.length
