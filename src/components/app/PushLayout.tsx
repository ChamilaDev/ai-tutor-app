import { Outlet } from 'react-router-dom'

/** A full-height screen with no tab bar (Chat, Review). AppFrame slides it in from the right. */
export function PushLayout() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Outlet />
    </div>
  )
}
