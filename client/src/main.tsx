import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import { App } from './App'
import { profile } from './profile'
import './styles.css'
import './projects.css'

document.title = `${profile.name} | ${profile.role}`
document.querySelector('meta[name="description"]')?.setAttribute('content', profile.introduction)

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
