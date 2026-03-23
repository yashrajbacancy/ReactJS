import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import ClassBasedFrom from "./classBased/components/ClassBasedForm"

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
        {/* <ClassBasedFrom></ClassBasedFrom> */}
    </StrictMode>
)
