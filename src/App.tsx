import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import './App.css'
import Home from './pages/home'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/home" replace />,
  },
  {
    path: '/home',
    element: <Home />,
  },
  {
    path: '*',
    element: <div>Page not found</div>,
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
