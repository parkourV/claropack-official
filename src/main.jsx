import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

// Prerendered schema is replaced by the route's useJsonLd hook on startup.
document.querySelectorAll('head script[data-claropack="schema"]').forEach(node => node.remove())
document.addEventListener('error', event => {
  const img = event.target
  if (img instanceof HTMLImageElement && img.src.startsWith('https://s.alicdn.com/')) {
    const label = img.alt.toLowerCase()
    const kind = label.includes('lid') || label.includes('film') ? 'lids' : label.includes('pp ') ? 'pp-hard' : 'pet'
    img.src = '/assets/images/prod-' + kind + '.webp'
  }
}, true)
const root = document.getElementById('root')

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

// Use hydrateRoot to preserve the pre-rendered HTML and attach event listeners.
// This ensures that interactivity (like form submissions) works correctly immediately after load.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}
