import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BilalOS from '../src/components/os/BilalOS'
import { ThemeProvider } from '../src/context/ThemeContext'
import '../src/index.css'

createRoot(document.getElementById('root')).render(<StrictMode><ThemeProvider><BilalOS /></ThemeProvider></StrictMode>)
