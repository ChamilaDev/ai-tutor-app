/** A tiny buzz on send, grade, tick and add-word. Does nothing where vibration isn't supported (iOS, desktop). */
export function tap() {
  navigator.vibrate?.(8)
}
