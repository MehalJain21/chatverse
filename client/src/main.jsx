import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Sparkles from "./shared/components/Sparkles.jsx";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Sparkles />
  </StrictMode>,
)
