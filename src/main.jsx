import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './features/shared/globel.scss'
import App from './app/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
