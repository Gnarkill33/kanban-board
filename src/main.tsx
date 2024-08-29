import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import App from './App'
import { store } from './app/store'
import './index.css'
import { Boards } from './features/boards/Boards'
import { AuthUser } from './features/authUser/AuthUser'
import { AuthProvider } from './features/authProvider/AuthProvider'

const container = document.getElementById('root')

const router = createBrowserRouter([
  {
    path: '/',
    element: <Boards />,
    children: [],
  },
  {
    path: '/login',
    element: <AuthUser />,
  },
])

if (container) {
  const root = createRoot(container)

  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
        {/* <App /> */}
      </Provider>
    </React.StrictMode>
  )
} else {
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file."
  )
}
