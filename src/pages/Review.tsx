import { Placeholder } from '@/components/app/Placeholder'
import { PushedHeader } from '@/components/app/ScreenHeader'

export default function Review() {
  return (
    <>
      <PushedHeader caption="Review" icon="close" backLabel="Close review" fallback="/app/scenes" />
      <Placeholder />
    </>
  )
}
