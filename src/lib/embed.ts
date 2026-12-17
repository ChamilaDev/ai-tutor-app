/** How the app inside the Showcase phone frame tells the page around it which screen is showing. */
interface ScreenMessage {
  type: 'parley:screen'
  pathname: string
}

export function reportScreen(pathname: string) {
  if (window.parent === window) return
  const message: ScreenMessage = { type: 'parley:screen', pathname }
  // Only a page on our own address receives it.
  window.parent.postMessage(message, window.location.origin)
}

export function isScreenMessage(data: unknown): data is ScreenMessage {
  return typeof data === 'object' && data !== null && (data as Partial<ScreenMessage>).type === 'parley:screen'
}
