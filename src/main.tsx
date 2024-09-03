import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
  Route,
} from "react-router-dom";
import { Provider } from 'react-redux'
import App from './App'
import { store } from './app/store'
import { GlobalStyle } from './Index.styles'
import { Boards } from './features/boards/Boards';

const container = document.getElementById('root')


const router = createBrowserRouter([
  {
    path: "/",
    element: <Boards />,
    children: []
  },
]);

if (container) {
  const root = createRoot(container)

  root.render(
    <React.StrictMode>
      <Provider store={store}>
      <RouterProvider router={router} />
        <GlobalStyle />
        <App />
      </Provider>
    </React.StrictMode>
  )
} else {
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file."
  )
}
