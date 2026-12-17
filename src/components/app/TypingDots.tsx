/** Three bouncing dots. Put it inside a bubble; `label` is what screen readers hear. */
export function TypingDots({ label }: { label: string }) {
  return (
    <span role="status" aria-label={label} className="inline-flex items-center gap-1">
      {[0, 0.15, 0.3].map((delay) => (
        <span key={delay} className="bg-tx-3 animate-dot size-[7px] rounded-full" style={{ animationDelay: `${delay}s` }} />
      ))}
    </span>
  )
}
