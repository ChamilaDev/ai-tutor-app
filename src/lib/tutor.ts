import { CAFE, CUSTOM_SCENE_IDEAS, GENERIC, REVIEW, SCENES, type Correction, type Turn, type TutorLine } from '@/data/demo'
import { SCENE_BUILD_MS, TYPING_MS } from '@/lib/motion'

/**
 * The scripted tutor: the only file a real AI model would replace.
 * reply() and buildScene() are async already, so the UI won't have to change.
 */

export type Message =
  | { from: 'tutor'; es: string; en: string }
  /** `spoken` means said out loud, not typed or tapped. `understood` and `correction` arrive with the reply. */
  | { from: 'learner'; text: string; spoken?: boolean; understood?: boolean; correction?: Correction }

export interface CustomScene {
  /** What the learner typed */
  prompt: string
  title: string
  who: string
  goals: string[]
  minutes: number
}

/** What the composer offers the learner for a turn. */
export interface Prompts {
  suggestions: string[]
  hint: string
}

export interface TutorReply extends Prompts {
  reply: TutorLine
  correction?: Correction
  /** Indexes into the scene's goals. Empty when Lucía didn't understand. */
  objectivesDone: number[]
  /** Pass this to the next reply(). It stays the same when Lucía didn't understand. */
  nextTurn: number
  done: boolean
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** "¡Con TOMATE, por favor!" → "con tomate por favor" */
function normalise(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

/** Is the phrase in the (normalised) text, starting at the beginning of a word? So "tomates" also counts as "tomate". */
const says = (text: string, phrase: string) => ` ${text}`.includes(` ${phrase}`)

/** Splits the learner's text around a mistake, however it was typed. Null when the exact words aren't there. */
export function splitAround(text: string, wrong: string): [string, string, string] | null {
  const match = new RegExp(`(?<!\\p{L})${wrong.split(' ').join('[^\\p{L}\\p{N}]+')}`, 'iu').exec(text)
  if (!match) return null
  const end = match.index + match[0].length
  return [text.slice(0, match.index), match[0], text.slice(end)]
}

const turnsOf = (sceneId: string): Turn[] => (sceneId === 'cafe' ? CAFE.turns : GENERIC.turns)

function matchOption(turn: Turn, text: string) {
  if (text === '') return undefined
  return (
    turn.options.find((option) => option.keywords.some((word) => says(text, word))) ??
    turn.options.find((option) => option.keywords.length === 0)
  )
}

/** The messages a scene starts with. */
export function opening(sceneId: string): Message[] {
  if (sceneId === 'cafe') {
    return CAFE.opening.map((line) =>
      line.text === undefined ? { from: 'tutor', es: line.es, en: line.en } : { from: 'learner', text: line.text, understood: true, correction: correctionFor(line.text) },
    )
  }
  const scene = SCENES.find((s) => s.id === sceneId)
  return [{ from: 'tutor', ...(scene ? { es: scene.sampleLine, en: scene.sampleLineEn } : GENERIC.opening) }]
}

/** Suggestions and hint for a turn (0 is the first one after the opening). Empty once the scene is over. */
export function promptsFor(sceneId: string, turnIndex: number): Prompts {
  const turn = turnsOf(sceneId).at(turnIndex)
  return turn ? { suggestions: turn.options.map((option) => option.say), hint: turn.hint } : { suggestions: [], hint: '' }
}

export function correctionFor(text: string): Correction | undefined {
  return says(normalise(text), CAFE.correction.wrong) ? CAFE.correction : undefined
}

export async function reply(sceneId: string, turnIndex: number, learnerText: string): Promise<TutorReply> {
  await wait(TYPING_MS)
  const turns = turnsOf(sceneId)
  const turn = turns.at(turnIndex)
  if (!turn) throw new RangeError(`Scene "${sceneId}" has no turn ${turnIndex}`)

  const correction = correctionFor(learnerText)
  const option = matchOption(turn, normalise(learnerText))
  if (!option) {
    return { reply: CAFE.fallback, correction, objectivesDone: [], ...promptsFor(sceneId, turnIndex), nextTurn: turnIndex, done: false }
  }

  const nextTurn = turnIndex + 1
  return {
    reply: { es: `${option.reply.es} ${turn.next.es}`, en: `${option.reply.en} ${turn.next.en}` },
    correction,
    objectivesDone: [turn.completes],
    ...promptsFor(sceneId, nextTurn),
    nextTurn,
    done: nextTurn === turns.length,
  }
}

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

export type Review = typeof REVIEW

/** How the conversation went. The marks are scripted; what was said and fixed comes from the conversation. */
export function review(sceneId: string, log: Message[]): Review {
  const said = log.flatMap((message) => (message.from === 'learner' ? [message] : []))
  if (said.length === 0) return REVIEW

  const corrections = said.flatMap(({ correction }) => correction ?? [])
  const result: Review = {
    ...REVIEW,
    stats: [
      { value: String(said.length), label: 'things said' },
      REVIEW.stats[1],
      { value: String(corrections.length), label: corrections.length === 1 ? 'fix' : 'fixes' },
    ],
    answersLength: `${Math.floor((said.length * 6) / 60)}:${String((said.length * 6) % 60).padStart(2, '0')}`,
  }
  if (sceneId === 'cafe') return result

  // The scripted fixes and words are about breakfast, so other scenes only show their own.
  return {
    ...result,
    minutes: SCENES.find((s) => s.id === sceneId)?.minutes ?? REVIEW.minutes,
    skills: REVIEW.skills.map((skill) =>
      skill.name === 'Grammar' && corrections.length === 0 ? { ...skill, score: 5, note: 'No slips' } : skill,
    ),
    fixes: [...new Set(corrections)].map(({ kind, wrong, right, why }) => ({ kind, wrong, right, why })),
    newWords: [],
  }
}
