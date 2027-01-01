import { Header } from './components/Header'
import { GithubIcon } from './components/GithubIcon'
import { ProjectsSection } from './components/ProjectsSection'
import { github } from './data/config'

const year = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <div className="intro">
          <h1>Soy <span>Jose.</span></h1>
          <p>Hago apps para coches, juegos y mi propio servidor.</p>
        </div>
        <ProjectsSection />
      </main>
      <footer>
        © {year} GuacamoleGH
        <a href={github}><GithubIcon /> GitHub</a>
      </footer>
    </>
  )
}
