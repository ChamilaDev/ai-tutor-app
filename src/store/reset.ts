import type { StoreApi } from 'zustand'

/** Every persisted store uses this prefix for its sessionStorage key. */
export const STORAGE_PREFIX = 'parley:'

const resets = new Set<() => void>()

/** Call once per store so "Reset demo" clears it too. */
export function registerStore<T>(store: Pick<StoreApi<T>, 'setState' | 'getInitialState'>) {
  resets.add(() => store.setState(store.getInitialState(), true))
}

export function resetAllStores() {
  resets.forEach((reset) => reset())
  // Also covers stores that haven't been loaded yet.
  Object.keys(sessionStorage)
    .filter((key) => key.startsWith(STORAGE_PREFIX))
    .forEach((key) => sessionStorage.removeItem(key))
}
