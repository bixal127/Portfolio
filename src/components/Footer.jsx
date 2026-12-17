import { HiArrowUp } from 'react-icons/hi'
import { navLinks, profile, socials } from '../data/profile'
import SocialIcon from './SocialIcon'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-night text-white/70">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-night">BL</span>
              <span className="font-bold tracking-tight text-white">{profile.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed">
              {profile.role}. BCA student at {profile.education.school}, building web applications with Java, Spring Boot
              and React.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Elsewhere</p>
            <ul className="mt-4 flex gap-2.5" aria-label="Social profiles">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.name} (opens in a new tab)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
                  >
                    <SocialIcon name={s.name} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. Built with React &amp; Tailwind CSS.
          </p>
          <a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-white">
            Back to top <HiArrowUp aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
