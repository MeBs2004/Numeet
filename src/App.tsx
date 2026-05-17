import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { ThemeProvider } from '@/context/ThemeContext'
import { AppStoreProvider } from '@/context/AppStoreContext'
import { AppRoutes } from '@/routes'

export default function App() {
  return (
    <ThemeProvider>
      <AppStoreProvider>
        <BrowserRouter>
          <AppRoutes />
          <Toaster position="top-right" richColors closeButton />
        </BrowserRouter>
      </AppStoreProvider>
    </ThemeProvider>
  )
}
