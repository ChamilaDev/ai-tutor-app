import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isListenSupported, isSpeaking, listen, setSpeakingSpeed, speak, stop, subscribeSpeaking } from '@/lib/speech'

class FakeRecognition {
  static last: FakeRecognition
  onresult?: (event: unknown) => void
  onerror?: (event: { error: string }) => void
  onend?: () => void
  start = vi.fn()
  stop = vi.fn(() => this.onend?.())
  abort = vi.fn(() => this.onerror?.({ error: 'aborted' }))
  constructor() {
    FakeRecognition.last = this
  }
  hear(...parts: string[]) {
    this.onresult?.({ results: parts.map((transcript) => [{ transcript }]) })
  }
}

class FakeUtterance {
  voice: { lang: string } | null = null
  rate = 0
  onend?: () => void
  text: string
  constructor(text: string) {
    this.text = text
  }
}

const voice = (lang: string) => ({ lang })
let voices: { lang: string }[]
let spoken: FakeUtterance[]

beforeEach(() => {
  voices = [voice('en-GB'), voice('es-MX'), voice('es-ES')]
  spoken = []
  const speechSynthesis = { getVoices: () => voices, speak: (u: FakeUtterance) => spoken.push(u), cancel: vi.fn() }
  vi.stubGlobal('window', { speechSynthesis, webkitSpeechRecognition: FakeRecognition })
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance)
})
afterEach(() => void vi.unstubAllGlobals())

describe('speak', () => {
  it('prefers a voice from Spain, then any Spanish voice, then the default', () => {
    void speak('Hola')
    voices = [voice('en-GB'), voice('es_MX')]
    void speak('Hola')
    voices = [voice('en-GB')]
    void speak('Hola')
    expect(spoken.map((u) => u.voice?.lang)).toEqual(['es-ES', 'es_MX', undefined])
    spoken[2].onend?.()
  })

  it('interrupts the line before it and reports when it is speaking', async () => {
    const changes: boolean[] = []
    const unsubscribe = subscribeSpeaking(() => changes.push(isSpeaking()))
    const first = speak('Uno')
    const second = speak('Dos')
    await first
    expect(isSpeaking()).toBe(true)
    spoken[1].onend?.()
    await second
    expect(changes).toEqual([true, false])
    unsubscribe()
  })
})

describe('setSpeakingSpeed', () => {
  it('slows every line down, except the ones with their own rate', () => {
    void speak('Hola')
    setSpeakingSpeed('slower')
    void speak('Hola')
    void speak('Hola', { rate: 0.75 })
    setSpeakingSpeed('normal')
    void speak('Hola')
    expect(spoken.map((u) => u.rate)).toEqual([1, 0.85, 0.75, 1])
    spoken[3].onend?.()
  })
})

describe('listen', () => {
  it('reports words as they come and resolves with the sentence', async () => {
    const onInterim = vi.fn()
    const sentence = listen({ onInterim })
    FakeRecognition.last.hear('con')
    FakeRecognition.last.hear('con tomate', 'por favor')
    FakeRecognition.last.onend?.()
    await expect(sentence).resolves.toBe('con tomate por favor')
    expect(onInterim.mock.calls).toEqual([['con'], ['con tomate por favor']])
  })

  it.each([
    ['not-allowed', 'denied'],
    ['no-speech', 'no-speech'],
    ['network', 'network'],
    ['something-new', 'failed'],
  ])('turns "%s" into a friendly "%s"', async (error, problem) => {
    const sentence = listen()
    FakeRecognition.last.onerror?.({ error })
    await expect(sentence).rejects.toMatchObject({ problem, message: expect.stringMatching(/\.$/) })
  })

  it('stop() keeps what was heard', async () => {
    const sentence = listen()
    FakeRecognition.last.hear('para llevar')
    stop()
    await expect(sentence).resolves.toBe('para llevar')

    const silence = listen()
    stop()
    await expect(silence).rejects.toMatchObject({ problem: 'stopped' })
  })

  it('a second listen() ends the first', async () => {
    const first = listen()
    const second = listen()
    await expect(first).rejects.toMatchObject({ problem: 'stopped' })
    FakeRecognition.last.hear('hola')
    FakeRecognition.last.onend?.()
    await expect(second).resolves.toBe('hola')
  })

  it('says so when the browser cannot listen', async () => {
    vi.stubGlobal('window', {})
    expect(isListenSupported()).toBe(false)
    await expect(listen()).rejects.toMatchObject({ problem: 'unsupported' })
  })
})
