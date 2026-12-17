import { HiOutlineAcademicCap, HiOutlineCode, HiOutlineLightBulb, HiOutlineLocationMarker } from 'react-icons/hi'
import { profile } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const facts = [
  {
    icon: HiOutlineAcademicCap,
    label: 'Education',
    value: profile.education.degree,
    detail: `${profile.education.school}, ${profile.education.university}`
  },
  {
    icon: HiOutlineCode,
    label: 'Focus',
    value: 'Full-stack web development',
    detail: 'Java and Spring Boot on the backend, React on the frontend'
  },
  {
    icon: HiOutlineLightBulb,
    label: 'Interests',
    value: 'Building web applications',
    detail: 'and learning new technologies'
  },
  {
    icon: HiOutlineLocationMarker,
    label: 'Based in',
    value: profile.location,
    detail: 'Open to connecting online'
  }
]

export default function About() {
  return (
    <section id="about" className="section border-t border-line bg-surface" aria-labelledby="about-title">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading id="about-title" eyebrow="About me" title="A student developer who enjoys building things that work end to end." />
          <Reveal className="space-y-5 text-base leading-relaxed text-body sm:text-lg" delay={80}>
            <p>
              I&apos;m {profile.name}, a BCA student at {profile.education.school} ({profile.education.university}). I love
              building web applications and learning new technologies.
            </p>
            <p>
              I like seeing a project through from the database to the screen: designing the data, writing the business
              logic in Java and Spring Boot, securing it, and building an interface that is pleasant to use. My recent work
              includes an event management system and an AI-assisted driving-exam preparation platform.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-4 self-center sm:grid-cols-2">
          {facts.map((fact, i) => (
            <Reveal as="li" key={fact.label} delay={i * 70} className="card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <fact.icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{fact.label}</p>
              <p className="mt-1.5 font-semibold text-ink">{fact.value}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{fact.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
