import { useEffect, useRef, useState } from 'react'
import { Chip } from '@/components/ui/Chip'
import { isScreenMessage } from '@/lib/embed'

const SCREENS = [
  // The intro flag shows the welcome screen even after onboarding is done
  { label: 'Welcome', path: '/app', query: '&intro=1' },
  { label: 'Today', path: '/app/today' },
  { label: 'Scenes', path: '/app/scenes' },
  { label: 'Conversation', path: '/app/chat' },
  { label: 'Review', path: '/app/review' },
  { label: 'Words', path: '/app/words' },
  { label: 'Progress', path: '/app/progress' },
]

const SCREEN = { width: 390, height: 844 }
const BEZEL = 12
const BODY = { width: SCREEN.width + BEZEL * 2, height: SCREEN.height + BEZEL * 2 }
/** Room left for the chips and the page's padding */
const SPARE_HEIGHT = 80
/** Below this the app can't be read, so the page scrolls instead */
const MIN_SCALE = 0.5

const scaleFor = (width: number) =>
  Math.min(1, width / BODY.width, Math.max(MIN_SCALE, (window.innerHeight - SPARE_HEIGHT) / BODY.height))

/** The app running live in a light phone body, with chips that jump to each screen. */
export function PhoneFrame() {
  const column = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(() => scaleFor(BODY.width))
  useEffect(() => {
    const measure = () => column.current && setScale(scaleFor(column.current.clientWidth))
    const observer = new ResizeObserver(measure)
    if (column.current) observer.observe(column.current)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  // `visit` gives every jump a new iframe: the same chip works twice, and the browser's Back button isn't filled with jumps.
  const [{ src, visit }, setPreview] = useState({ src: '/app?embed=1', visit: 0 })
  const [showing, setShowing] = useState('/app')
  const iframe = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const onMessage = ({ origin, source, data }: MessageEvent) => {
      if (origin !== window.location.origin || source !== iframe.current?.contentWindow) return
      if (isScreenMessage(data)) setShowing(data.pathname)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div ref={column} className="flex w-full min-w-0 flex-col items-center gap-3">
      <div className="shrink-0" style={{ width: BODY.width * scale, height: BODY.height * scale }}>
        <div
          className="bg-line origin-top-left rounded-[56px] shadow-[0_0_0_1px_var(--line-2),0_40px_80px_-32px_rgb(30_50_90/.35)]"
          style={{ ...BODY, padding: BEZEL, transform: `scale(${scale})` }}
        >
          <iframe
            key={visit}
            ref={iframe}
            src={src}
            title="Parley app preview"
            allow="microphone"
            width={SCREEN.width}
            height={SCREEN.height}
            className="bg-bg block max-w-none rounded-[44px] border-0"
          />
        </div>
      </div>
      <div role="group" aria-label="Jump to a screen" className="flex flex-wrap justify-center gap-1.5">
        {SCREENS.map(({ label, path, query = '' }) => (
          <Chip
            key={path}
            selected={path === showing}
            onClick={() => {
              setPreview({ src: `${path}?embed=1${query}`, visit: visit + 1 })
              setShowing(path)
            }}
            className="px-2.5 text-[13px]"
          >
            {label}
          </Chip>
        ))}
      </div>
    </div>
  )
}
