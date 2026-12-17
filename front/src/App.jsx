import { createBrowserRouter, RouterProvider, Navigate } from "react-router"
import Layout from "./components/Layout"
import GiftsPage from './pages/GiftsPage'
import GiftsFormPage from './pages/GiftsFormPage'
import RecipientPage from './pages/RecipientPage'
import RecipientsPage from './pages/RecipientsPage'
import RecipientFormPage from './pages/RecipientFormPage'
import NotFoundPage from './pages/NotFoundPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/gifts" replace /> },
      { path: 'gifts', element: <GiftsPage /> },
      { path: 'gifts/new', element: <GiftsFormPage /> },
      { path: 'gifts/:id/edit', element: <GiftsFormPage /> },
      { path: 'recipients', element: <RecipientsPage /> },
      { path: 'recipients/new', element: <RecipientFormPage /> },
      { path: 'recipients/:id', element: <RecipientPage /> },
      { path: 'recipients/:id/edit', element: <RecipientFormPage /> },
      { path: '*', element: <NotFoundPage /> },
    ]
  }
])

export default function App() {
  return <RouterProvider router={router} />
}