import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

const ICONS = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  Facebook: FaFacebookF
}

export default function SocialIcon({ name, className = '' }) {
  const Icon = ICONS[name]
  return Icon ? <Icon aria-hidden="true" className={className} /> : null
}
