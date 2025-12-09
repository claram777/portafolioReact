import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Newsletter from './newsletter/newsletter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Newsletter />
  </StrictMode>,
)