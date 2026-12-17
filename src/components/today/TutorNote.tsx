import { Avatar } from '@/components/ui/Avatar'
import { TUTOR, TUTOR_NOTE } from '@/data/demo'

/** Lucía's note. The “quoted” words in it are Spanish. */
export function TutorNote() {
  return (
    <section aria-labelledby="tutor-note" className="bg-blue-soft flex flex-col gap-2.5 rounded-[24px] px-4.5 py-4">
      <div className="flex items-center gap-2.5">
        <Avatar initials={TUTOR.initials} tint="var(--blue)" size={36} className="text-white" />
        <div>
          <h2 id="tutor-note" className="text-[13.5px] font-bold">
            A note from {TUTOR.name}
          </h2>
          <p className="text-tx-2 text-[12px]">Your tutor, after yesterday’s scene</p>
        </div>
      </div>
      <p className="text-sky-ink text-[13.5px]">
        {TUTOR_NOTE.split(/(“[^”]+”)/).map((part, i) =>
          part.startsWith('“') ? (
            <b key={i} lang="es">
              {part}
            </b>
          ) : (
            part
          ),
        )}
      </p>
    </section>
  )
}
