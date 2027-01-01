import { useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderOpen, List, Maximize2, X } from 'lucide-react'
import { github, moreProjects, projects, studioScreens, tachyon } from '../data/config'
import { GithubIcon } from './GithubIcon'

function Screenshot({ image, alt }: { image: string, alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const src = '/capturas/' + image + '.png'

  return (
    <>
      <button className="preview" onClick={() => dialog.current?.showModal()} aria-label={'Ampliar captura. ' + alt}>
        <img src={src} alt={alt} />
        <Maximize2 size={16} aria-hidden="true" />
      </button>
      <dialog ref={dialog} aria-label={alt} onClick={() => dialog.current?.close()}>
        <img src={src} alt={alt} />
        <button className="control" aria-label="Cerrar captura"><X size={20} aria-hidden="true" /></button>
      </dialog>
    </>
  )
}

function StudioGallery() {
  const [index, setIndex] = useState(0)
  const screen = studioScreens[index]
  function move(step: number) {
    setIndex(current => (current + step + studioScreens.length) % studioScreens.length)
  }

  return (
    <figure>
      <Screenshot image={screen.image} alt={screen.alt} />
      <figcaption>
        <span aria-live="polite">{screen.caption}</span>
        <button className="control" aria-label="Captura anterior" onClick={() => move(-1)}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button className="control" aria-label="Captura siguiente" onClick={() => move(1)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  )
}

export function ProjectsSection() {
  return (
    <>
      <section id="proyectos" className="featured" aria-label="Tachyon y Tachyon Studio">
        <div className="tools">
          {tachyon.map(project => (
            <article key={project.repo}>
              <h2>
                <img src="/logos/tachyon.png" width="38" height="38" alt="" />
                {project.name}
              </h2>
              <p>{project.description}</p>
              <a href={github + '/' + project.repo} aria-label={'Ver ' + project.name + ' en GitHub'}>
                <GithubIcon /> Ver en GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <StudioGallery />
      </section>

      <section aria-labelledby="otros">
        <h2 id="otros"><FolderOpen size={23} aria-hidden="true" /> Otros proyectos</h2>
        <ul className="cards">
          {projects.map(project => (
            <li className={project.alt ? 'card' : 'card wide'} key={project.repo}>
              {project.alt && <Screenshot image={project.logo} alt={project.alt} />}
              <a href={github + '/' + project.repo}>
                <img src={'/logos/' + project.logo + '.png'} width="34" height="34" alt="" />
                <h3>{project.name}</h3>
                <ArrowUpRight size={18} aria-hidden="true" />
                <p>{project.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="mas">
        <h2 id="mas"><List size={23} aria-hidden="true" /> Más en GitHub</h2>
        <ul className="rows">
          {moreProjects.map(project => (
            <li key={project.repo}>
              <a href={github + '/' + project.repo}>
                <img src={'/logos/' + project.logo + '.png'} width="28" height="28" alt="" />
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
