import { useState, type FormEvent } from 'react'
import { ArrowUp, Keyboard, Lightbulb, Mic } from 'lucide-react'
import { HintBar } from '@/components/chat/HintBar'
import { MicBar } from '@/components/chat/MicBar'
import { SuggestionChips } from '@/components/chat/SuggestionChips'
import type { useMic } from '@/components/chat/useMic'
import { IconButton } from '@/components/ui/IconButton'

interface Props {
  suggestions: string[]
  hint: string
  typing: boolean
  ended: boolean
  mic: ReturnType<typeof useMic>
  onSend: (text: string) => void
}

export function Composer({ suggestions, hint, typing, ended, mic, onSend }: Props) {
  const [hintOpen, setHintOpen] = useState(false)
  const [writing, setWriting] = useState(false)
  const [text, setText] = useState('')
  const canSend = !typing && text.trim() !== ''

  const send = (line: string) => {
    mic.cancel()
    setHintOpen(false)
    onSend(line)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) return
    send(text)
    setText('')
  }

  return (
    <footer className="border-line bg-card flex shrink-0 flex-col gap-2.5 border-t px-4 pt-2.5 pb-[max(22px,env(safe-area-inset-bottom))]">
      {hintOpen && hint && !typing && <HintBar id="hint">{hint}</HintBar>}
      {!ended && <SuggestionChips suggestions={suggestions} hidden={typing} onSay={send} />}

      <div className="flex items-center gap-3">
        {!ended && (
          <IconButton
            aria-label="Get a hint"
            aria-expanded={hintOpen}
            aria-controls="hint"
            onClick={() => setHintOpen(!hintOpen)}
            className={hintOpen ? 'bg-sun-soft hover:bg-sun-soft text-sun-ink' : undefined}
          >
            <Lightbulb size={20} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
        )}

        {writing && !ended ? (
          <form onSubmit={submit} className="relative flex h-[60px] min-w-0 flex-1 items-center">
            <input
              // The learner just asked for the keyboard
              autoFocus
              lang="es"
              aria-label="Your answer in Spanish"
              placeholder="Escribe en español…"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              value={text}
              onChange={(event) => setText(event.target.value)}
              className="bg-soft border-line placeholder:text-tx-3 h-13 w-full rounded-full border-[1.5px] pr-13 pl-4.5"
            />
            <button
              type="submit"
              aria-label="Send"
              aria-disabled={!canSend}
              // Keeps the phone's keyboard open
              onPointerDown={(event) => event.preventDefault()}
              className="press bg-blue hover:bg-blue-h active:bg-blue-h aria-disabled:bg-line-2 absolute top-2 right-1 grid size-11 cursor-pointer place-items-center rounded-full text-white aria-disabled:cursor-default"
            >
              <ArrowUp size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </form>
        ) : (
          <MicBar
            heard={mic.heard}
            typing={typing}
            ended={ended}
            onStart={() => void mic.start()}
            onFinish={mic.finish}
          />
        )}

        {!ended && (
          <IconButton
            aria-label={writing ? 'Talk instead' : 'Type instead'}
            onClick={() => {
              mic.cancel()
              setWriting(!writing)
            }}
          >
            {writing ? (
              <Mic size={20} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Keyboard size={20} strokeWidth={1.8} aria-hidden="true" />
            )}
          </IconButton>
        )}
      </div>
    </footer>
  )
}
