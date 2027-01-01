import { useState } from 'react'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { github } from '../data/config'
import { GithubIcon } from './GithubIcon'

export function Header() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const label = light ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'

  function toggleTheme() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try {
      localStorage.setItem('guacamole_landing_theme', theme)
    } catch { /* El tema sigue funcionando durante esta visita. */ }
  }

  return (
    <header>
      <nav className="container" aria-label="Principal">
        <a className="brand" href="#" aria-label="GuacamoleGH, inicio">
          <img src="/logos/guacamolegh.png" width="36" height="36" alt="" />
          <span>GuacamoleGH</span>
        </a>
        <a className="projects-link" href="#proyectos">Proyectos</a>
        <a className="control hub" href="https://hub.guacamolegh.es">
          Ir al hub <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className="control github" href={github} aria-label="Perfil de GuacamoleGH en GitHub">
          <GithubIcon /><span>GitHub</span>
        </a>
        <button className="control" onClick={toggleTheme} title={label} aria-label={label}>
          {light ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  )
}
