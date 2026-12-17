import { journey } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="journey-title"
          eyebrow="Journey"
          title="How I've been learning"
          intro="From my first C programs to complete Spring Boot applications — a path you can follow on my GitHub."
        />
        <ol className="relative border-l border-line pl-8 sm:pl-10">
          {journey.map((step, i) => (
            <Reveal as="li" key={step.period} delay={i * 90} className="relative pb-12 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-paper sm:-left-[calc(2.5rem+5px)] ${
                  i === 0 ? 'bg-accent' : 'bg-muted/50'
                }`}
              />
              <p className="text-sm font-semibold text-accent">{step.period}</p>
              <h3 className="mt-1.5 text-xl">{step.title}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-body">{step.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
                {step.tags.map((tag) => (
                  <li key={tag} className="chip bg-surface">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
