import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="app-frame items-center justify-center gap-2 p-6 text-center">
      <h1 className="display text-[30px] font-bold">Page not found</h1>
      <p className="text-tx-2">There’s nothing at this address.</p>
      <Link to="/app" className="text-blue hover:text-blue-h active:text-blue-h inline-flex min-h-11 items-center font-semibold">
        Go to Parley
      </Link>
    </main>
  )
}
