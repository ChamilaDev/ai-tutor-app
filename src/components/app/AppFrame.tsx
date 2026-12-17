import { Outlet } from 'react-router-dom'
import { isEmbed } from '@/lib/device'
import { cn } from '@/lib/utils'

/** Full screen on a phone and in the Showcase iframe; a centred 430px column on wide screens. */
export function AppFrame() {
  return (
    <div className={cn('app-frame', !isEmbed() && 'mx-auto max-w-[430px]')}>
      <Outlet />
    </div>
  )
}
