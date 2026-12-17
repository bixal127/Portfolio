import { useState } from 'react'
import { HiOutlineCheckCircle, HiOutlineMail, HiPaperAirplane } from 'react-icons/hi'
import { profile, socials } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SocialIcon from './SocialIcon'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const EMPTY = { name: '', email: '', message: '' }

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (form.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.'
  return errors
}

/**
 * The site is static (no server), so the form composes an email in the visitor's mail app
 * with everything filled in. The addresses are also shown as plain links as a fallback.
 */
export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }
    const subject = `Portfolio enquiry from ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    window.location.href = `mailto:${profile.emails.primary}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setForm(EMPTY)
  }

  const fieldError = (name) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[name]}
      </p>
    )

  return (
    <section id="contact" className="section border-t border-line bg-surface" aria-labelledby="contact-title">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let's talk."
            intro="Have a question, an opportunity, or just want to say hello? Send me a message and I'll get back to you."
          />
          <Reveal delay={80} className="space-y-3">
            {[
              { label: 'Email', value: profile.emails.primary },
              { label: 'Work email', value: profile.emails.work }
            ].map((item) => (
              <a
                key={item.value}
                href={`mailto:${item.value}`}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-paper p-4 transition duration-200 hover:border-accent/40 hover:bg-surface hover:shadow-card"
              >
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-surface text-accent shadow-card">
                  <HiOutlineMail aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">{item.label}</span>
                  <span className="block truncate font-medium text-ink group-hover:text-accent">{item.value}</span>
                </span>
              </a>
            ))}
            <ul className="flex gap-3 pt-3" aria-label="Social profiles">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={`${s.name} (opens in a new tab)`}>
                    <SocialIcon name={s.name} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120} className="card bg-paper/60 p-6 sm:p-8">
          {sent ? (
            <div className="flex min-h-[22rem] flex-col items-center justify-center text-center" role="status">
              <HiOutlineCheckCircle aria-hidden="true" className="h-12 w-12 text-accent" />
              <h3 className="mt-4 text-xl">Your email app should now be open</h3>
              <p className="mt-2 max-w-sm text-muted">
                Your message is ready to send — just press send. If nothing opened, email me at{' '}
                <a className="font-medium text-accent underline-offset-4 hover:underline" href={`mailto:${profile.emails.primary}`}>
                  {profile.emails.primary}
                </a>
                .
              </p>
              <button type="button" className="btn-secondary mt-6" onClick={() => setSent(false)}>
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="field"
                    value={form.name}
                    onChange={update}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {fieldError('name')}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="field"
                    value={form.email}
                    onChange={update}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {fieldError('email')}
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  className="field resize-y"
                  value={form.message}
                  onChange={update}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {fieldError('message')}
              </div>
              <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">Opens your email app with the message ready to send.</p>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send message <HiPaperAirplane aria-hidden="true" className="h-4 w-4 rotate-90" />
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
