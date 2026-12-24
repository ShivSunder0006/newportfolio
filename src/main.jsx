import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/source-serif-4/opsz.css'
import archivoLatin from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url'
import './index.css'
import App from './App.jsx'

// The display face is needed for the first paint, so fetch it early
const preload = document.createElement('link')
preload.rel = 'preload'
preload.as = 'font'
preload.type = 'font/woff2'
preload.crossOrigin = 'anonymous'
preload.href = archivoLatin
document.head.appendChild(preload)

// Hold the first paint until the display face is ready (or 2s), so text doesn't reflow when it swaps in
const reveal = () => document.documentElement.classList.remove('fonts-pending')
Promise.race([
  document.fonts.load('600 1em "Archivo Variable"'),
  new Promise((resolve) => setTimeout(resolve, 2000)),
]).then(reveal, reveal)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
