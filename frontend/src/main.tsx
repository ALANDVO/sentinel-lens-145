import { createRoot } from 'react-dom'
import { RouterProvider, useRoutes } from 'react-router-dom'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={useRoutes(App)} />
)
