import { Placeholder } from '@/components/app/Placeholder'
import { PushedHeader } from '@/components/app/ScreenHeader'

export default function Chat() {
  return (
    <>
      <PushedHeader caption="Chat" backLabel="Back" fallback="/app/today" />
      <Placeholder />
    </>
  )
}
