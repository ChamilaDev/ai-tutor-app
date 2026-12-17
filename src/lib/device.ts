import { useSyncExternalStore } from 'react'

// Phones are detected by capability, never by user agent.
const phoneQuery = window.matchMedia('(max-width: 600px) and (pointer: coarse)')

export function isPhone() {
  return phoneQuery.matches
}

function onPhoneChange(callback: () => void) {
  phoneQuery.addEventListener('change', callback)
  return () => phoneQuery.removeEventListener('change', callback)
}

export function useIsPhone() {
  return useSyncExternalStore(onPhoneChange, isPhone)
}

function hasFlag(name: string) {
  return new URLSearchParams(window.location.search).get(name) === '1'
}

/**
 * True inside the Showcase phone frame (/app?embed=1).
 * The query string is lost once you move between screens, so being in an iframe counts too.
 */
export function isEmbed() {
  return hasFlag('embed') || window.self !== window.top
}

/** /app?intro=1 shows the welcome screen even after onboarding (the Showcase's Welcome chip). */
export function forceIntro() {
  return hasFlag('intro')
}

/** /?desktop=1 shows the Showcase page even on a phone. */
export function forceDesktop() {
  return hasFlag('desktop')
}
