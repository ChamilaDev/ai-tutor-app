import { Mic } from 'lucide-react'
import { Waveform } from '@/components/app/Waveform'
import { TUTOR } from '@/data/demo'
import { cn } from '@/lib/utils'

interface Props {
  /** What was heard so far; null when not listening */
  heard: string | null
  typing: boolean
  ended: boolean
  onStart: () => void
  onFinish: () => void
}

/** The coral Tap to talk button, which turns into the blue Listening bar. */
export function MicBar({ heard, typing, ended, onStart, onFinish }: Props) {
  const shape = 'flex h-[60px] min-w-0 flex-1 items-center justify-center rounded-full font-bold'

  if (heard !== null) {
    return (
      <button
        type="button"
        aria-label="Stop listening"
        onClick={onFinish}
        className={cn(shape, 'press bg-blue hover:bg-blue-h active:bg-blue-h cursor-pointer gap-3 px-5 text-white')}
      >
        <Waveform className="shrink-0" />
        {heard === '' ? (
          <span className="text-[13.5px]">Listening…</span>
        ) : (
          // Right-to-left clipping keeps the newest words in view; the inner span keeps the text itself left-to-right.
          <span dir="rtl" className="truncate text-[13.5px]">
            <bdi lang="es" dir="ltr">
              {heard}
            </bdi>
          </span>
        )}
      </button>
    )
  }

  const waiting = typing || ended
  return (
    <button
      type="button"
      disabled={waiting}
      onClick={onStart}
      className={cn(
        shape,
        'gap-2.5 text-[16px]',
        waiting ? 'bg-card-2 text-tx-2' : 'press animate-ring-coral bg-coral hover:bg-coral-h active:bg-coral-h cursor-pointer text-white',
      )}
    >
      <Mic size={24} strokeWidth={1.8} aria-hidden="true" />
      {ended ? 'Scene done' : typing ? `${TUTOR.name} is replying…` : 'Tap to talk'}
    </button>
  )
}
