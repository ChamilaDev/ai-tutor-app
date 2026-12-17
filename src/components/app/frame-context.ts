import { createContext, use } from 'react'

interface Frame {
  /** Where sheets are drawn: above every screen, inside the app frame. Null on the very first render. */
  overlay: HTMLElement | null
  /** Makes everything behind a sheet unreachable (no taps, focus or scrolling) until the returned function is called. */
  lockScreens: () => () => void
}

export const FrameContext = createContext<Frame>({ overlay: null, lockScreens: () => () => {} })

export const useFrame = () => use(FrameContext)
