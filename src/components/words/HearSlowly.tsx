import { useEffect, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { speak, stopSpeaking } from '@/lib/speech'
import { cn } from '@/lib/utils'

const SLOW = 0.75

/** Give it the word as `key`, so a new card starts quiet. */
export function HearSlowly({ word }: { word: string }) {
  const [playing, setPlaying] = useState(false)
  useEffect(() => stopSpeaking, [])

  return (
    <button
      type="button"
      onClick={async () => {
        setPlaying(true)
        await speak(word, { rate: SLOW })
        setPlaying(false)
      }}
      className={cn(
        'press hit text-ink flex h-10 shrink-0 cursor-pointer items-center gap-2 self-center rounded-full px-4 text-[13.5px] font-bold',
        playing ? 'bg-coral-soft' : 'bg-card-2 hover:bg-line active:bg-line',
      )}
    >
      <Volume2 size={16} strokeWidth={1.8} aria-hidden="true" />
      {playing ? 'Playing…' : 'Hear it said slowly'}
    </button>
  )
}
