import { HiArrowRight, HiDownload } from 'react-icons/hi'
import profilePhoto from '../assets/profile-photo.webp'
import { profile, projects, socials } from '../data/profile'
import { resumeUrl } from '../lib/resume'
import SocialIcon from './SocialIcon'

const rise = (ms) => ({ '--rise-delay': `${ms}ms` })

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[calc(var(--nav-height)+2.5rem)] sm:pt-[calc(var(--nav-height)+4rem)]">
      {/* Soft background accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent-soft blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(rgb(var(--line)) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)'
          }}
        />
      </div>

      <div className="container-page grid items-center gap-12 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p className="rise eyebrow" style={rise(0)}>
            {profile.role}
          </p>
          <h1
            className="rise mt-5 text-balance text-[2.6rem] leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]"
            style={rise(80)}
          >
            Hi, I&apos;m {profile.firstName}.
            <span className="block text-muted">I build web apps with Java &amp; React.</span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg lg:mx-0" style={rise(160)}>
            I&apos;m a BCA student at {profile.education.school} ({profile.education.university}) who loves
            building web applications and learning new technologies — currently focused on Java and Spring Boot.
          </p>

          <div className="rise mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start" style={rise(240)}>
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View my projects <HiArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            {resumeUrl ? (
              <a href={resumeUrl} className="btn-secondary w-full sm:w-auto" download="Bishal_Lamichhane_Resume.pdf">
                <HiDownload aria-hidden="true" className="h-4 w-4" /> Download resume
              </a>
            ) : (
              <a href="#contact" className="btn-secondary w-full sm:w-auto">
                Contact me
              </a>
            )}
          </div>

          <ul className="rise mt-10 flex items-center justify-center gap-3 lg:justify-start" style={rise(320)} aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={`${s.name} (opens in a new tab)`}>
                  <SocialIcon name={s.name} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise relative order-1 mx-auto w-full max-w-[15rem] sm:max-w-xs lg:order-2 lg:max-w-none" style={rise(200)}>
          <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2.25rem] border border-line bg-surface/60" aria-hidden="true" />
          <div className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-lift">
            <img
              src={profilePhoto}
              alt={`Portrait of ${profile.name}`}
              width="720"
              height="720"
              className="aspect-square w-full object-cover object-[50%_30%]"
            />
          </div>
          <div className="absolute -bottom-5 right-[-1.25rem] hidden rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-card backdrop-blur sm:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Latest project</p>
            <p className="mt-0.5 text-sm font-semibold text-ink">
              {projects[0].name} <span className="font-normal text-muted">· {projects[0].tech[1]}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
