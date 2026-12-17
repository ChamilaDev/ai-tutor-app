import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useOutlet } from 'react-router-dom'
import { TabBar } from '@/components/app/TabBar'
import { tabScreen } from '@/lib/motion'
import { TAB_PATHS, useDirection } from '@/lib/navigation'

/** A tab screen with the tab bar under it. Screens slide the way their tabs are ordered. */
export function TabLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const order = TAB_PATHS.indexOf(pathname)
  // While a pushed screen slides over us the path is no longer a tab: keep showing the last one.
  const { key, dir, first } = useDirection(order === -1 ? null : pathname, order)

  return (
    <>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence custom={dir}>
          <motion.div
            key={key}
            custom={dir}
            variants={tabScreen}
            initial={first ? false : 'enter'}
            animate="center"
            exit="exit"
            className="absolute inset-0 flex flex-col"
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </div>
      <TabBar active={key} />
    </>
  )
}
