import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Project from './project/project.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Project />
  </StrictMode>,
)