import { Link, Navigate } from 'react-router-dom'
import { forceDesktop, useIsPhone } from '@/lib/device'

/** Desktop landing page. Phones go straight to the app unless ?desktop=1. */
export default function Showcase() {
  const phone = useIsPhone()
  if (phone && !forceDesktop()) return <Navigate to="/app" replace />

  return (
    <main className="h-full overflow-y-auto p-10">
      <h1 className="display text-[38px] font-bold">Parley</h1>
      <p className="text-tx-2 mt-2">The showcase page is coming soon.</p>
      <Link to="/app" className="text-blue hover:text-blue-h active:text-blue-h mt-4 inline-flex min-h-11 items-center font-semibold">
        Open the app
      </Link>
    </main>
  )
}
