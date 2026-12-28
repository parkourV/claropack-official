import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

// Prerendered schema is replaced by the route's useJsonLd hook on startup.
document.querySelectorAll('head script[data-claropack="schema"]').forEach(node => node.remove())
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
