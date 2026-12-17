import { Card } from '@/components/ui/Card'
import { Ring } from '@/components/ui/Ring'
import { SKILLS } from '@/data/demo'

export function SkillRings() {
  return (
    <section aria-labelledby="skills">
      <h2 id="skills" className="sr-only">
        Your skills
      </h2>
      <ul className="grid grid-cols-4 gap-2.5">
        {SKILLS.map(({ name, score, color }) => (
          <li key={name} className="flex">
            <Card className="flex w-full flex-col items-center gap-1.5 px-1 py-3">
              <Ring value={score / 100} size={48} stroke={5} color={color}>
                <span className="text-[12px] font-extrabold">{score}</span>
              </Ring>
              <p className="text-[12px] font-bold">
                {name}
                <span className="sr-only">: {score} out of 100</span>
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}
