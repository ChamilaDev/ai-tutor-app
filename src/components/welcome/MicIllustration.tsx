import { cn } from '@/lib/utils'

const WHITE = 'bg-white text-ink'
/** x and y are positions on the 390×420 stage; `tail` is the corner nearest the speaker. */
const BUBBLES = [
  { text: 'Hola', lang: 'es', x: 34, y: 52, look: WHITE, tail: 'left', float: 5 },
  { text: 'Bonjour', lang: 'fr', x: 250, y: 76, look: 'bg-blue text-white', tail: 'right', float: 6 },
  { text: 'こんにちは', lang: 'ja', x: 18, y: 226, look: 'bg-coral text-white', tail: 'left', float: 5.5 },
  { text: 'Ciao!', lang: 'it', x: 274, y: 216, look: WHITE, tail: 'right', float: 4.6 },
  { text: 'Hallo', lang: 'de', x: 60, y: 338, look: 'bg-green text-white', tail: 'left', float: 6.4 },
  { text: '¿Qué tal?', lang: 'es', x: 236, y: 336, look: 'bg-sun text-ink', tail: 'right', float: 5.2 },
]

/** A big microphone with hello bubbles around it. Shrinks on short screens so the button stays in view. */
export function MicIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mt-2 h-[420px] shrink-0 overflow-hidden [@media(max-height:700px)]:h-[256px] [@media(max-height:800px)_and_(min-height:701px)]:h-[328px]"
    >
      <div className="absolute top-0 left-1/2 h-[420px] w-[390px] origin-top -translate-x-1/2 [@media(max-height:700px)]:scale-[.61] [@media(max-height:800px)_and_(min-height:701px)]:scale-[.78]">
        <div className="bg-sun animate-pop absolute top-[122px] left-[107px] size-44 rounded-full [animation-duration:.7s]" />
        <div className="animate-up absolute inset-0 [animation-delay:.15s] [animation-duration:.8s]">
          <div className="bg-blue absolute top-[136px] left-[141px] h-[140px] w-[108px] rounded-[54px_54px_20px_20px]" />
          <div className="absolute top-[158px] left-[173px] h-[78px] w-11 rounded-[22px] border-4 border-white" />
          <div className="bg-blue absolute top-[276px] left-[191px] h-9 w-2" />
          <div className="bg-blue absolute top-[310px] left-[155px] h-2 w-20 rounded-full" />
        </div>
        {BUBBLES.map((b, i) => (
          <div key={b.text} className="absolute" style={{ left: b.x, top: b.y }}>
            <div className="animate-pop" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
              <div
                lang={b.lang}
                className={cn(
                  'animate-float rounded-[18px] px-3.5 py-[9px] text-[15px] font-bold whitespace-nowrap shadow-[0_10px_24px_-14px_rgb(30_50_90/.45)]',
                  b.look,
                  b.tail === 'left' ? 'rounded-bl-[4px]' : 'rounded-br-[4px]',
                )}
                style={{ animationDuration: `${b.float}s` }}
              >
                {b.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
