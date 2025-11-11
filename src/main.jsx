import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './styles.css'
import App from './App'
import UniversityPage from './pages/UniversityPage'

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/amity" replace /> },
  { path: '/', element: <App />, children: [
    { path: '/amity', element: <UniversityPage uniKey="amity" title="Amity University" /> },
    { path: '/manipal', element: <UniversityPage uniKey="manipal" title="Manipal University" /> },
  ]}
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)