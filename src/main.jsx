import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Czcionka Inter (400 / 500 / 600). "latin-ext" zawiera polskie znaki: ą ę ł ń ś ć ź ż
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-ext-400.css'
import '@fontsource/inter/latin-ext-500.css'
import '@fontsource/inter/latin-ext-600.css'
import './styles/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
