import { useCallback, useEffect, useRef, useState } from 'react'
import { LISTEN_FALLBACK_MS } from '@/lib/motion'
import { isListenSupported, listen, ListenError, stop } from '@/lib/speech'
import { showToast } from '@/store/toast'

/**
 * The Talk button. Uses the real mic where it works; otherwise it "listens" for a moment and answers with `sample`,
 * so the demo never gets stuck.
 */
export function useMic(sample: string, onHeard: (text: string) => void) {
  /** What was heard so far; null when not listening */
  const [heard, setHeard] = useState<string | null>(null)
  const session = useRef(0)
  /** Ends the scripted listening early; null while the real mic is used */
  const skipWait = useRef<(() => void) | null>(null)
  const micFailed = useRef(false)

  const cancel = useCallback(() => {
    session.current += 1
    skipWait.current = null
    stop()
    setHeard(null)
  }, [])
  useEffect(() => cancel, [cancel])

  const start = async () => {
    const id = ++session.current
    const isOver = () => id !== session.current
    setHeard('')

    if (isListenSupported() && !micFailed.current) {
      try {
        const text = await listen({ onInterim: (words) => !isOver() && setHeard(words) })
        if (isOver()) return
        setHeard(null)
        return onHeard(text)
      } catch (error) {
        if (isOver()) return
        const { problem, message } = error instanceof ListenError ? error : new ListenError('failed')
        if (problem !== 'stopped') showToast(message, 'info')
        // The mic works, there was just nothing to hear: let them try again.
        if (problem === 'stopped' || problem === 'no-speech') return setHeard(null)
        micFailed.current = true
        setHeard('')
      }
    }

    await new Promise<void>((resolve) => {
      skipWait.current = resolve
      setTimeout(resolve, LISTEN_FALLBACK_MS)
    })
    if (isOver()) return
    skipWait.current = null
    setHeard(null)
    onHeard(sample)
  }

  /** The learner tapped the Listening bar: use what we have. */
  const finish = () => (skipWait.current ? skipWait.current() : stop())

  return { heard, start, finish, cancel }
}
