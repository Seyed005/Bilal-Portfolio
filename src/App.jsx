import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ErrorBoundary from './components/ui/ErrorBoundary'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ErrorBoundary>
          <div className="relative min-h-svh bg-paper text-ink">
            <AnimatedRoutes />
          </div>
        </ErrorBoundary>
      </BrowserRouter>
    </ThemeProvider>
  )
}
