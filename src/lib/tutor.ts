import { CUSTOM_SCENE_IDEAS } from '@/data/demo'
import { SCENE_BUILD_MS } from '@/lib/motion'

/** The scripted tutor. Everything here is async so a real AI model can replace it without touching the UI. */

export interface CustomScene {
  /** What the learner typed */
  prompt: string
  title: string
  who: string
  goals: string[]
  minutes: number
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Which words in the learner's description lead to which idea (same order as CUSTOM_SCENE_IDEAS). */
const IDEA_WORDS = [/jacket|refund|doesn[’']t fit/i, /phone|police/i, /interview/i]

const GENERIC_SCENE = {
  title: 'Your scene',
  who: 'Lucía plays the other person',
  goals: ['Say what you need', 'Ask a question', 'Finish politely'],
}

/** Turns a description like "Returning a jacket" into a scene to practise. */
export async function buildScene(text: string): Promise<CustomScene> {
  await wait(SCENE_BUILD_MS)
  const { title, who, goals } = CUSTOM_SCENE_IDEAS[IDEA_WORDS.findIndex((words) => words.test(text))] ?? GENERIC_SCENE
  return { prompt: text, title, who, goals, minutes: 6 }
}
