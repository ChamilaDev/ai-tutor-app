import { create } from 'zustand'
import { TOAST_MS } from '@/lib/motion'
import { registerStore } from '@/store/reset'

/** done: a tick, something worked. info: something to know. */
export type ToastTone = 'done' | 'info'

interface ToastState {
  current: { id: number; message: string; tone: ToastTone } | null
}

export const useToast = create<ToastState>()(() => ({ current: null }))
registerStore(useToast)

let timer: number | undefined
let nextId = 0

/** Show a short message at the bottom of the app. A new one replaces the old one. */
export function showToast(message: string, tone: ToastTone = 'done') {
  window.clearTimeout(timer)
  nextId += 1
  useToast.setState({ current: { id: nextId, message, tone } })
  timer = window.setTimeout(() => useToast.setState({ current: null }), TOAST_MS)
}
