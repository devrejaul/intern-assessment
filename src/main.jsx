import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DevDocsPage from './components/DevDocsPage'
import PreventionSection from './components/PreventionSection'
import BtfBottomSection from './components/BtfBottomSection'





createRoot(document.getElementById('root')).render(

  <StrictMode>
    <DevDocsPage/>
    <PreventionSection/>
    <BtfBottomSection />
    
  </StrictMode>,
)
