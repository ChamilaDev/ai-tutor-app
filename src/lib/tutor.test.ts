import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CAFE, REVIEW, SCENES } from '@/data/demo'
import { SCENE_BUILD_MS, TYPING_MS } from '@/lib/motion'
import { buildScene, correctionFor, opening, reply, review, splitAround } from '@/lib/tutor'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

async function say(turn: number, text: string, scene = 'cafe') {
  const answer = reply(scene, turn, text)
  await vi.advanceTimersByTimeAsync(TYPING_MS)
  return answer
}

describe('reply in the café', () => {
  it.each(['tomate', 'con TOMATE por favor!', 'Con tomate, por favor.'])('understands "%s"', async (text) => {
    const answer = await say(0, text)
    expect(answer.reply.es).toBe('¡Buena elección! Es la favorita aquí. ¿Para tomar aquí o para llevar?')
    expect(answer).toMatchObject({ objectivesDone: [1], nextTurn: 1, done: false })
    expect(answer.suggestions).toEqual(['Para tomar aquí.', 'Para llevar, por favor.'])
  })

  it('understands "para llevar"', async () => {
    const answer = await say(1, 'para llevar')
    expect(answer.reply.es).toContain('te lo pongo para llevar')
    expect(answer.nextTurn).toBe(2)
  })

  it('ignores accents', async () => {
    expect((await say(1, 'para tomar AQUI')).reply.es).toContain('siéntate')
    expect((await say(1, 'Para tomar aquí')).reply.es).toContain('siéntate')
  })

  it.each(['Me gusta el fútbol', '', '…'])('asks again after "%s"', async (text) => {
    const answer = await say(0, text)
    expect(answer.reply).toEqual(CAFE.fallback)
    expect(answer).toMatchObject({ hint: CAFE.turns[0].hint, objectivesDone: [], nextTurn: 0, done: false })
    expect(answer.suggestions).toHaveLength(3)
  })

  it('only listens for the words of the current turn', async () => {
    expect((await say(0, 'para llevar')).reply).toEqual(CAFE.fallback)
  })

  it('ends after paying', async () => {
    expect(await say(2, 'Con tarjeta')).toMatchObject({ objectivesDone: [2], done: true, suggestions: [], hint: '' })
  })

  it('waits for the typing dots', async () => {
    const finished = vi.fn()
    void reply('cafe', 0, 'tomate').then(finished)
    await vi.advanceTimersByTimeAsync(TYPING_MS - 1)
    expect(finished).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(finished).toHaveBeenCalled()
  })
})

describe('corrections', () => {
  it('catches "un tostada" however it is written', async () => {
    expect(correctionFor('Quiero UN  tostada, por favor')).toBe(CAFE.correction)
    expect((await say(0, 'un tostada con tomate')).correction).toBe(CAFE.correction)
  })

  it('finds the mistake in the text', () => {
    expect(splitAround('Quiero UN  tostada, por favor', 'un tostada')).toEqual(['Quiero ', 'UN  tostada', ', por favor'])
    expect(splitAround('Quiero una tostada', 'un tostada')).toBeNull()
  })

  it('leaves "una tostada" alone', () => {
    expect(correctionFor('Quiero una tostada')).toBeUndefined()
  })
})

describe('other scenes', () => {
  it('open with their sample line', () => {
    expect(opening('hostel')).toEqual([{ from: 'tutor', es: 'Hola, ¿tienes una reserva?', en: 'Hi, do you have a booking?' }])
    expect(opening('custom')).toHaveLength(1)
    expect(opening('cafe')).toHaveLength(CAFE.opening.length)
  })

  it.each([...SCENES.map((s) => s.id).filter((id) => id !== 'cafe'), 'custom'])('"%s" can be finished with any words', async (id) => {
    const done: number[] = []
    for (const turn of [0, 1, 2]) done.push(...(await say(turn, 'Vale', id)).objectivesDone)
    expect(done).toEqual([0, 1, 2])
  })
})

it.each([
  ['Returning a jacket', 'Returning a jacket'],
  ['I lost my PHONE', 'Reporting a lost phone'],
  ['a job interview', 'A café job interview'],
  ['Talking to my landlord', 'Your scene'],
])('builds a scene from "%s"', async (text, title) => {
  const scene = buildScene(text)
  await vi.advanceTimersByTimeAsync(SCENE_BUILD_MS)
  expect(await scene).toMatchObject({ prompt: text, title })
  expect((await scene).goals).toHaveLength(3)
})

it('reviews a scene', async () => {
  expect(review('cafe', [])).toBe(REVIEW)
  // The café as scripted: one line in the opening, then three turns
  const said = ['Con tomate', 'Para llevar', 'Con tarjeta'].map((text) => ({ from: 'learner' as const, text }))
  expect(review('cafe', [...opening('cafe'), ...said])).toEqual(REVIEW)
  expect(review('hostel', said)).toMatchObject({ minutes: 7, fixes: [], newWords: [], answersLength: '0:18' })
})
