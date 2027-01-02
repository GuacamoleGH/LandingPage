import { Header } from './components/Header'
import { GithubIcon } from './components/GithubIcon'
import { ProjectsSection } from './components/ProjectsSection'
import { github } from './data/config'

const year = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Header />
      <main>
        <div className="container">
          <div className="intro">
            <h1>Soy Jose.</h1>
            <p>Hago apps para coches, juegos y mi propio servidor.</p>
          </div>
          <ProjectsSection />
        </div>
      </main>
      <footer>
        © {year} GuacamoleGH
        <a href={github}><GithubIcon /> GitHub</a>
      </footer>
    </>
  )
}
