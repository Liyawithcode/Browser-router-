import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { Router } from './routes/Router'

export const App = () => {
  return (
    <RouterProvider router={Router} />
  )
}
