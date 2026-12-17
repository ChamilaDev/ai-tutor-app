/** Browser speech: Lucía's voice (speechSynthesis) and the learner's mic (Web Speech API). No paid services. */

// ---------- Speaking ----------

let speaking = false
/** Ends the line being spoken and resolves its promise. */
let endCurrent: (() => void) | null = null
/** Chrome can drop an utterance that nothing refers to, and then it never ends. */
let keepAlive: SpeechSynthesisUtterance | null = null
const listeners = new Set<() => void>()

function setSpeaking(value: boolean) {
  if (speaking === value) return
  speaking = value
  listeners.forEach((listener) => listener())
}

export const isSpeaking = () => speaking

/** Fits useSyncExternalStore(subscribeSpeaking, isSpeaking). Returns the unsubscribe function. */
export function subscribeSpeaking(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

/** Chrome loads its voices late: the first call often returns an empty list. */
function loadVoices(): Promise<SpeechSynthesisVoice[]> | SpeechSynthesisVoice[] {
  const { speechSynthesis } = window
  const voices = speechSynthesis.getVoices()
  if (voices.length > 0) return voices
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer)
      speechSynthesis.removeEventListener('voiceschanged', finish)
      resolve(speechSynthesis.getVoices())
    }
    const timer = setTimeout(finish, 400)
    speechSynthesis.addEventListener('voiceschanged', finish)
  })
}
if (canSpeak()) void loadVoices()

/** The exact language first, then any voice for the same language. Android writes "es_ES". */
function pickVoice(voices: SpeechSynthesisVoice[], lang: string) {
  const code = (voice: SpeechSynthesisVoice) => voice.lang.toLowerCase().replace('_', '-')
  const wanted = lang.toLowerCase()
  const [language] = wanted.split('-')
  return (
    voices.find((voice) => code(voice) === wanted) ?? voices.find((voice) => code(voice).split('-')[0] === language) ?? null
  )
}

/** Stops the voice. The promise from speak() resolves. */
export function stopSpeaking() {
  if (!canSpeak()) return
  endCurrent?.()
  window.speechSynthesis.cancel()
}

export type SpeakingSpeed = 'normal' | 'slower'
const SPEED_RATES: Record<SpeakingSpeed, number> = { normal: 1, slower: 0.85 }
let usualRate = SPEED_RATES.normal

/** How fast every line is spoken, unless speak() is given its own rate. Comes from the settings. */
export function setSpeakingSpeed(speed: SpeakingSpeed) {
  usualRate = SPEED_RATES[speed]
}

/** Says a line and resolves when it's finished, interrupted or impossible. It never rejects. */
export function speak(text: string, { lang = 'es-ES', rate = usualRate }: { lang?: string; rate?: number } = {}): Promise<void> {
  if (!canSpeak() || text.trim() === '') return Promise.resolve()
  const { speechSynthesis } = window

  return new Promise((resolve) => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const end = () => {
      clearTimeout(timer)
      if (endCurrent === end) {
        endCurrent = null
        keepAlive = null
        setSpeaking(false)
      }
      resolve()
    }
    // Take over before ending the previous line, so isSpeaking() doesn't flicker in between.
    const endPrevious = endCurrent
    endCurrent = end
    endPrevious?.()
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel()
    setSpeaking(true)

    const start = (voices: SpeechSynthesisVoice[]) => {
      if (endCurrent !== end) return // Something else was said while the voices loaded
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = rate
      utterance.voice = pickVoice(voices, lang)
      utterance.onend = end
      utterance.onerror = end
      keepAlive = utterance
      speechSynthesis.speak(keepAlive)
      // Some browsers never report the end (no voices installed, tab in the background).
      timer = setTimeout(() => {
        if (endCurrent === end) speechSynthesis.cancel()
        end()
      }, 4000 + (text.length * 150) / rate)
    }

    // Stay synchronous when we can: iOS only speaks directly inside a tap.
    const voices = loadVoices()
    if (Array.isArray(voices)) start(voices)
    else void voices.then(start)
  })
}

// ---------- Listening ----------

/** The parts of the Web Speech API we use; not every TypeScript DOM library has them. */
interface Recognition {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

function recognitionClass() {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as Record<string, (new () => Recognition) | undefined>
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export const isListenSupported = () => recognitionClass() !== undefined

const REASONS = {
  unsupported: 'This browser can’t listen yet. Tap a line or type instead.',
  denied: 'The mic is blocked, so here’s a sample answer.',
  'no-mic': 'No microphone found, so here’s a sample answer.',
  'no-speech': 'I didn’t hear anything. Try again a little closer to the mic.',
  network: 'Listening needs the internet, so here’s a sample answer.',
  stopped: 'Stopped listening.',
  failed: 'The mic didn’t work, so here’s a sample answer.',
}
export type ListenProblem = keyof typeof REASONS

/** `message` is friendly enough to show; `problem` says what to do about it. */
export class ListenError extends Error {
  readonly problem: ListenProblem
  constructor(problem: ListenProblem) {
    super(REASONS[problem])
    this.name = 'ListenError'
    this.problem = problem
  }
}

const PROBLEMS: Record<string, ListenProblem> = {
  'not-allowed': 'denied',
  'service-not-allowed': 'denied',
  'audio-capture': 'no-mic',
  'no-speech': 'no-speech',
  network: 'network',
  aborted: 'stopped',
}

let active: { recognition: Recognition; stopped: boolean } | null = null

/** Stops listening. listen() resolves with what was heard so far, or rejects with "stopped" if that's nothing. */
export function stop() {
  if (!active) return
  active.stopped = true
  active.recognition.stop()
}

interface ListenOptions {
  lang?: string
  /** Called with everything heard so far, while the learner is still talking */
  onInterim?: (text: string) => void
}

/** Listens for one sentence and resolves with it. Rejects with a ListenError. */
export function listen({ lang = 'es-ES', onInterim }: ListenOptions = {}): Promise<string> {
  const Recognition = recognitionClass()
  if (!Recognition) return Promise.reject(new ListenError('unsupported'))

  stopSpeaking() // Otherwise the mic hears Lucía
  active?.recognition.abort()

  return new Promise((resolve, reject) => {
    const recognition = new Recognition()
    const session = { recognition, stopped: false }
    active = session
    let heard = ''

    const settle = (problem: ListenProblem) => {
      if (active === session) active = null
      if (heard) resolve(heard)
      else reject(new ListenError(session.stopped ? 'stopped' : problem))
    }

    recognition.lang = lang
    recognition.interimResults = true
    recognition.maxAlternatives = 1
    recognition.onresult = ({ results }) => {
      heard = Array.from(results, (result) => result[0].transcript.trim()).join(' ').trim()
      onInterim?.(heard)
    }
    recognition.onerror = ({ error }) => settle(PROBLEMS[error] ?? 'failed')
    recognition.onend = () => settle('no-speech')
    try {
      recognition.start()
    } catch {
      settle('failed')
    }
  })
}
