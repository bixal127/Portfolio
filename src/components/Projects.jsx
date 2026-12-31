import { FaGithub } from 'react-icons/fa'
import { HiCheck, HiExternalLink } from 'react-icons/hi'
import { projects } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function ProjectCard({ project, index }) {
  const flipped = index % 2 === 1
  return (
    <Reveal as="article" className="card overflow-hidden" aria-labelledby={`${project.id}-title`}>
      <div className={`grid lg:grid-cols-2 ${flipped ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        {/* Preview */}
        <div className="group relative flex items-center overflow-hidden border-b border-line bg-paper p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="w-full overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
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
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Project {String(index + 1).padStart(2, '0')}</p>
          <h3 id={`${project.id}-title`} className="mt-3 text-2xl sm:text-[1.75rem]">
            {project.name}
          </h3>
          <p className="mt-1 font-medium text-muted">{project.tagline}</p>
          <p className="mt-5 leading-relaxed text-body">{project.description}</p>

          <ul className="mt-6 space-y-2.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-relaxed text-body">
                <HiCheck aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-accent" />
                {feature}
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3 pt-1 lg:mt-auto lg:pt-8">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <FaGithub aria-hidden="true" className="h-4 w-4" /> View source code
                <span className="sr-only"> for {project.name} on GitHub (opens in a new tab)</span>
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <HiExternalLink aria-hidden="true" className="h-4 w-4" /> Live demo
                <span className="sr-only"> of {project.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
          {project.demoLogin && (
            <p className="mt-4 text-sm text-muted">
              Demo login: <span className="font-medium text-ink">{project.demoLogin}</span>
            </p>
          )}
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
          intro="Three full-stack Java applications, live on Vercel."
        />
        <div className="space-y-8 lg:space-y-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
