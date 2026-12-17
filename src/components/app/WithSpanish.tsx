/** English text from Lucía: marks the Spanish in it (the “quoted” words and "un / una") for screen readers. */
export function WithSpanish({ text, className }: { text: string; className?: string }) {
  return text.split(/(“[^”]+”|\bun \/ una\b)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} lang="es" className={className}>
        {part}
      </span>
    ) : (
      part
    ),
  )
}
