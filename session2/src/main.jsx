import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Assignment1 from './components/Assignment1.jsx'
import Assignment2 from './components/Assignment2.jsx'
import Assignment3 from './components/Assignment3.jsx'
import Assignment4 from './components/Assignment4.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    
  </StrictMode>,
)
