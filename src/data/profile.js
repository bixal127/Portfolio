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
  { id: 'journey', label: 'Journey' },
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
    skills: ['MySQL / MariaDB', 'Flyway', 'Git', 'GitHub', 'Maven', 'Vite']
  }
]

export const projects = [
  {
    id: 'drivewise-ai',
    name: 'DriveWise AI',
    tagline: 'Intelligent driving training & exam preparation system',
    description:
      'A web platform for driving centres in Nepal. It manages courses, enrolments and practical lessons, and gives students an AI study assistant that answers theory questions only from the centre\'s own study material — citing the document and page for every answer.',
    features: [
      'AI study assistant (RAG) with page-level citations that refuses off-topic questions',
      'Timed mock tests with automatic scoring and topic-by-topic progress reports',
      'Course, enrolment and lesson scheduling with double-booking protection',
      'Role-based access for administrators, instructors and students',
      'Built-in evaluation of the assistant\'s retrieval accuracy'
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Thymeleaf', 'ONNX Runtime', 'Apache PDFBox'],
    image: driveWiseImage,
    imageAlt: 'DriveWise AI student dashboard showing courses, recent mock tests and topic strengths',
    github: 'https://github.com/bixal127/DriveWiseAI',
    live: null
  },
  {
    id: 'campus-events',
    name: 'CampusEvents',
    tagline: 'College event management & notification system',
    description:
      'A platform where colleges publish events, students register for them, and everyone is kept informed automatically — from event approval to reminders and check-in at the door.',
    features: [
      'User registration and login with Admin, Faculty and Student roles',
      'Admins approve and manage events; venue clash detection',
      'Event registration with seat limits and an automatic waitlist',
      'QR-code check-in, email notifications and 24-hour reminders',
      'Event ratings (1–5 ★) and feedback from attendees, plus an admin dashboard'
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'MySQL', 'Flyway', 'Thymeleaf'],
    image: campusEventsImage,
    imageAlt: 'CampusEvents event listing with search, category filters and event cards',
    github: 'https://github.com/bixal127/CollegeEventManagement-Project',
    live: null
  }
]

// Learning path, taken from the dates of the public GitHub repositories.
export const journey = [
  {
    period: '2026',
    title: 'Full-stack projects with Spring Boot',
    text: 'Built DriveWise AI and CampusEvents: complete Java web applications with authentication, a MySQL database, and an AI study assistant.',
    tags: ['Spring Boot', 'MySQL', 'RAG']
  },
  {
    period: '2025',
    title: 'Java and React',
    text: 'Java training during the third semester of my BCA, building the foundation for backend development — and building this portfolio website with React and Tailwind CSS.',
    tags: ['Java', 'React', 'Tailwind CSS']
  },
  {
    period: '2024',
    title: 'Programming and web fundamentals',
    text: 'Started building web pages with HTML, Bootstrap and JavaScript, then learned C programming.',
    tags: ['HTML', 'Bootstrap', 'JavaScript', 'C']
  }
]
