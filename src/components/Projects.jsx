import { FaGithub } from 'react-icons/fa'
import { HiCheck, HiExternalLink } from 'react-icons/hi'
import { projects } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function ProjectCard({ project, index }) {
  const flipped = index % 2 === 1
  return (
    <Reveal as="article" className="card overflow-hidden" aria-labelledby={`${project.id}-title`}>
      <div className={`grid md:grid-cols-[2fr_3fr] ${flipped ? 'md:grid-cols-[3fr_2fr] md:[&>*:first-child]:order-2' : ''}`}>
        {/* Preview */}
        <div className="group relative flex items-center overflow-hidden border-b border-line bg-paper p-4 sm:p-5 md:border-b-0 md:border-r">
          <div className="w-full overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
            </div>
            <img
              src={project.image}
              alt={project.imageAlt}
              width="1200"
              height="750"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Project {String(index + 1).padStart(2, '0')}</p>
          <h3 id={`${project.id}-title`} className="mt-1.5 text-xl sm:text-[1.375rem]">
            {project.name}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-muted">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-body">{project.description}</p>

          <ul className="mt-3 space-y-1">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-sm leading-normal text-body">
                <HiCheck aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-accent" />
                {feature}
              </li>
            ))}
          </ul>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li key={t} className="chip px-2.5 py-0.5">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-x-3 md:mt-auto md:pt-4">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary px-3.5 py-2 sm:px-4">
                <FaGithub aria-hidden="true" className="h-4 w-4" /> View source code
                <span className="sr-only"> for {project.name} on GitHub (opens in a new tab)</span>
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-secondary px-3.5 py-2 sm:px-4">
                <HiExternalLink aria-hidden="true" className="h-4 w-4" /> Live demo
                <span className="sr-only"> of {project.name} (opens in a new tab)</span>
              </a>
            )}
            {project.demoLogin && (
              <p className="w-full text-xs text-muted sm:w-auto">
                Demo login: <span className="font-medium text-ink">{project.demoLogin}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section border-y border-line bg-surface" aria-labelledby="projects-title">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Selected work"
          intro="Four full-stack Java applications, live on Vercel."
        />
        <div className="space-y-5 lg:space-y-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
