import { createBrowserRouter, RouterProvider } from 'react-router'
import '../App.css'
import PrincipalLayout from '../layouts/PrincipalLayout'
import { lazy, Suspense } from 'react'

const Home = lazy(() => import('../pages/Home').then(module => ({ default: module.Home })))
const About = lazy(() => import('../pages/About').then(module => ({ default: module.default })))

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PrincipalLayout />,
    children: [
      {
        path: "/",
        element: <Suspense fallback={<div>Cargando página de inicio...</div>}>
          <Home />
        </Suspense>,
      },
      {
        path: "/about",
        element: <Suspense fallback={<div>Cargando página de about...</div>}>
          <About />
        </Suspense>,
      }
    ],
  },
])

function App() {
  return (
    <RouterProvider router={routes} />
  )
}

export default App
