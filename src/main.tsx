import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/rajdhani/300.css'
import '@fontsource/rajdhani/400.css'
import '@fontsource/rajdhani/500.css'
import '@fontsource/rajdhani/600.css'
import '@fontsource/rajdhani/700.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/inter'
import '@fontsource-variable/fraunces'
import '@fontsource/bungee'
import '@fontsource-variable/fredoka'

import './index.css'
import './i18n'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
