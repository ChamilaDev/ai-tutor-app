import { ScreenHeader } from '@/components/app/ScreenHeader'
import { ButtonLink } from '@/components/ui/Button'

/** Temporary: the real welcome and onboarding come next. */
export default function Welcome() {
  return (
    <>
      <ScreenHeader title="Parley" />
      <main className="app-scroll px-5 pt-2 pb-6">
        <ButtonLink to="/app/today" className="w-full">
          Go to Today
        </ButtonLink>
      </main>
    </>
  )
}
