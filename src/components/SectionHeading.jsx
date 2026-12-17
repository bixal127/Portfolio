import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, intro, id, align = 'left' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-14 ${centered ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl leading-tight sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
    </Reveal>
  )
}
