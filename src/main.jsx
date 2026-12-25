import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/global.css'
import './keyboard.js'
import App from './App.jsx'
import { startOffline } from './offline/startOffline.js'

// Finds the empty div in index.html and shows the app inside it.
// StrictMode adds extra checks for common mistakes while we develop.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Only in the published app. While we develop, a saved copy would hide our changes.
if (import.meta.env.PROD) startOffline()
