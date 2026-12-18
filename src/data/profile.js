// All site content in one place. Everything here comes from the existing portfolio, the public GitHub
// profile (github.com/bixal127) and the two project repositories — edit this file to update the site.
import campusEventsImage from '../assets/projects/campus-events.webp'
import driveWiseImage from '../assets/projects/drivewise-ai.webp'

export const profile = {
  name: 'Bishal Lamichhane',
  firstName: 'Bishal',
  role: 'Aspiring Full Stack Developer',
  location: 'Nepal',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Nepathya College',
    university: 'Tribhuvan University'
  },
  emails: {
    primary: '123lamichhane@gmail.com',
    work: 'workforbixal127@gmail.com'
  },
  website: 'https://www.bishallamichhane.name.np'
}

export const socials = [
  { name: 'GitHub', handle: 'bixal127', url: 'https://github.com/bixal127' },
  { name: 'LinkedIn', handle: 'Bishal Lamichhane', url: 'https://www.linkedin.com/in/bishal-lamichhane-4b3730333/' },
  { name: 'Instagram', handle: 'tlg_bishal', url: 'https://www.instagram.com/tlg_bishal/' },
  { name: 'Facebook', handle: 'bishalamichhane1', url: 'https://www.facebook.com/bishalamichhane1' }
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
]

export const skillGroups = [
  {
    title: 'Frontend',
    description: 'Responsive, accessible interfaces',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Thymeleaf']
  },
  {
    title: 'Backend',
    description: 'Server-side logic and security',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'C']
  },
  {
    title: 'Data & Tools',
    description: 'Storing data and shipping code',
    skills: ['MySQL', 'PostgreSQL', 'Flyway', 'Git', 'GitHub', 'Maven', 'Vite', 'Vercel']
  }
]

export const projects = [
  {
    id: 'drivewise-ai',
    name: 'DriveWise AI',
    tagline: 'Driving training & exam preparation system',
    description:
      'Manages courses, enrolments and lessons for a driving centre, with an AI study assistant that answers theory questions from the centre\'s own material and cites the page.',
    features: [
      'AI study assistant (RAG) with page-level citations',
      'Timed mock tests with scoring and topic-wise progress',
      'Lesson scheduling with double-booking protection'
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Thymeleaf', 'ONNX Runtime'],
    image: driveWiseImage,
    imageAlt: 'DriveWise AI student dashboard showing courses, recent mock tests and topic strengths',
    github: 'https://github.com/bixal127/DriveWiseAI',
    live: 'https://drive-wise-ai-brown.vercel.app',
    demoLogin: 'Student / Student123'
  },
  {
    id: 'campus-events',
    name: 'CampusEvents',
    tagline: 'College event management & notification system',
    description:
      'Colleges publish events, students register, and everyone is kept informed automatically, from approval to reminders and check-in at the door.',
    features: [
      'Admin, Faculty and Student roles with event approval',
      'Seat limits with an automatic waitlist and venue clash detection',
      'QR-code check-in, email alerts and 24-hour reminders'
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'Thymeleaf'],
    image: campusEventsImage,
    imageAlt: 'CampusEvents event listing with search, category filters and event cards',
    github: 'https://github.com/bixal127/CollegeEventManagement-Project',
    live: 'https://campus-events-amber.vercel.app',
    demoLogin: 'User / User1234'
  }
]
