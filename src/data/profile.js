// All site content in one place. Everything here comes from the existing portfolio, the public GitHub
// profile (github.com/bixal127) and the project repositories — edit this file to update the site.
import burnNoteImage from '../assets/projects/burn-note.webp'
import campusEventsImage from '../assets/projects/campus-events.webp'
import driveWiseImage from '../assets/projects/drivewise-ai.webp'
import khataImage from '../assets/projects/khata.webp'

export const profile = {
  name: 'Bishal Lamichhane',
  firstName: 'Bishal',
  role: 'Aspiring Full Stack Developer',
  location: 'Nepal',
  // In public/, so the address never changes and has the name in it. Both help in image search.
  photo: '/bishal-lamichhane.webp',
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

// Newest first: the first one is also shown as "Latest project" at the top of the page.
export const projects = [
  {
    id: 'burn-note',
    name: 'Burn Note',
    tagline: 'One-time secret links for passwords, messages and files',
    description:
      'Send a secret through a link that stops working after it is opened. Everything is encrypted in the browser, so the server never sees the message or the key.',
    features: [
      'AES-256 encryption in the browser, with an optional password',
      'View limits that hold even when several people open the link at once',
      'A private page to see when a note was opened, or cancel it'
    ],
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'JavaScript', 'Thymeleaf'],
    image: burnNoteImage,
    imageAlt: 'Burn Note home page with a message box, a file picker and a short explanation of how it works',
    github: 'https://github.com/bixal127/BurnNote',
    live: 'https://burn-note.vercel.app'
  },
  {
    id: 'khata',
    name: 'Khata',
    tagline: 'Credit (udhaar) notebook for small shops',
    description:
      'Replaces the notebook a shop uses for credit. The shopkeeper records goods given on credit and payments received, on a phone at the counter, and always knows who owes what.',
    features: [
      'Entries are never edited or deleted: a mistake is fixed with a reversing entry',
      'Balances are always calculated from the entries, and sending a form twice saves it once',
      'PDF statements with Nepali names, and a private read-only link for each customer'
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'Thymeleaf'],
    image: khataImage,
    imageAlt: 'Khata dashboard with the total owed to the shop, the money collected today and the customers who owe the most',
    github: 'https://github.com/bixal127/Khata',
    live: 'https://khata-teal-omega.vercel.app',
    demoLogin: 'demo@example.com / demo1234'
  },
  {
    id: 'drivewise-ai',
    name: 'DriveWise AI',
    tagline: 'Driving theory practice & lesson tracking for driving schools',
    description:
      'Helps learner drivers get ready for the driving licence theory test. Students ask an AI study assistant that answers only from their school\'s handbook and shows the page, take timed practice tests that reveal their weakest topic, and follow their driving lessons. Instructors and managers run courses, tests and lessons in the same app.',
    features: [
      'AI study assistant (RAG) that cites the handbook page and refuses off-topic questions',
      'Timed practice tests with instant marking and topic-by-topic progress',
      'Lesson scheduling with double-booking protection and instructor feedback'
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Thymeleaf', 'ONNX Runtime'],
    image: driveWiseImage,
    imageAlt: 'DriveWise AI home page explaining the product, with a sample AI assistant answer and a progress-by-topic chart',
    github: 'https://github.com/bixal127/DriveWiseAI',
    live: 'https://drive-wise-ai-brown.vercel.app',
    demoLogin: 'one click on the home page, or Student / Student123'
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
