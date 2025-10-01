import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import Message from './components/Message'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <Message />
    </HashRouter>
  </StrictMode>,
)
