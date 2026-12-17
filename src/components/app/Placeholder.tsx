/** Temporary screen body until the real page is built. */
export function Placeholder({ title }: { title: string }) {
  return (
    <main className="app-scroll safe-top px-6">
      <h1 className="display text-[30px] font-bold">{title}</h1>
      <p className="text-tx-2 mt-2">This screen is coming soon.</p>
    </main>
  )
}
