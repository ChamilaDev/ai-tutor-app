import { createBrowserRouter } from 'react-router-dom'
import { AppFrame } from '@/components/app/AppFrame'
import { PushLayout } from '@/components/app/PushLayout'
import { TabLayout } from '@/components/app/TabLayout'
import Chat from '@/pages/Chat'
import NotFound from '@/pages/NotFound'
import Progress from '@/pages/Progress'
import Review from '@/pages/Review'
import Scenes from '@/pages/Scenes'
import Showcase from '@/pages/Showcase'
import Today from '@/pages/Today'
import Welcome from '@/pages/Welcome'
import Words from '@/pages/Words'

export const router = createBrowserRouter([
  { path: '/', element: <Showcase /> },
  {
    path: '/app',
    element: <AppFrame />,
    children: [
      { index: true, element: <Welcome /> },
      {
        element: <TabLayout />,
        children: [
          { path: 'today', element: <Today /> },
          { path: 'scenes', element: <Scenes /> },
          { path: 'words', element: <Words /> },
          { path: 'progress', element: <Progress /> },
        ],
      },
      {
        element: <PushLayout />,
        children: [
          { path: 'chat', element: <Chat /> },
          { path: 'review', element: <Review /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFound /> },
])
