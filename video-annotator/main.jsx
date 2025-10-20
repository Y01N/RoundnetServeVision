import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import VideoAnnotator from './src/VideoAnnotator'

const root = createRoot(document.getElementById('root'))

root.render(
  <StrictMode>
    <VideoAnnotator />
  </StrictMode>
)
