import { HiOutlineCollection, HiOutlineDesktopComputer, HiOutlineServer } from 'react-icons/hi'
import { skillGroups } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const ICONS = [HiOutlineDesktopComputer, HiOutlineServer, HiOutlineCollection]

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="Technologies I work with"
          intro="The languages, frameworks and tools I've used to build my projects."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <Reveal key={group.title} delay={i * 90} className="card group p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg">{group.title}</h3>
                    <p className="text-sm text-muted">{group.description}</p>
                  </div>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
