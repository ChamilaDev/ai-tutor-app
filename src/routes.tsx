import { createBrowserRouter } from 'react-router-dom'
import { AppFrame } from '@/components/app/AppFrame'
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
      { path: 'today', element: <Today /> },
      { path: 'scenes', element: <Scenes /> },
      { path: 'chat', element: <Chat /> },
      { path: 'review', element: <Review /> },
      { path: 'words', element: <Words /> },
      { path: 'progress', element: <Progress /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])
