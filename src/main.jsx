import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { makeServer } from './server.js'

// Configuración del servidor MirageJS
if (process.env.NODE_ENV === 'development') {
  makeServer({ environment: 'development' });
} else {
  makeServer({ environment: 'production' });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
