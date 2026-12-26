import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/marcellus/400.css'
import '@fontsource-variable/manrope'
import './index.css'
import App from './App'
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion')
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
