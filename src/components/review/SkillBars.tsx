import type { Review } from '@/lib/tutor'

const colour = (score: number) => (score >= 5 ? 'var(--green)' : score >= 4 ? 'var(--blue)' : 'var(--sun)')

export function SkillBars({ skills }: { skills: Review['skills'] }) {
  return (
    <ul className="flex flex-col gap-3">
      {skills.map(({ name, score, note }, row) => (
        <li key={name} className="flex flex-col gap-1.5">
          <div className="flex justify-between text-[13.5px]">
            <span>{name}</span>
            <span className="text-tx-3">{note}</span>
          </div>
          <div role="img" aria-label={`${score} of 5`} className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="bg-card-2 h-2 flex-1 overflow-hidden rounded-full">
                {i < score && (
                  <span
                    className="block h-full origin-left animate-[grow-x_.35s_var(--ease)_both] rounded-full"
                    style={{ background: colour(score), animationDelay: `${(0.3 + row * 0.15 + i * 0.1).toFixed(2)}s` }}
                  />
                )}
              </span>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}
